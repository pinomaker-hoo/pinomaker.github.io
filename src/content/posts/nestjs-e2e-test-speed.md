---
title: "NestJS E2E 테스트를 4분 33초에서 40초로 줄인 방법"
description: "테스트 코드는 그대로 두고 앱 부팅 횟수와 DB 초기화 비용을 줄여 NestJS E2E 테스트를 4분 33초에서 40초로 단축했다."
pubDate: "2026-12-30T19:10:00+09:00"
category: "B.E/Nest JS"
---

E2E 테스트가 느리면 점점 실행하지 않게 된다. 우리 NestJS 프로젝트의 E2E 테스트도 한 번 돌리는 데 약 4분 33초가 걸렸다. 테스트 자체는 바꾸지 않고 약 40초까지 줄였다.

방법은 두 가지다. **앱을 한 번만 띄우고, 데이터가 바뀐 테이블만 비운다.**

환경은 Vitest 2, TypeORM, MySQL이다.

## 시간은 어디에 쓰이고 있었나

느린 것은 테스트가 아니라 준비 과정이었다.

| 작업 | 걸리는 시간 | 반복 단위 |
| --- | --- | --- |
| `AppModule` import | 약 10초 | 테스트 파일마다 |
| 앱 부팅과 스키마 동기화 | 약 4초 | 테스트 파일마다 |
| 전체 테이블 초기화 | 0.4초 이상 | 테스트마다 |

테스트 파일이 늘어날수록 같은 준비를 계속 반복하고 있었다.

## 1. 앱을 한 번만 띄우기

Vitest는 기본적으로 테스트 파일을 서로 격리한다. 파일마다 모듈을 새로 불러오므로 안전하지만, 큰 NestJS 앱에서는 그만큼 느리다.

격리를 끄면 같은 워커에서 실행되는 파일들이 모듈을 공유한다.

```typescript
// vitest.e2e.config.mts
export default defineConfig({
  test: {
    pool: 'forks',
    fileParallelism: false,
    poolOptions: { forks: { isolate: false } },
  },
});
```

이제 앱을 만드는 함수가 같은 앱을 돌려주게 하면 된다.

```typescript
let appPromise: Promise<INestApplication> | undefined;

export function getE2EApp() {
  appPromise ??= createApp();
  return appPromise;
}
```

파일마다 `afterAll`에서 앱을 닫고 있었다면 그 부분도 빼야 한다. 앱은 모든 테스트가 끝난 뒤 한 번만 닫는다.

설정 위치는 Vitest 버전에 따라 다르다. Vitest 4에서는 `poolOptions`가 없어지고 `isolate`를 `test` 바로 아래에 쓴다.

## 2. 바뀐 테이블만 비우기

테스트끼리 영향을 주지 않도록 매번 DB를 비우는데, 200개가 넘는 테이블을 전부 `TRUNCATE`하고 있었다. 테스트 하나가 실제로 건드리는 테이블은 몇 개뿐이다.

그래서 먼저 비워야 할 테이블만 찾는다. 조건은 두 가지다.

- 행이 하나라도 있다.
- `AUTO_INCREMENT` 값이 올라가 있다.

두 번째 조건은 데이터를 넣었다가 지운 테이블 때문에 필요하다. 행은 없어도 다음 ID가 1이 아닐 수 있다.

```typescript
// 캐시된 통계 대신 실제 값을 읽는다
await queryRunner.query('SET SESSION information_schema_stats_expiry = 0');

const dirtyTables = await queryRunner.query(
  [
    `SELECT TABLE_NAME AS name FROM information_schema.TABLES
     WHERE TABLE_SCHEMA = DATABASE() AND AUTO_INCREMENT > 1`,
    ...tableNames.map(
      (name) => `(SELECT '${name}' AS name FROM \`${name}\` LIMIT 1)`,
    ),
  ].join(' UNION '),
);

await queryRunner.query('SET FOREIGN_KEY_CHECKS = 0');
try {
  for (const { name } of dirtyTables) {
    await queryRunner.query(`TRUNCATE TABLE \`${name}\``);
  }
} finally {
  await queryRunner.query('SET FOREIGN_KEY_CHECKS = 1');
}
```

`FOREIGN_KEY_CHECKS`는 커넥션마다 따로 적용되는 값이다. 풀에서 매번 다른 커넥션을 받으면 설정이 적용되지 않을 수 있으므로 `queryRunner` 하나로 실행해야 한다.

글을 쓰면서 테이블 200개 중 5개만 바뀐 상황을 로컬 Docker의 MySQL 8.4에서 따로 재 봤다.

| 방식 | 초기화 1회 (5회 중앙값) |
| --- | --- |
| 전체 `TRUNCATE` | 1,881ms |
| 바뀐 테이블만 | 79ms |

절대적인 시간은 환경마다 다르지만, 비우는 테이블이 적을수록 빠르다는 점은 같다.

## 유닛 테스트에도 적용하기

유닛 테스트도 대부분의 시간을 모듈 import에 쓰고 있었다. 엔티티 하나를 불러와도 관계로 연결된 파일 수백 개가 함께 따라오기 때문이다. 같은 방법으로 격리를 꺼서 약 63초를 16초로 줄였다.

다만 `vi.mock()`을 쓰는 파일은 예외다. 앞선 파일이 실제 모듈을 이미 불러왔다면 모킹이 적용되지 않는다. 이런 파일은 따로 모아 기존처럼 격리해서 실행한다.

## 격리를 끌 때 주의할 점

속도를 얻는 대신 테스트가 서로 영향을 줄 수 있다.

- 가짜 타이머를 켰다면 `vi.useRealTimers()`로 되돌린다.
- 환경 변수와 전역 객체를 바꿨다면 복원한다. `unstubEnvs`, `unstubGlobals` 옵션이 도움이 된다.
- 메모리 캐시나 싱글턴에 남은 상태도 확인한다.

파일 하나만 돌리면 통과하는데 전체를 돌리면 실패한다면, 상태가 새고 있을 가능성이 높다.

## 정리

테스트가 느릴 때는 개별 테스트를 고치기 전에 준비 과정에서 무엇이 반복되는지 먼저 보는 것이 좋다. 우리는 앱 부팅과 DB 초기화만 손봐서 시간을 7분의 1 정도로 줄였다.

## 참고 자료

- [Vitest: Improving Performance](https://vitest.dev/guide/improving-performance)
- [MySQL: TRUNCATE TABLE Statement](https://dev.mysql.com/doc/refman/8.4/en/truncate-table.html)
