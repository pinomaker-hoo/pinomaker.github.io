---
title: "30분 걸리던 배포 파이프라인을 병렬로 재구성한 방법"
description: "서버 5개가 모인 모노레포에서 브랜치별로 검사 범위를 나누고, 테스트와 이미지 빌드를 병렬로 돌리고, 바뀐 서버만 배포하도록 Bitbucket Pipelines를 재구성한 과정을 정리한다."
pubDate: "2026-12-31T00:10:00+09:00"
category: "DevOps/Server"
---

우리 백엔드는 서버 5개를 한 저장소에서 관리하는 모노레포다. `develop` 브랜치에 푸시하면 Bitbucket Pipelines가 테스트하고 검증 환경에 배포하는데, 성공한 실행 19회의 중앙값이 1,793초, 약 30분이었다.

린트, 유닛 테스트, E2E 테스트는 이미 병렬로 돌고 있었다. 그런데도 느렸다.

## 서버 5개가 한 저장소에 있다

서버마다 언어도, 배포 방식도 다르다.

| 서버 | 기술 | 배포 방식 |
| --- | --- | --- |
| 메인 API | NestJS | 이미지 빌드 후 ECS |
| 배치 | NestJS | SSM으로 EC2에 배포 |
| AI | Python, FastAPI | SSM으로 EC2에 배포 |
| 채팅 | Go | 이미지 빌드 후 ECS |
| 모니터링 | Go, React | 이미지 빌드 후 SSM으로 EC2에 배포 |

```text
apps/
  core-server/        # 메인 API
  batch-server/
  ai-server/
  chat-server/
  monitoring-server/
packages/             # 메인 API와 배치가 함께 쓰는 상수, 로거, 시간 유틸
```

한 저장소에 있으면 공용 코드와 그 코드를 쓰는 서버를 한 번에 고칠 수 있다. 대신 파이프라인도 하나를 함께 쓴다. 아무 장치가 없으면 AI 서버만 고쳐도 메인 API의 테스트와 배포까지 돌게 된다.

그래서 검사와 배포를 서버별 스텝으로 나눴다. 대부분 서로 의존하지 않으니 병렬로 돌릴 수 있고, 바뀌지 않은 서버는 건너뛸 수 있다. 단, `packages/`의 공용 코드가 바뀌면 메인 API와 배치를 모두 검사하고 배포한다.

## 브랜치마다 하는 일이 다르다

코드는 `develop` → `release` → `main` 순서로 올라간다. 모든 브랜치에서 같은 검사를 반복하지 않고 역할을 나눴다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="312" loading="lazy" decoding="async" src="/images/bitbucket-pipelines-parallel/branches.ko.svg" alt="PR은 바뀐 서버의 린트와 유닛만 검사한다. develop은 관련 E2E까지 검사하고 검증 환경에 자동 배포한다. release는 모든 서버를 전체 검사한다. main은 다시 검사하지 않고 운영 환경에 수동 배포한다." /></div>

| 시점 | 검사 | 배포 |
| --- | --- | --- |
| `develop` 대상 PR | 바뀐 서버의 린트·유닛 | 없음 |
| `develop` 푸시 | 바뀐 서버의 린트·유닛과 관련 E2E | 바뀐 서버를 검증 환경에 자동 배포 |
| `release` 푸시 | 모든 서버의 전체 검사 | 없음 |
| `main` 푸시 | 없음 | 서버를 골라 운영 환경에 수동 배포 |

- PR은 빠른 피드백이 목적이라 오래 걸리는 E2E를 자동으로 돌리지 않는다. 필요하면 수동으로 실행한다.
- `develop`은 가장 자주 도는 파이프라인이다. 바뀐 범위만 검사하고 바로 배포한다.
- `release`는 운영에 나가기 전 마지막 관문이다. 범위를 좁히지 않고 전부 검사한다. 앞에서 놓친 문제를 여기서 잡는다.
- `main`은 `release`를 fast-forward로만 반영한다. 이미 전체 검사를 통과한 커밋이므로 다시 테스트하지 않는다.

`main`에서는 메인 API 이미지만 자동으로 빌드하고, 배포는 서버별 수동 스텝으로 둔다. 수동 스텝도 병렬 묶음에 있어서 이번에 바뀐 서버만 골라 누르면 된다.

```yaml
main:
  - step: *build-and-push
  - parallel:
      - step:
          <<: *deploy-api
          trigger: manual
      - step:
          <<: *deploy-batch
          trigger: manual
```

아래에서는 가장 느렸던 `develop`을 중심으로 설명한다.

## 병렬인데 왜 느렸나

스텝별 시간(중앙값)은 이랬다.

| 단계 | 스텝 | 시간 |
| --- | --- | --- |
| 1 | 변경 범위 판정 | 22초 |
| 2 (병렬) | 린트 | 447초 |
| 2 (병렬) | 유닛 테스트 | 268초 |
| 2 (병렬) | **E2E 테스트** | **1,037초** |
| 3 (병렬) | **메인 API 빌드·배포** | **716초** |
| 3 (병렬) | 배치 서버 배포 | 73초 |

Bitbucket의 `parallel`은 묶음 안의 스텝이 모두 끝나야 다음으로 넘어간다. 그래서 전체 시간은 각 단계에서 **가장 느린 스텝의 합**이다. 22 + 1,037 + 716 = 1,775초로, 실제 중앙값과 거의 같다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="388" loading="lazy" decoding="async" src="/images/bitbucket-pipelines-parallel/before.ko.svg" alt="바꾸기 전 시간 흐름. 린트 447초와 유닛 테스트 268초가 먼저 끝나도 E2E 테스트 1,037초를 기다린 뒤에야 메인 API 빌드·배포 716초가 시작되어 1,775초에 끝난다." /></div>

린트를 아무리 줄여도 전체 시간은 그대로라는 뜻이다. 줄여야 할 것은 E2E와 메인 API의 빌드·배포였다.

## 바꾼 구조

`develop` 파이프라인은 이렇게 바뀌었다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="416" loading="lazy" decoding="async" src="/images/bitbucket-pipelines-parallel/workflow.ko.svg" alt="변경 범위를 판정한 뒤 서버별 린트와 유닛, 3개로 나눈 E2E, 채팅 E2E, 이미지 빌드를 병렬로 실행한다. 모두 성공하면 바뀐 서버를 병렬로 배포하고 알림을 보낸다. 채팅은 메인 API 배포가 끝난 뒤 배포한다." /></div>

## 1. 이미지 빌드를 테스트와 동시에 실행하기

기존에는 테스트가 끝난 뒤에 이미지 빌드를 시작했다. 하지만 테스트를 기다려야 하는 것은 배포이지 빌드가 아니다.

그래서 빌드와 배포를 나누고, 빌드만 테스트 단계로 옮겼다.

```yaml
- parallel:
    - step: *unit-test
    - step: *e2e-test
    - step: *build-and-push # 이미지를 저장소에 올리기만 한다
- parallel:
    - step: *deploy-api # 위 스텝이 모두 성공해야 시작한다
    - step: *deploy-batch
```

이제 테스트에 실패한 커밋의 이미지도 저장소에 올라간다. 이때 배포 스텝이 `latest` 태그를 쓰면 검증되지 않은 이미지가 나갈 수 있으므로, 반드시 해당 커밋의 태그로 배포한다.

## 2. E2E 테스트를 3개로 나누기

가장 느린 E2E는 스텝 3개로 나눴다. 스텝마다 MySQL과 Redis를 따로 띄우므로 데이터가 섞이지 않는다.

```yaml
- parallel:
    - step:
        <<: *e2e-test
        script:
          - TEST_E2E_SHARD=1/3 bash ./scripts/ci/test.sh
    - step:
        <<: *e2e-test
        script:
          - TEST_E2E_SHARD=2/3 bash ./scripts/ci/test.sh
    # 3/3도 같은 방식
```

파일 개수로만 나누면 테스트가 많은 파일이 한쪽에 몰릴 수 있다. 그래서 파일 안의 테스트 수를 무게로 보고, 무거운 파일부터 가장 가벼운 묶음에 넣는다.

```javascript
function splitSpecs(specs, count) {
  const shards = Array.from({ length: count }, () => ({ weight: 0, files: [] }));
  const ordered = [...specs].sort(
    (a, b) => b.weight - a.weight || (a.file < b.file ? -1 : 1),
  );

  for (const { file, weight } of ordered) {
    const lightest = shards.reduce((min, s) => (s.weight < min.weight ? s : min));
    lightest.files.push(file);
    lightest.weight += weight;
  }
  return shards.map(({ files }) => files);
}
```

무게가 같으면 파일 이름으로 순서를 정한다. 같은 커밋이면 어느 스텝에서 계산해도 결과가 같아서, 스텝끼리 분배 결과를 주고받을 필요가 없다.

테스트 파일 221개는 73·74·74개로 나뉘었다. 기존 실행 기록으로 계산하면 묶음별 테스트 시간은 371초, 318초, 375초다.

나눠 돌릴 때 두 가지를 더 챙겼다.

- **누락 검사**: 배정된 파일이 실행 결과에 없으면 실패로 처리한다. 테스트가 조용히 빠지는 것을 막기 위해서다.
- **최소 개수**: 묶음당 20개가 안 되면 묶음 수를 줄인다. 스텝마다 준비에만 1분 넘게 걸려, 적은 테스트를 나누면 손해다.

## 3. 바뀐 서버만 실행하기

첫 스텝에서 서버별로 배포가 필요한지 판정하고, 뒤 스텝은 그 결과를 조건으로 쓴다.

```yaml
- step:
    name: Resolve changed paths
    script:
      - bash ./scripts/ci/resolve-changes.sh
    output-variables:
      - DEPLOY_API
      - DEPLOY_BATCH
- parallel:
    - step:
        <<: *unit-api
        condition:
          state: DEPLOY_API == true
    - step:
        <<: *unit-batch
        condition:
          state: DEPLOY_BATCH == true
```

중요한 것은 **무엇과 비교하느냐**다. 직전 커밋과 비교했더니, 여러 커밋을 한 번에 푸시했을 때 앞선 커밋의 변경이 배포되지 않은 적이 있었다.

지금은 배포에 성공할 때마다 서버별 git 태그를 그 커밋으로 옮기고, 태그부터 현재 커밋까지를 비교한다. 배포가 실패하면 태그가 그대로라 다음 실행이 밀린 변경까지 포함한다. 태그가 없거나 비교에 실패하면 배포하는 쪽으로 판정한다.

`develop`의 E2E도 바뀐 모듈과 연결된 테스트만 고른다. 과거 실행 25회에 대입해 보니 실행 파일 수의 중앙값이 221개에서 54개로 줄었다. 간접적인 영향은 놓칠 수 있지만, 그 부분은 전체를 실행하는 `release`가 맡는다.

## 4. 순서가 필요한 배포만 기다리기

서버 배포는 서로 독립적이라 병렬로 실행한다. 예외가 하나 있다. 채팅 서버는 메인 API를 호출하므로, 둘이 함께 바뀌면 메인 API가 먼저 배포돼야 한다.

이 때문에 배포 단계를 둘로 쪼개면 채팅 서버가 관계없는 서버의 배포까지 기다리게 된다. 그래서 같은 병렬 묶음에 두고, 채팅 서버 스텝만 메인 API의 배포 완료 태그를 확인하며 기다리게 했다.

```bash
for attempt in {1..60}; do
  read -r deployed _ <<< "$(git ls-remote origin "$API_DEPLOYED_TAG" || true)"
  [ "$deployed" = "$BITBUCKET_COMMIT" ] && break
  sleep 15
done

if [ "$deployed" != "$BITBUCKET_COMMIT" ]; then
  echo "메인 API 배포를 확인하지 못했다" >&2
  exit 1
fi
```

## 결과

| 브랜치 | 변경 전 (실측 중앙값) | 변경 후 (예상) |
| --- | --- | --- |
| `develop` | 1,793초 (약 30분) | 약 11분 |
| `release` | 1,101.5초 (약 18분) | 8~9분 |

변경 후 시간은 스텝별 기록으로 계산한 예상치다. `develop`의 예상치에는 병렬화뿐 아니라 E2E 선택 실행과, 검증 환경의 컨테이너를 2개에서 1개로 줄여 배포 대기를 단축한 효과도 들어 있다.

## 병렬화의 비용

병렬화는 기다리는 시간을 줄이지만 전체 작업량은 늘린다. 스텝마다 의존성 설치와 컨테이너 준비를 반복하기 때문이다. 항상 전체 테스트를 돌리는 `release`는 빌드 사용량이 52.7분에서 약 11분 늘어날 것으로 예상한다.

그래서 무조건 잘게 나누기보다, 전체 시간을 결정하는 스텝만 나누는 편이 낫다.

## 정리

파이프라인을 병렬로 만들 때는 단계마다 가장 느린 스텝부터 찾는다. 그다음 세 가지를 확인한다.

- 앞 단계를 정말 기다려야 하는 작업인가?
- 가장 느린 작업을 나눌 수 있는가?
- 이번 변경과 이 브랜치에서 꼭 필요한 작업인가?

## 참고 자료

- [Bitbucket: Parallel step options](https://support.atlassian.com/bitbucket-cloud/docs/parallel-step-options/)
- [Bitbucket: Step options](https://support.atlassian.com/bitbucket-cloud/docs/step-options/)
