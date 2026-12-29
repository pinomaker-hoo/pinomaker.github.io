---
title: "커밋했는데 이벤트가 사라졌다: runOnTransactionCommit의 함정"
description: "typeorm-transactional의 runOnTransactionCommit은 이미 커밋된 흐름에서 호출하면 에러 없이 콜백을 잃어버린다. 재현 방법과 runAfterCommit으로 해결한 과정을 정리한다."
pubDate: "2026-12-30T19:00:00+09:00"
category: "B.E/Nest JS"
---

회원을 저장하고 알림 이벤트를 보내는 코드를 생각해 보자. 트랜잭션 안에서 이벤트를 바로 보내면, 나중에 롤백됐을 때 저장되지 않은 회원에게 알림이 갈 수 있다. 그래서 이런 이벤트는 커밋된 뒤에 보내는 것이 안전하다.

`typeorm-transactional`은 이를 위해 `runOnTransactionCommit`을 제공한다. 우리도 이 함수를 썼는데, 특정 상황에서 에러도 로그도 없이 이벤트가 사라질 수 있다는 것을 알게 됐다.

이 글은 `typeorm-transactional` 0.5.0 기준이다. 기본 사용법은 [이전 글](/posts/tistory-160/)에 정리해 두었다.

## 처음에 쓴 코드

`runOnTransactionCommit`은 트랜잭션 밖에서 호출하면 예외를 던진다. 그래서 예외가 나면 바로 실행하도록 감싸서 썼다.

```typescript
try {
  runOnTransactionCommit(() => this.eventEmitter.emit('user.created', payload));
} catch {
  // 트랜잭션 밖이면 바로 실행
  this.eventEmitter.emit('user.created', payload);
}
```

트랜잭션 안이면 커밋 후에, 밖이면 즉시 실행된다. 문제가 없어 보인다.

## 이벤트가 사라지는 상황

하지만 "안"과 "밖" 말고 하나가 더 있다. **트랜잭션 안에서 시작했지만, 커밋이 끝난 뒤에도 이어지는 비동기 흐름**이다.

```typescript
@Transactional()
async createUser() {
  await this.userRepository.save(user);
  this.eventEmitter.emit('user.saved', user); // 리스너를 기다리지 않는다
}

@OnEvent('user.saved')
async handleUserSaved(user: User) {
  await this.callExternalApi(user);            // 이 사이에 커밋이 끝난다
  runOnTransactionCommit(() => this.notify()); // 실행되지 않는다
}
```

`typeorm-transactional`은 `AsyncLocalStorage` 같은 비동기 컨텍스트로 현재 트랜잭션을 추적한다. 리스너는 트랜잭션 안에서 시작됐으므로 그 컨텍스트를 그대로 물려받는다. 커밋이 끝나도 컨텍스트는 남아 있다.

그래서 `runOnTransactionCommit`은 예외를 던지지 않고 콜백을 등록한다. 하지만 커밋 신호는 이미 지나갔다. 콜백은 등록만 되고 영영 실행되지 않는다.

실제 MySQL로 확인한 결과다.

| 호출 시점 | `try/catch` 방식 | 기대하는 동작 |
| --- | --- | --- |
| 트랜잭션 안 | 커밋 후 실행 | 커밋 후 실행 |
| 트랜잭션 밖 | 즉시 실행 | 즉시 실행 |
| 커밋 후 이어진 흐름 | **실행되지 않음** | 즉시 실행 |

## 해결: 트랜잭션이 진행 중인지 직접 확인하기

예외가 나는지로 판단하지 않고, 트랜잭션이 아직 진행 중인지 `queryRunner`의 상태를 보고 판단하도록 바꿨다.

```typescript
import {
  getDataSourceByName,
  runOnTransactionCommit,
} from 'typeorm-transactional';

export const isInActiveTransaction = (): boolean => {
  const queryRunner = getDataSourceByName('default')?.manager?.queryRunner;
  return Boolean(queryRunner?.isTransactionActive && !queryRunner.isReleased);
};

export const runAfterCommit = (callback: () => void): void => {
  if (isInActiveTransaction()) {
    runOnTransactionCommit(callback);
    return;
  }

  // 트랜잭션 밖이거나 이미 커밋됐으면 바로 실행
  callback();
};
```

사용하는 쪽은 오히려 단순해진다.

```typescript
runAfterCommit(() => this.eventEmitter.emit('user.created', payload));
```

세 가지 상황 모두 기대한 대로 동작했고, 롤백되면 콜백이 실행되지 않는 것도 확인했다. 기존 코드는 모두 이 함수로 교체했다.

## 주의할 점

**커밋 후 실행이 전달을 보장하지는 않는다.** 커밋 직후 서버가 종료되면 콜백은 실행되지 못한다. 절대 잃어버리면 안 되는 이벤트라면 같은 트랜잭션에서 DB에 기록해 두고 나중에 전달하는 아웃박스 패턴을 고려해야 한다.

**테스트는 실제 DB로 하는 것이 좋다.** `runOnTransactionCommit`을 모킹하면 이 문제는 드러나지 않는다.

## 정리

`runOnTransactionCommit`이 예외를 던지지 않았다고 해서 콜백이 실행된다는 뜻은 아니다. 트랜잭션 안에서 이벤트를 발행하고 리스너가 비동기로 이어진다면, 같은 문제가 있는지 한 번 확인해 볼 만하다.

## 참고 자료

- [typeorm-transactional](https://github.com/Aliheym/typeorm-transactional)
- [NestJS: Events](https://docs.nestjs.com/techniques/events)
