---
title: "TypeScript의 이상하고 복잡한 타입 읽는 법"
description: "Awaited<ReturnType<typeof fn>>, (typeof LIST)[number], infer, 템플릿 리터럴 타입까지. 꺾쇠가 겹친 TypeScript 타입을 읽는 순서와 예상과 다르게 동작하는 경우를 정리한다."
pubDate: "2027-01-02T01:18:00+09:00"
category: "F.E/TypeScript"
---

TypeScript 코드를 읽다 보면 이런 타입을 만난다.

```text
Partial<Record<Extract<keyof M, string>, unknown>>
Awaited<ReturnType<typeof setup>>
(typeof STATUS_LIST)[number]
```

처음 보면 암호 같지만 읽는 순서가 있다. 이 글에서는 실무에서 만나는 복잡한 타입을 쉬운 것부터 하나씩 풀어 본다. 기본 타입이 낯설다면 [JavaScript와 TypeScript의 독특한 타입](/posts/javascript-typescript-unique-types/)을 먼저 보면 좋다.

## 꺾쇠는 타입을 넘기는 괄호다

함수가 `()`로 값을 받듯, 타입은 `<>`로 다른 타입을 받는다. 이것을 제네릭이라고 한다.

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
// @ts-expect-error string만 넣을 수 있다
const pushNumber = () => history.push(1);

console.log(history.pop()); // /home
```

`T`는 나중에 정해질 타입의 이름이다. `Stack<string>`이라고 쓰는 순간 `T`가 모두 `string`으로 바뀐다.

React 코드의 `<Stack spacing={2}>`와는 다르다. 그것은 화면에 그리는 컴포넌트다. **이름 뒤에 붙은 꺾쇠**가 제네릭이다.

| 코드 | 의미 |
| --- | --- |
| `Stack<number>` | 숫자를 담는 스택 타입 |
| `<Stack spacing={2}>` | `Stack` 컴포넌트를 그린다 (JSX) |

`T`가 가져야 할 조건은 `extends`로 정한다.

```typescript
function findById<T extends { id: number }>(items: T[], id: number) {
  return items.find((item) => item.id === id);
}

console.log(findById([{ id: 1, name: '둘리' }], 1)?.name); // 둘리
```

## 겹친 타입은 안쪽부터 읽는다

함수 `f(g(x))`를 안쪽부터 계산하듯, 타입도 안쪽부터 읽으면 된다.

```typescript
async function loadUser() {
  return { id: 1, name: '둘리' };
}

type User = Awaited<ReturnType<typeof loadUser>>;
// { id: number; name: string }
```

<div class="table-scroll"><img style="min-width: 640px" width="800" height="208" loading="lazy" decoding="async" src="/images/typescript-complex-types/nested.ko.svg" alt="loadUser 함수에서 typeof로 함수 타입을, ReturnType으로 Promise 타입을, Awaited로 User 타입을 차례로 얻는다." /></div>

함수가 돌려주는 모양이 바뀌면 `User`도 따라 바뀐다. 같은 모양을 두 번 적지 않아도 된다.

여기서 `typeof`는 JavaScript의 `typeof`와 다르다. 타입 자리에 쓰면 **값에서 타입을 꺼내는** 역할을 한다.

자주 겹쳐 쓰는 타입은 다음과 같다.

| 타입 | 하는 일 |
| --- | --- |
| `Record<K, V>` | 키가 `K`, 값이 `V`인 객체 |
| `Partial<T>` | 모든 속성을 선택으로 바꾼다 |
| `Pick<T, K>` | 일부 속성만 고른다 |
| `Omit<T, K>` | 일부 속성을 뺀다 |
| `Extract<T, U>` | 유니온에서 `U`에 맞는 것만 남긴다 |
| `NonNullable<T>` | `null`과 `undefined`를 뺀다 |
| `ReturnType<T>` | 함수가 돌려주는 타입 |
| `Awaited<T>` | `Promise`를 벗긴 타입 |

이제 맨 위의 첫 번째 타입도 읽을 수 있다.

```typescript
type Defaults<M> = Partial<Record<Extract<keyof M, string>, unknown>>;

const defaults: Defaults<{ page: number; size: number }> = { page: 1 };
// @ts-expect-error 없는 이름이다
const typo: Defaults<{ page: number; size: number }> = { pgae: 1 };
```

1. `keyof M`: `M`의 키를 모은다.
2. `Extract<..., string>`: 그중 문자열 키만 남긴다.
3. `Record<..., unknown>`: 그 키를 가진 객체를 만든다.
4. `Partial<...>`: 모두 선택으로 바꾼다.

"`M`에 있는 이름만 쓸 수 있고, 전부 쓰지는 않아도 되는 객체"라는 뜻이다.

## 배열의 값을 타입으로 바꾸기

허용할 값의 목록과 타입을 따로 적으면 한쪽만 고치는 실수가 생긴다. 배열 하나에서 타입까지 만들 수 있다.

```typescript
const STATUS_LIST = ['pending', 'paid', 'canceled'] as const;
type Status = (typeof STATUS_LIST)[number];
// 'pending' | 'paid' | 'canceled'

const isStatus = (value: string): value is Status =>
  STATUS_LIST.some((status) => status === value);

console.log(isStatus('paid')); // true
console.log(isStatus('payed')); // false
```

- `as const`: 배열을 `string[]`가 아니라 정확한 값의 목록으로 만든다.
- `typeof STATUS_LIST`: 그 배열의 타입을 꺼낸다.
- `[number]`: 숫자 인덱스로 꺼낼 수 있는 값의 타입을 모은다.

목록은 실행 중에도 남아 있어서 입력값을 검사할 때 그대로 쓸 수 있다.

## 둘 중 하나만 받기

사용자 ID나 이메일 중 **하나만** 받고 싶을 때가 있다. 유니온만으로는 둘 다 넘기는 것을 막지 못한다. 이때 `?: never`를 쓴다.

```typescript
type UserQuery =
  | { userId: number; email?: never }
  | { email: string; userId?: never };

const byId: UserQuery = { userId: 1 };
// @ts-expect-error 둘 다 넘길 수 없다
const both: UserQuery = { userId: 1, email: 'dooly@example.com' };
```

`never`에는 어떤 값도 넣을 수 없으므로, 그 속성은 쓰지 말라는 뜻이 된다.

## 타입에도 if가 있다: 조건부 타입

`A extends B ? X : Y`는 "A가 B에 들어맞으면 X, 아니면 Y"다. 여기에 `infer`를 쓰면 들어맞는 부분을 꺼내 이름을 붙일 수 있다.

```typescript
type ElementOf<T> = T extends readonly (infer Item)[] ? Item : never;

type Name = ElementOf<string[]>; // string
type Nothing = ElementOf<number>; // never
```

"`T`가 배열이면 그 안의 타입을 `Item`이라고 부르고 돌려줘"라고 읽는다. 앞에서 쓴 `ReturnType`도 같은 방법으로 만들어져 있다.

문자열도 나눌 수 있다. 템플릿 리터럴 타입과 함께 쓰면 경로에서 변수 이름을 꺼낸다.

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

`:`와 `/` 사이를 꺼낸 뒤, 남은 문자열로 자기 자신을 다시 부른다. 타입도 재귀가 된다.

객체의 모든 키를 돌며 새 타입을 만들 수도 있다. 이를 매핑된 타입이라고 한다.

```typescript
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type ProductGetters = Getters<{ name: string; price: number }>;
// { getName: () => string; getPrice: () => number }
```

## 결과가 예상과 다른 타입

### 유니온은 하나씩 나눠 계산한다

```typescript
type ToArray<T> = T extends unknown ? T[] : never;
type Split = ToArray<string | number>; // string[] | number[]
```

`(string | number)[]`를 기대하기 쉽지만, 조건부 타입에 유니온을 넘기면 하나씩 나눠 계산한 뒤 합친다. 이를 분배라고 한다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="336" loading="lazy" decoding="async" src="/images/typescript-complex-types/distribution.ko.svg" alt="조건부 타입에 string 또는 number 유니온을 넘기면 각각 계산해 string 배열 또는 number 배열이 된다. 대괄호로 감싸면 한 번에 계산해 string이나 number를 담는 배열이 된다." /></div>

나누고 싶지 않다면 대괄호로 감싼다.

```typescript
type ToArrayTogether<T> = [T] extends [unknown] ? T[] : never;
type Together = ToArrayTogether<string | number>; // (string | number)[]
```

### never를 넣으면 never가 나온다

```typescript
type IsNever<T> = T extends never ? true : false;
type Strange = IsNever<never>; // never

type IsNeverFixed<T> = [T] extends [never] ? true : false;
type Fixed = IsNeverFixed<never>; // true
```

이것도 분배 때문이다. `never`는 아무것도 없는 유니온이라 나눠서 계산할 대상이 없고, 결과도 비어 있다. 역시 대괄호로 감싸면 해결된다.

### 유니온의 키는 공통된 것만 나온다

```typescript
type Circle = { kind: 'circle'; radius: number };
type Square = { kind: 'square'; width: number };

type ShapeKey = keyof (Circle | Square); // 'kind'
```

둘 중 무엇인지 모르는 상태에서 안전하게 읽을 수 있는 것은 `kind`뿐이기 때문이다.

### 빈 중괄호는 빈 객체가 아니다

```typescript
const a: {} = 1;
const b: {} = 'hello';
// @ts-expect-error null과 undefined만 막는다
const c: {} = null;
```

`{}`는 "속성을 요구하지 않는 값"이라는 뜻이라 거의 모든 값이 들어간다. 빈 객체를 나타내려면 `Record<string, never>`를 쓴다.

### 남는 속성은 직접 쓸 때만 막는다

```typescript
type Size = { width: number };

// @ts-expect-error 객체를 직접 쓰면 남는 속성을 검사한다
const direct: Size = { width: 10, height: 20 };

const box = { width: 10, height: 20 };
const viaVariable: Size = box; // 변수로 넘기면 통과한다
```

필요한 속성만 갖추면 타입이 맞는 것이 원칙이다. 직접 쓸 때 검사하는 것은 오타를 잡아 주기 위한 추가 기능이다.

## 종합: 설정에서 타입 만들기

지금까지 본 것을 합치면, 설정 객체 하나로 입력값의 타입을 계산할 수 있다. Zod 같은 검증 라이브러리가 타입을 만들어 주는 것도 비슷한 발상이다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="320" loading="lazy" decoding="async" src="/images/typescript-complex-types/schema.ko.svg" alt="keyword는 string, page는 number, sort는 latest 또는 price, tags는 string 배열 타입으로 바뀐다." /></div>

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

`ValueOf`는 필드 하나를 타입으로 바꾸고, `ArgsOf`는 모든 필드에 이를 적용한다. `-readonly`는 `as const` 때문에 붙은 `readonly`를 떼어 낸다.

```typescript
const searchSchema = {
  keyword: { kind: 'string' },
  page: { kind: 'number' },
  sort: { kind: 'enum', values: ['latest', 'price'] },
  tags: { kind: 'list', item: { kind: 'string' } },
} as const satisfies Record<string, Field>;

type SearchArgs = ArgsOf<typeof searchSchema>;

const search: SearchArgs = {
  keyword: '신발',
  page: 1,
  sort: 'latest', // 'latest' | 'price'만 가능하다
  tags: ['할인'],
};

console.log(search.sort); // latest
```

`satisfies`는 설정이 `Field`의 모양에 맞는지 검사하면서도, `'latest'` 같은 정확한 값은 그대로 남긴다.

설정에 필드를 추가하면 타입도 함께 바뀐다. 단, 이것은 **컴파일할 때의 검사**다. 외부에서 들어온 값이 정말 그 모양인지는 설정을 읽어 실행 중에 따로 확인해야 한다.

## 이런 것도 있다

당장 쓸 일은 적지만, 만났을 때 알아볼 수 있으면 좋은 타입이다.

| 타입 | 하는 일 |
| --- | --- |
| `number & { __brand: 'UserId' }` | 같은 `number`라도 사용자 ID와 주문 ID를 섞지 못하게 한다 |
| `'red' \| 'blue' \| (string & {})` | 모든 문자열을 받되 추천 값의 자동 완성을 남기려고 쓴다 |
| `0 extends 1 & T ? true : false` | `T`가 `any`인지 알아낸다 |
| `[...A, ...B]['length']` | 튜플 길이로 덧셈을 한다 |

## 어디까지 써야 할까?

복잡한 타입은 만들 때보다 읽을 때 비용이 더 든다. 오류 메시지도 길어진다.

- **쓸 만한 경우**: 설정과 타입처럼 늘 함께 바뀌어야 하는 것을 하나로 묶을 때
- **피할 경우**: 타입을 직접 적어도 몇 줄이면 끝날 때

복잡한 타입이 필요하다면 중간 단계에 이름을 붙이고, 결과가 어떤 모양인지 주석으로 남기면 읽기 쉬워진다.

## 정리

- 꺾쇠는 타입을 넘기는 괄호이고, 겹치면 **안쪽부터** 읽는다.
- `typeof`는 값에서 타입을, `[number]`는 배열에서 값의 타입을 꺼낸다.
- `extends ? :`는 조건문, `infer`는 꺼내서 이름 붙이기다.
- 유니온이 이상하게 나뉘면 대괄호로 감싼다.

편집기에서 타입 이름에 마우스를 올리면 계산된 결과를 볼 수 있다. 읽기 어려운 타입은 안쪽부터 하나씩 이름을 붙여 확인해 보자.

## 참고 자료

- [TypeScript: Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
- [TypeScript: Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [TypeScript: Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [TypeScript: Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
