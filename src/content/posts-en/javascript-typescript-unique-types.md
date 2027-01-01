---
title: "Unusual Types and Data Structures in JavaScript and TypeScript"
description: "Arrays with holes, objects that reorder their keys, WeakMap, and ArrayBuffer, plus TypeScript's tuples, unions, and never: types that behave differently from other languages."
pubDate: "2027-01-02T01:16:00+09:00"
category: "CS/자료구조"
---

[Basic data structures](/en/posts/data-structures-basics/) are much the same in any language. But JavaScript and TypeScript have some types that look strange if you come from another language.

This post collects them. Some have counterparts elsewhere, but I focused on the ones whose behavior is different enough to be confusing.

| Language | Type | What is unusual |
| --- | --- | --- |
| JavaScript | `undefined` and `null` | There are two kinds of "nothing" |
| JavaScript | `Symbol` | Makes keys that never clash |
| JavaScript | Objects | Keys that look like numbers come first |
| JavaScript | Arrays | They can have holes in the middle |
| JavaScript | `WeakMap`, `WeakSet` | When the key goes away, so does the value |
| JavaScript | `ArrayBuffer` | The same memory can be read as different types |
| TypeScript | Literals and unions | A value itself can be a type |
| TypeScript | Tuples | At runtime, they are ordinary arrays |
| TypeScript | `unknown`, `never` | They stand for any value and for an impossible one |

There is an important difference between the two. JavaScript types really exist while the code runs. TypeScript types **disappear when the code is compiled.**

## JavaScript: types that exist at runtime

### 1. undefined and null

Most languages have one way to say "no value." JavaScript has two.

- `undefined`: no value has been set yet. Usually the language puts it there.
- `null`: a developer has explicitly marked that there is no value.

The difference shows when you convert to JSON.

```javascript
const user = { nickname: undefined, phone: null };

console.log(JSON.stringify(user)); // {"phone":null}
console.log(typeof null); // object
```

A property that is `undefined` is left out entirely, while `null` stays. Some APIs use this to tell "do not change" apart from "clear the value."

`typeof null` is `object` because of a mistake in an early version that was kept for compatibility. `null` is not an object, so check for it with `value === null`.

### 2. Symbol

Every call to `Symbol()` creates a new value. Even with the same description, two symbols are different.

```javascript
const id = Symbol('id');
const account = { id: 'pino', [id]: 1004 };

console.log(Symbol('id') === Symbol('id')); // false
console.log(account[id]); // 1004
console.log(Object.keys(account).join(' ')); // id
```

It does not clash with the string key `id`, and it does not appear in `Object.keys()`. It is not hidden, though. `Object.getOwnPropertySymbols()` can find it, so do not use it to store secrets.

The language also defines some symbols in advance. If you implement `Symbol.iterator` on an object, you can loop over it with `for...of`. The [post on Symbol](/en/posts/tistory-71/) has more details.

### 3. Objects that reorder their keys

Objects resemble hash maps in that they store keys and values, but their order is unusual.

```javascript
const scores = { b: 1, 20: 2, a: 3, 10: 4 };

console.log(Object.keys(scores).join(' ')); // 10 20 b a
```

Keys that look like non-negative integers come first, **from smallest to largest**. Other string keys follow in the order they were added. So if you use user IDs as keys, the order you added them in is lost.

Object keys are always strings or symbols. Even if you use a number, it becomes a string. If you need to keep the insertion order and the type of the keys, use `Map`.

```javascript
const ranking = new Map([
  [20, 'Dooly'],
  [10, 'Ddochi'],
]);

console.log([...ranking.keys()].join(' ')); // 20 10
console.log(ranking.has('20')); // false
```

### 4. Arrays with holes

A JavaScript array is a kind of object, so it can have gaps in the middle. This is called a sparse array.

```javascript
const seats = ['A', , 'C'];

console.log(seats.length); // 3
console.log(1 in seats); // false
console.log(seats[1]); // undefined
```

Reading a hole gives you `undefined`, but that is not the same as holding `undefined`. `map()` and `forEach()` skip holes.

`new Array(3)` also creates three holes. If you call `map()` on it, the function never runs.

```javascript
let calls = 0;
new Array(3).map(() => calls++);
const numbers = Array.from({ length: 3 }, (_, index) => index);

console.log(calls); // 0
console.log(numbers.join(' ')); // 0 1 2
```

When you need an array filled with values, `Array.from()` is the safe choice.

### 5. WeakMap and WeakSet

When you use an object as a key in a `Map`, the `Map` holds on to it, so it stays in memory even if nothing else uses it. `WeakMap` does not hold on to its keys.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="320" loading="lazy" decoding="async" src="/images/javascript-typescript-unique-types/weakmap.en.svg" alt="When the variable no longer uses the object, Map still holds the key, so the object and value stay in memory. WeakMap does not hold the key, so both are cleaned up." /></div>

Use it to store information that belongs to an object and should go away with it. Here is an example that caches a calculation:

```javascript
const cache = new WeakMap();
let computed = 0;

function getTotal(order) {
  if (!cache.has(order)) {
    computed++;
    cache.set(order, order.prices.reduce((sum, price) => sum + price, 0));
  }
  return cache.get(order);
}

const order = { prices: [1000, 2500] };

console.log(getTotal(order)); // 3500
console.log(getTotal(order)); // 3500
console.log(computed); // 1
```

Once nothing uses `order` anymore, its cache entry can be cleaned up as well. You do not have to delete it yourself.

There are some limits:

- Strings and numbers cannot be keys. Only objects, and symbols created with `Symbol()`, can.
- There is no `size`, and you cannot loop over it, because there is no way to know when entries will be cleaned up.
- It does not notice changes to the contents. If you modify `prices` in the code above, you still get the old total.

`WeakSet` holds only objects, without values. Use it to mark objects you have already processed.

### 6. ArrayBuffer and typed arrays

An `ArrayBuffer` is a block of memory made of bytes. You cannot read or write it directly. You go through a **view**, which decides how to interpret it.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="280" loading="lazy" decoding="async" src="/images/javascript-typescript-unique-types/buffer.en.svg" alt="Writing 258 with a DataView sets the first two bytes of the ArrayBuffer to 1 and 2. Reading with a Uint8Array gives 1, 2, 0, 0." /></div>

```javascript
const buffer = new ArrayBuffer(4);
const bytes = new Uint8Array(buffer);
const view = new DataView(buffer);

view.setUint16(0, 258); // write 258 into two bytes

console.log(bytes.join(' ')); // 1 2 0 0
```

258 is `1 × 256 + 2`, so it is stored in two bytes as 1 and 2. A value written through the `DataView` shows up in the `Uint8Array` because both are looking at the same memory.

Integer typed arrays such as this one cut off values outside their range without an error.

```javascript
const pixel = new Uint8Array(1);
pixel[0] = 300; // can only hold 0 to 255

console.log(pixel[0]); // 44
```

Use them for files, images, and network data. Node.js's `Buffer` also extends `Uint8Array`.

## TypeScript: types that disappear when compiled

From here on, this is about **how your code is checked**, not about what happens when it runs.

### 7. Literals and unions

In TypeScript, a single value can be a type. Join these literal types with `|`, and you can accept only a fixed set of values.

```typescript
type OrderStatus = 'pending' | 'paid' | 'canceled';

const status: OrderStatus = 'paid';

// @ts-expect-error not in the list
const wrong: OrderStatus = 'payed';
```

Unions of objects are even more useful when they share a property. The moment you check that property, TypeScript works out the rest of the shape. This is called a discriminated union.

```typescript
type PaymentResult =
  | { type: 'success'; paymentId: string }
  | { type: 'failure'; reason: string };

function describe(result: PaymentResult): string {
  if (result.type === 'success') {
    return `Payment ID ${result.paymentId}`;
  }
  return `Failed: ${result.reason}`; // only failure is left here
}

console.log(describe({ type: 'failure', reason: 'limit exceeded' })); // Failed: limit exceeded
```

It stops you at compile time from giving a success a `reason`, or from reading the `paymentId` of a failure.

### 8. Tuples

A tuple is an array with a fixed length and a type for each position.

```typescript
type Point = [x: number, y: number];

const point: Point = [10, 20];
const [x, y] = point;

// @ts-expect-error one value is missing
const broken: Point = [10];

console.log(x + y); // 30
```

React's `useState` also returns a tuple, pairing a value with a function.

A Python tuple cannot be changed once it is created, but a TypeScript tuple is an ordinary array at runtime. TypeScript does not even stop you from calling `push()`.

```typescript
point.push(30); // no error
console.log(point.length); // 3

const fixed: readonly [number, number] = [10, 20];
// @ts-expect-error a readonly tuple has no push
const tryPush = () => fixed.push(30);
```

For a tuple that should not change, add `readonly`. This too is checked only at compile time.

### 9. unknown and never

These two sit at opposite ends of the type system.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="328" loading="lazy" decoding="async" src="/images/javascript-typescript-unique-types/type-range.en.svg" alt="string, number, boolean, and object can all be assigned to unknown. never can be assigned to every type, but no value can be assigned to never." /></div>

You can put anything into `unknown`, but you cannot use it until you check its type. It is a safer choice than `any` for values from outside.

```typescript
function getLength(value: unknown): number {
  // reading value.length here would be an error
  if (typeof value === 'string') return value.length;
  return 0;
}

console.log(getLength('hello')); // 5
console.log(getLength(123)); // 0
```

`never` is a type that no value can be assigned to. It may seem useless, but it is good for finding cases you missed.

```typescript
function toLabel(status: OrderStatus): string {
  switch (status) {
    case 'pending':
      return 'Awaiting payment';
    case 'paid':
      return 'Paid';
    case 'canceled':
      return 'Canceled';
    default: {
      const unreachable: never = status;
      throw new Error(`Unknown status: ${unreachable}`);
    }
  }
}

console.log(toLabel('paid')); // Paid
```

If every case is handled, nothing is left for `default`, so `status` becomes `never`. If you later add `'refunded'` to `OrderStatus`, this line fails to compile and shows you exactly where to make a change.

The [post on any, unknown, void, and never](/en/posts/tistory-69/) explains how they differ.

## Types are compared by shape, not by name

In Java, classes with different names are different types. TypeScript treats them as **compatible if their shapes match**. This is called structural typing.

```typescript
type UserId = { value: number };
type OrderId = { value: number };

const userId: UserId = { value: 1 };
const orderId: OrderId = userId; // no error
```

It is convenient, but it also lets you pass a user ID where an order ID belongs. If you need to tell them apart, give each one a different literal property, such as `type: 'user'`.

## Types do not check values for you

TypeScript types do not exist at runtime. Putting a type on an API response does not check whether the actual value has that shape.

```typescript
type Product = { price: number };

const product = JSON.parse('{"price":"1000"}') as Product;

console.log(typeof product.price); // string
```

The type says `number`, but the value is really a string. For values that come from outside, check them with `typeof` or use a validation library such as Zod.

## Summary

| Situation | Choose |
| --- | --- |
| Keep the insertion order or the type of the keys | `Map` |
| Drop attached information when the object goes away | `WeakMap` |
| Work with individual bytes | `ArrayBuffer` and views |
| Accept only certain values | A union of literals |
| The shape of the data depends on the state | A discriminated union |
| The value comes from outside | `unknown` and a runtime check |
| Find cases you missed | `never` |

With JavaScript types, remember **how they actually behave**. With TypeScript types, remember **what they prevent and what they do not**.

More complex types, such as `infer` and `Awaited<ReturnType<...>>`, are covered in [How to Read Complex TypeScript Types](/en/posts/typescript-complex-types/).

## References

- [MDN: Symbol](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol)
- [MDN: WeakMap](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap)
- [MDN: ArrayBuffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer)
- [TypeScript: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [TypeScript: Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html)
