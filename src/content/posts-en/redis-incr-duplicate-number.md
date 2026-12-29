---
title: "Why Did Redis INCR Give Us Duplicate Numbers?"
description: "INCR is atomic, but nothing guarantees that Redis and your database agree. Here is why we issued duplicate invoice numbers and how a small Lua script fixed it."
pubDate: "2026-12-30T19:30:00+09:00"
category: "Database/Database"
---

When you need numbers that go up by one, such as order or invoice numbers, Redis `INCR` is a common choice. Even when several servers call it at once, each gets a different value.

We used `INCR` to issue invoice numbers for each customer, and still ended up with invoices that shared a number. `INCR` was not at fault. The problem was that Redis and the database had different ideas of the latest number.

## The original design

Numbers were issued like this:

1. If a counter exists in Redis, get the next number with `INCR`.
2. If not, read the highest number from the database and initialize the counter.
3. If Redis returns an error, use the highest number in the database plus one.

```typescript
if (await redis.exists(key)) {
  return redis.incr(key);
}

const max = await repository.findMaxCode(customerId, year);
// Initialize the counter with max and issue the next number
```

## How the duplicates happened

The database is consulted only once, when there is no counter. After that, only Redis is trusted. If someone saves a number without going through Redis, the counter never finds out.

| Step | What happened | Redis | Highest in DB |
| --- | --- | --- | --- |
| 1 | A number is issued normally | 4 | 4 |
| 2 | Number 5 is saved to the DB another way | 4 | 5 |
| 3 | `INCR` issues the next number | **5** | 5 |

Step 3 issues 5 again, even though it already exists.

We really did have "another way." The development environment created numbers from the database maximum without Redis, and so did the fallback for Redis errors. In effect, we had several ways of creating numbers for the same database.

## The fix: use the database maximum as a floor

Every time we issue a number, we also pass in the database maximum plus one. If the counter is below that, we raise it.

```lua
local floor = tonumber(ARGV[1])
local code = redis.call('INCR', KEYS[1])

if code < floor then
  redis.call('SET', KEYS[1], floor)
  code = floor
end

return code
```

```typescript
const floor = (await repository.findMaxCode(customerId, year)) + 1;
const code = await redis.eval(script, 1, key, floor);
```

Redis does not run other commands while a script is executing, so the increment, comparison, and write act as a single operation.

It is fine for several requests to read the same maximum. Only the first is raised to the floor, and `INCR` gives the rest the numbers after it. With the counter at 4 and the database maximum at 5, I sent 50 requests at once and got 6 through 55 with no duplicates.

We also switched the development environment to the same method, leaving one normal path for creating numbers. The fallback for Redis errors is still there, but numbers saved through it now count toward the floor for the next one.

## You still need a database constraint

This does not prevent every duplicate. There is still a short window if another path saves a number right after we read the database maximum.

If a number must never repeat, a unique constraint in the database is the last line of defense:

```sql
ALTER TABLE invoice
  ADD UNIQUE KEY uq_invoice_code (customer_id, year, code);
```

You cannot add the constraint while duplicates exist, so clean those up first. If a save fails with a duplicate error, get a new number and try again.

## Summary

`INCR` guarantees values that do not repeat within Redis. It knows nothing about what is in your database.

If there is more than one way to create a number, each has to take the others into account. Reduce them to one path where you can, and let the database have the final say on duplicates.

## References

- [Redis: INCR](https://redis.io/docs/latest/commands/incr/)
- [Redis: Scripting with Lua](https://redis.io/docs/latest/develop/programmability/eval-intro/)
