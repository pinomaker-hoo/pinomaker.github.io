---
title: "코딩 에이전트가 팀의 규칙을 따르게 하는 린터"
description: "Factory 글의 핵심을 한국어로 정리하고, ESLint로 모듈 경계를 지키는 예시를 살펴본다."
pubDate: "2027-01-02"
category: "외국 번역"
tags: ["AI 에이전트", "ESLint"]
source:
  title: "Using Linters to Direct Agents"
  author: "Alvin Sng"
  publisher: "Factory"
  pubDate: "2025-09-05"
  url: "https://factory.com/news/using-linters-to-direct-agents"
---

코딩 에이전트가 기능은 제대로 구현했는데 금지된 모듈을 가져왔다면, 리뷰에서 발견할 때까지 수정할 기회가 없다. 린터가 해당 줄에서 이유와 대안을 알려 주면 에이전트는 작업 중에 바로 고칠 수 있다.

이 글은 Factory 원문의 핵심을 한국어로 요약하고, 가상의 JavaScript 프로젝트를 예로 적용 방법을 살펴본다.

## Factory가 제안하는 방식

Alvin Sng는 팀 규칙의 배경과 예시를 `AGENTS.md`에 적고, 자동으로 판별할 수 있는 부분을 린트 규칙으로 옮기자고 제안한다. 에이전트가 수정하는 동안 검사 결과를 받아 다시 작업할 수 있고, CI에서도 같은 위반을 찾아낼 수 있다. 코드 검색을 쉽게 하는 이름 규칙과 모듈 간 의존성을 제한하는 규칙이 대표적인 적용 대상이다. [Factory 원문](https://factory.com/news/using-linters-to-direct-agents)

## 예시로 보는 모듈 경계 검사

HTTP 핸들러가 청구 기능을 호출하는 프로젝트를 가정해 보자. 청구 모듈의 공개 API는 `#billing`이고, `#billing/internal/store`는 모듈 내부에서만 쓰는 저장소다. 핸들러가 저장소를 직접 가져오기 시작하면 청구 모듈 안에서 구현을 바꿀 때 HTTP 계층까지 함께 수정해야 할 수 있다.

ESLint의 `no-restricted-imports`를 `src/http`에 적용하면 핸들러의 정적 import에 이 경계를 적용할 수 있다. 아래 설정은 두 import 경로가 프로젝트에 정의되어 있다고 가정한다. [ESLint 규칙 문서](https://eslint.org/docs/latest/rules/no-restricted-imports)

```javascript
// eslint.config.mjs
export default [
  {
    files: ['src/http/**/*.js'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [{
          regex: '^#billing/internal(?:/|$)',
          message: 'Import from the public billing API at #billing.',
        }],
      }],
    },
  },
]
```

`src/http/invoices.js`에서 `#billing/internal/store`를 가져오면 린트 오류가 발생한다. 메시지에 공개 경로인 `#billing`을 명시했으므로, 에이전트는 먼저 그 경로에서 필요한 함수를 찾을 수 있다. 공개 API에 필요한 기능이 빠져 있다면 청구 모듈에 그 기능을 추가할지 판단하게 된다.

위 설정이 검사하는 건 import 문에 적힌 경로다. 프로젝트에서 같은 파일을 상대 경로나 다른 별칭으로도 가져올 수 있다면, 그 경로를 검사 대상에 추가하거나 실제 파일 위치를 기준으로 모듈 경계를 검사해야 한다. [ESLint 규칙 문서](https://eslint.org/docs/latest/rules/no-restricted-imports)

## 첫 규칙은 반복되는 리뷰 지적에서 찾기

최근 리뷰에서 같은 지적이 여러 번 나왔다면, 위반 코드와 허용 코드 한 가지씩을 먼저 적어 보자. 이 예시라면 `#billing/internal/store`를 가져오는 핸들러에서 오류가 나고, `#billing`을 사용하는 핸들러는 통과해야 한다. 두 경우를 확인하고 에이전트에게도 그 검사를 실행하는 명령을 알려 주면 된다.

린트가 통과한 뒤에는 호출 결과도 확인한다. 공개 함수로 바꾼 뒤에도 존재하지 않는 청구서를 조회하면 이전과 같은 HTTP 상태를 반환하는지 테스트할 수 있다. 이렇게 역할을 나누면 모듈 경계는 린터가 확인하고, 사용자가 받는 응답은 테스트로 검증할 수 있다.
