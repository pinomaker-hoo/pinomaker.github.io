---
title: "Committed, but the Event Vanished: A runOnTransactionCommit Pitfall"
description: "In typeorm-transactional, calling runOnTransactionCommit from a flow that has already committed silently drops the callback. Here is how to reproduce it and how a small runAfterCommit helper fixes it."
pubDate: "2026-12-30T19:00:00+09:00"
category: "B.E/Nest JS"
---

Say you save a member and then send a notification event. If you send it inside the transaction and the transaction later rolls back, someone may be notified about a member who was never saved. It is safer to send events like this after the commit.

`typeorm-transactional` provides `runOnTransactionCommit` for this. We used it too, until we found that in one situation events can disappear with no error and no log.

This post is based on `typeorm-transactional` 0.5.0. I covered the basics in [an earlier post](/en/posts/tistory-160/).

## The original code

`runOnTransactionCommit` throws if you call it outside a transaction. So we wrapped it and ran the callback right away when it threw:

```typescript
try {
  runOnTransactionCommit(() => this.eventEmitter.emit('user.created', payload));
} catch {
  // Not in a transaction, so run it now
  this.eventEmitter.emit('user.created', payload);
}
```

Inside a transaction it runs after the commit; outside, it runs immediately. It looks fine.

## When the event disappears

There is a third case besides "inside" and "outside": **an async flow that starts inside a transaction and continues after it commits.**

```typescript
@Transactional()
async createUser() {
  await this.userRepository.save(user);
  this.eventEmitter.emit('user.saved', user); // does not wait for the listener
}

@OnEvent('user.saved')
async handleUserSaved(user: User) {
  await this.callExternalApi(user);            // the commit finishes meanwhile
  runOnTransactionCommit(() => this.notify()); // never runs
}
```

`typeorm-transactional` tracks the current transaction through an async context such as `AsyncLocalStorage`. The listener started inside the transaction, so it inherits that context, and the context is still there after the commit.

As a result, `runOnTransactionCommit` does not throw. It registers the callback, but the commit signal has already passed. The callback stays registered and never runs.

Here is what I saw against a real MySQL database:

| Called from | With `try/catch` | Expected |
| --- | --- | --- |
| Inside a transaction | Runs after the commit | Runs after the commit |
| Outside a transaction | Runs immediately | Runs immediately |
| A flow continuing after the commit | **Never runs** | Runs immediately |

## The fix: check whether the transaction is still active

Instead of relying on an exception, we now look at the state of the `queryRunner` to see whether the transaction is still in progress.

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

  // Outside a transaction or already committed, so run it now
  callback();
};
```

The calling code gets simpler, too:

```typescript
runAfterCommit(() => this.eventEmitter.emit('user.created', payload));
```

All three cases now behave as expected, and I confirmed that the callback does not run after a rollback. We replaced all of the old code with this function.

## Things to watch out for

**Running after the commit does not guarantee delivery.** If the server stops right after the commit, the callback never gets to run. For events you must not lose, consider the outbox pattern: record the event in the database in the same transaction and deliver it later.

**Test against a real database.** If you mock `runOnTransactionCommit`, this problem will not show up.

## Summary

Just because `runOnTransactionCommit` did not throw does not mean the callback will run. If you emit events inside a transaction and their listeners continue asynchronously, it is worth checking for this problem.

## References

- [typeorm-transactional](https://github.com/Aliheym/typeorm-transactional)
- [NestJS: Events](https://docs.nestjs.com/techniques/events)
