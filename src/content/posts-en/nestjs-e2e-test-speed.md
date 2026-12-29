---
title: "How We Cut NestJS E2E Tests from 4m 33s to 40 Seconds"
description: "Without changing the tests themselves, we cut our NestJS E2E run from 4 minutes 33 seconds to about 40 seconds by booting the app once and resetting only the tables that changed."
pubDate: "2026-12-30T19:10:00+09:00"
category: "B.E/Nest JS"
---

When E2E tests are slow, people stop running them. Ours took about 4 minutes 33 seconds for a NestJS project. We got that down to about 40 seconds without changing the tests themselves.

It took two changes: **start the app only once, and clear only the tables that changed.**

The setup is Vitest 2, TypeORM, and MySQL.

## Where the time was going

The slow part was not the tests but the preparation.

| Work | Time | Repeated for |
| --- | --- | --- |
| Importing `AppModule` | About 10 s | Every test file |
| Booting the app and syncing the schema | About 4 s | Every test file |
| Resetting every table | Over 0.4 s | Every test |

The more test files we added, the more we repeated the same preparation.

## 1. Start the app only once

By default, Vitest isolates test files from each other. Each file loads its modules from scratch, which is safe but slow for a large NestJS app.

With isolation turned off, files that run in the same worker share modules:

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

Then have the function that creates the app return the same one every time:

```typescript
let appPromise: Promise<INestApplication> | undefined;

export function getE2EApp() {
  appPromise ??= createApp();
  return appPromise;
}
```

If each file closes the app in `afterAll`, remove that as well. Close the app just once, after all tests have finished.

Where the setting goes depends on your Vitest version. Vitest 4 removed `poolOptions`, so `isolate` goes directly under `test`.

## 2. Clear only the tables that changed

We clear the database before each test so tests do not affect each other. We were running `TRUNCATE` on more than 200 tables every time, even though a single test touches only a few.

So we first find the tables that need clearing. A table qualifies if either is true:

- It has at least one row.
- Its `AUTO_INCREMENT` value has gone up.

The second condition covers tables where rows were inserted and then deleted. They are empty, but the next ID may not be 1.

```typescript
// Read actual values instead of cached statistics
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

`FOREIGN_KEY_CHECKS` applies per connection. If the pool hands you a different connection for each query, the setting may not take effect, so run everything through a single `queryRunner`.

While writing this post, I measured a case where 5 out of 200 tables had changed, using MySQL 8.4 in local Docker:

| Approach | One reset (median of 5) |
| --- | --- |
| `TRUNCATE` every table | 1,881 ms |
| Changed tables only | 79 ms |

Absolute times depend on the environment, but clearing fewer tables is faster everywhere.

## Applying it to unit tests

Our unit tests also spent most of their time importing modules, since loading one entity pulls in hundreds of files through its relations. Turning off isolation in the same way cut them from about 63 seconds to 16.

Files that use `vi.mock()` are the exception. If an earlier file has already loaded the real module, the mock does not apply. We group those files separately and keep running them in isolation.

## What to watch for without isolation

The speed comes at a price: tests can now affect each other.

- If you turned on fake timers, restore them with `vi.useRealTimers()`.
- If you changed environment variables or globals, restore them. The `unstubEnvs` and `unstubGlobals` options help.
- Check for state left behind in memory caches and singletons.

If a file passes on its own but fails in the full run, state is probably leaking.

## Summary

When tests are slow, look at what the preparation repeats before you start fixing individual tests. We changed only app startup and database resets, and the run now takes about a seventh of the time.

## References

- [Vitest: Improving Performance](https://vitest.dev/guide/improving-performance)
- [MySQL: TRUNCATE TABLE Statement](https://dev.mysql.com/doc/refman/8.4/en/truncate-table.html)
