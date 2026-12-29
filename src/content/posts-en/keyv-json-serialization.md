---
title: "Caches Use CPU Too: Why We Switched Keyv to Native JSON"
description: "Keyv's default serialization is slower than native JSON. Here is a direct comparison on 79 KB of data, the two-line change, and what to check before you make it."
pubDate: "2026-12-30T19:20:00+09:00"
category: "B.E/Node JS"
---

We add caches to make responses faster. Skipping the database should lighten the load on the server, too. But reading from a Redis cache is not free. Turning a stored string back into an object takes CPU.

Our NestJS server uses `cache-manager` and Keyv for its Redis cache. While looking into why each request was using more CPU, we ended up at Keyv's default serialization and fixed it by changing two lines.

This post is based on Keyv 5.6.0 and `@keyv/serialize` 1.1.1.

## What is serialization?

Redis cannot store a JavaScript object as is. You convert it to a string when saving (serialization) and back to an object when reading (deserialization).

```text
Write: object ──serialize────▶ string ──▶ Redis
Read:  object ◀──deserialize── string ◀── Redis
```

This runs on the main thread. The larger the cached values and the more requests you get, the more it costs.

## Why is Keyv's default slower?

You might expect `JSON.stringify` and `JSON.parse`, but Keyv uses its own functions. They support `Buffer`, which plain JSON cannot restore to its original form.

- **When saving:** it walks the object recursively and builds the string piece by piece.
- **When reading:** it passes a reviver function to `JSON.parse` and checks every value.

Native `JSON` is optimized inside the engine. Keyv's approach calls a JavaScript function for each value, so the gap grows with the data.

## How big is the difference?

I compared them on 79 KB of data, a list of 500 members. These are the median of seven averages, each over 500 runs, on Node.js 22.23.2:

| Operation | Keyv default | Native JSON | Difference |
| --- | --- | --- | --- |
| Serialize | 0.756 ms | 0.137 ms | 5.5x |
| Deserialize | 1.549 ms | 0.214 ms | 7.2x |

A millisecond or so sounds small. But if you read a cache like this 200 times per second, deserialization alone takes about 310 ms every second, roughly 30% of a core. With native JSON it is about 43 ms.

The ratio depends on the shape of your data, so measuring your own cached values gives the most accurate answer.

## How to change it

Keyv lets you replace its serialization functions:

```typescript
CacheModule.registerAsync({
  isGlobal: true,
  useFactory: () => {
    const keyv = createKeyv('redis://localhost:6379');

    keyv.serialize = JSON.stringify;
    keyv.deserialize = JSON.parse;

    return { stores: [keyv] };
  },
});
```

## Check these first

**Make sure you do not store `Buffer` values.** A `Buffer` saved with native JSON comes back as a plain object. If you cache binary data such as images, keep the default. We only cache JSON responses, so this was not an issue.

**Clear the existing cache.** Keyv adds an extra `:` to strings that start with `:`. If you read values saved the old way with `JSON.parse`, that character stays. It is safer to clear the cache or change the key names when you deploy.

**`Date` becomes a string either way.** If you need date methods after reading a value, convert it back to a `Date` yourself.

## Summary

A cache takes load off the database but adds the cost of serialization. If your hit rate is high and so is your CPU usage, serialization is worth a look.

Keeping cached values small matters just as much as which functions you use. Store only the fields the screen needs, and any serializer gets faster.

## References

- [Keyv documentation](https://keyv.org/docs/keyv/)
- [NestJS: Caching](https://docs.nestjs.com/techniques/caching)
