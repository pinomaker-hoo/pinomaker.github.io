---
title: "How to Read Strange and Complex TypeScript Types"
description: "From Awaited<ReturnType<typeof fn>> and (typeof LIST)[number] to infer and template literal types: the order to read nested TypeScript types in, and the cases that do not work the way you expect."
pubDate: "2027-01-02T01:18:00+09:00"
category: "F.E/TypeScript"
---

Sooner or later, you run into types like these in TypeScript code:

```text
Partial<Record<Extract<keyof M, string>, unknown>>
Awaited<ReturnType<typeof setup>>
(typeof STATUS_LIST)[number]
```

They look like a secret code at first, but there is an order to reading them. This post works through the complex types you meet in practice, starting with the easy ones. If the basic types are new to you, start with [Unusual Types in JavaScript and TypeScript](/en/posts/javascript-typescript-unique-types/).

## Angle brackets pass types

Just as a function takes values in `()`, a type takes other types in `<>`. These are called generics.

```typescript
class Stack<T> {
  #items: T[] = [];

  push(item: T) {
    this.#items.push(item);
  }

  pop(): T | undefined {
    return this.#items.pop();
  }
}

const history = new Stack<string>();
history.push('/home');
// @ts-expect-error only strings are allowed
const pushNumber = () => history.push(1);

console.log(history.pop()); // /home
```

`T` is a name for a type that will be decided later. The moment you write `Stack<string>`, every `T` becomes `string`.

This is not the same as `<Stack spacing={2}>` in React code. That is a component drawn on the screen. When the **angle brackets come after the name**, it is a generic.

| Code | Meaning |
| --- | --- |
| `Stack<number>` | The type of a stack that holds numbers |
| `<Stack spacing={2}>` | Renders the `Stack` component (JSX) |

Use `extends` to set a condition that `T` has to meet.

```typescript
function findById<T extends { id: number }>(items: T[], id: number) {
  return items.find((item) => item.id === id);
}

console.log(findById([{ id: 1, name: 'Dooly' }], 1)?.name); // Dooly
```

## Read nested types from the inside out

You evaluate `f(g(x))` from the inside. Read types the same way.

```typescript
async function loadUser() {
  return { id: 1, name: 'Dooly' };
}

type User = Awaited<ReturnType<typeof loadUser>>;
// { id: number; name: string }
```

<div class="table-scroll"><img style="min-width: 640px" width="800" height="208" loading="lazy" decoding="async" src="/images/typescript-complex-types/nested.en.svg" alt="From the loadUser function, typeof gives the function type, ReturnType gives the Promise type, and Awaited gives the User type." /></div>

If the function starts returning a different shape, `User` changes with it. You do not have to write the same shape twice.

The `typeof` here is not the `typeof` of JavaScript. In a type position, it **takes the type from a value**.

These are the types you will often see nested:

| Type | What it does |
| --- | --- |
| `Record<K, V>` | An object with keys `K` and values `V` |
| `Partial<T>` | Makes every property optional |
| `Pick<T, K>` | Keeps only some properties |
| `Omit<T, K>` | Removes some properties |
| `Extract<T, U>` | Keeps only the members of a union that fit `U` |
| `NonNullable<T>` | Removes `null` and `undefined` |
| `ReturnType<T>` | The type a function returns |
| `Awaited<T>` | The type inside a `Promise` |

Now you can read the first type from the top of this post.

```typescript
type Defaults<M> = Partial<Record<Extract<keyof M, string>, unknown>>;

const defaults: Defaults<{ page: number; size: number }> = { page: 1 };
// @ts-expect-error no such name
const typo: Defaults<{ page: number; size: number }> = { pgae: 1 };
```

1. `keyof M`: collect the keys of `M`.
2. `Extract<..., string>`: keep only the string keys.
3. `Record<..., unknown>`: make an object with those keys.
4. `Partial<...>`: make them all optional.

It means "an object that can use only the names in `M`, but does not have to use all of them."

## Turning array values into a type

If you write the list of allowed values and its type separately, it is easy to update only one of them. You can get the type from the array itself.

```typescript
const STATUS_LIST = ['pending', 'paid', 'canceled'] as const;
type Status = (typeof STATUS_LIST)[number];
// 'pending' | 'paid' | 'canceled'

const isStatus = (value: string): value is Status =>
  STATUS_LIST.some((status) => status === value);

console.log(isStatus('paid')); // true
console.log(isStatus('payed')); // false
```

- `as const`: makes the array a list of exact values instead of `string[]`.
- `typeof STATUS_LIST`: takes the type of that array.
- `[number]`: collects the types of the values you can get with a numeric index.

The list still exists at runtime, so you can use it to check input as well.

## Accepting only one of two options

Sometimes you want **only one** of a user ID and an email. A union alone does not stop someone from passing both. This is where `?: never` helps.

```typescript
type UserQuery =
  | { userId: number; email?: never }
  | { email: string; userId?: never };

const byId: UserQuery = { userId: 1 };
// @ts-expect-error cannot pass both
const both: UserQuery = { userId: 1, email: 'dooly@example.com' };
```

No value can be assigned to `never`, so it means "do not use this property."

## Types have an if: conditional types

`A extends B ? X : Y` means "X if A fits B, otherwise Y." Add `infer`, and you can take out the part that matched and give it a name.

```typescript
type ElementOf<T> = T extends readonly (infer Item)[] ? Item : never;

type Name = ElementOf<string[]>; // string
type Nothing = ElementOf<number>; // never
```

Read it as "if `T` is an array, call the type inside it `Item` and return that." `ReturnType` from earlier is built the same way.

You can take strings apart too. Together with template literal types, this extracts variable names from a path.

```typescript
type PathParams<Path extends string> =
  Path extends `${string}:${infer Name}/${infer Rest}`
    ? Name | PathParams<Rest>
    : Path extends `${string}:${infer Name}`
      ? Name
      : never;

type PostParams = PathParams<'/users/:userId/posts/:postId'>;
// 'userId' | 'postId'
```

It takes what is between `:` and `/`, then calls itself with the rest of the string. Types can be recursive.

You can also go through every key of an object to build a new type. This is called a mapped type.

```typescript
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type ProductGetters = Getters<{ name: string; price: number }>;
// { getName: () => string; getPrice: () => number }
```

## Types that do not give what you expect

### Unions are calculated one member at a time

```typescript
type ToArray<T> = T extends unknown ? T[] : never;
type Split = ToArray<string | number>; // string[] | number[]
```

You might expect `(string | number)[]`. But when you pass a union to a conditional type like this, each member is calculated separately and the results are joined. This is called distribution.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="336" loading="lazy" decoding="async" src="/images/typescript-complex-types/distribution.en.svg" alt="Passing the union of string and number to a conditional type calculates each one separately, giving a string array or a number array. With square brackets, it is calculated at once, giving an array that holds strings or numbers." /></div>

If you do not want that, wrap both sides in square brackets.

```typescript
type ToArrayTogether<T> = [T] extends [unknown] ? T[] : never;
type Together = ToArrayTogether<string | number>; // (string | number)[]
```

### Put in never, get never

```typescript
type IsNever<T> = T extends never ? true : false;
type Strange = IsNever<never>; // never

type IsNeverFixed<T> = [T] extends [never] ? true : false;
type Fixed = IsNeverFixed<never>; // true
```

This is distribution again. `never` is a union with no members, so there is nothing to calculate and the result is empty too. Square brackets solve this as well.

### The keys of a union are only the shared ones

```typescript
type Circle = { kind: 'circle'; radius: number };
type Square = { kind: 'square'; width: number };

type ShapeKey = keyof (Circle | Square); // 'kind'
```

When you do not know which of the two it is, `kind` is the only property you can safely read.

### Empty braces are not an empty object

```typescript
const a: {} = 1;
const b: {} = 'hello';
// @ts-expect-error only null and undefined are blocked
const c: {} = null;
```

`{}` means "a value with no required properties," so almost anything fits. To describe an empty object, use `Record<string, never>`.

### Extra properties are blocked only when written directly

```typescript
type Size = { width: number };

// @ts-expect-error extra properties are checked when written directly
const direct: Size = { width: 10, height: 20 };

const box = { width: 10, height: 20 };
const viaVariable: Size = box; // passes when given as a variable
```

The basic rule is that a type matches as long as the required properties are there. The check on objects written directly is an extra that helps catch typos.

## Putting it together: a type from a configuration

Combine all of this, and a single configuration object can produce the type of its input. Validation libraries such as Zod generate types from a similar idea.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="320" loading="lazy" decoding="async" src="/images/typescript-complex-types/schema.en.svg" alt="keyword becomes string, page becomes number, sort becomes latest or price, and tags becomes an array of strings." /></div>

```typescript
type Field =
  | { kind: 'string' }
  | { kind: 'number' }
  | { kind: 'enum'; values: readonly string[] }
  | { kind: 'list'; item: Field };

type ValueOf<F> = F extends { kind: 'string' }
  ? string
  : F extends { kind: 'number' }
    ? number
    : F extends { kind: 'enum'; values: readonly (infer V)[] }
      ? V
      : F extends { kind: 'list'; item: infer Item }
        ? ValueOf<Item>[]
        : never;

type ArgsOf<Schema> = {
  -readonly [K in keyof Schema]: ValueOf<Schema[K]>;
};
```

`ValueOf` turns one field into a type, and `ArgsOf` applies it to every field. `-readonly` removes the `readonly` that `as const` added.

```typescript
const searchSchema = {
  keyword: { kind: 'string' },
  page: { kind: 'number' },
  sort: { kind: 'enum', values: ['latest', 'price'] },
  tags: { kind: 'list', item: { kind: 'string' } },
} as const satisfies Record<string, Field>;

type SearchArgs = ArgsOf<typeof searchSchema>;

const search: SearchArgs = {
  keyword: 'shoes',
  page: 1,
  sort: 'latest', // 'latest' | 'price' only
  tags: ['sale'],
};

console.log(search.sort); // latest
```

`satisfies` checks that the configuration fits the shape of `Field`, while keeping exact values such as `'latest'`.

When you add a field to the configuration, the type changes with it. But this is **a compile-time check**. To know whether a value from outside really has that shape, you still have to read the configuration and check it at runtime.

## A few more

You may not need these soon, but it helps to recognize them.

| Type | What it does |
| --- | --- |
| `number & { __brand: 'UserId' }` | Keeps user IDs and order IDs from being mixed up, even though both are `number` |
| `'red' \| 'blue' \| (string & {})` | Accepts any string, used to keep autocomplete for the suggested values |
| `0 extends 1 & T ? true : false` | Detects whether `T` is `any` |
| `[...A, ...B]['length']` | Adds numbers using tuple lengths |

## How far should you go?

Complex types cost more to read than to write. They also make error messages longer.

- **Worth it**: when it ties together things that must always change together, such as a configuration and its type
- **Better avoided**: when writing the type out by hand takes only a few lines

If you do need a complex type, name the steps in between and leave a comment showing the result. That makes it easier to read.

## Summary

- Angle brackets pass types. When they are nested, read **from the inside out**.
- `typeof` takes a type from a value, and `[number]` takes the value types from an array.
- `extends ? :` is a condition, and `infer` takes out a part and names it.
- If a union splits in a way you did not expect, wrap it in square brackets.

Hover over a type name in your editor to see the calculated result. When a type is hard to read, start from the inside and name one piece at a time.

## References

- [TypeScript: Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
- [TypeScript: Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [TypeScript: Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [TypeScript: Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
