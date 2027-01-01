---
title: "JavaScript와 TypeScript의 독특한 타입과 자료 구조"
description: "빈 칸이 있는 배열, 순서가 바뀌는 객체, WeakMap, ArrayBuffer부터 TypeScript의 튜플, 유니온, never까지 다른 언어와 다르게 동작하는 타입을 정리한다."
pubDate: "2027-01-02T01:16:00+09:00"
category: "CS/자료구조"
---

[기본 자료 구조](/posts/data-structures-basics/)는 어느 언어에서나 비슷하다. 하지만 JavaScript와 TypeScript에는 다른 언어를 쓰다 오면 낯선 타입이 있다.

이 글에서는 그런 타입을 모았다. 비슷한 기능이 다른 언어에 있는 것도 있지만, 동작이 달라 헷갈리기 쉬운 것 위주로 골랐다.

| 구분 | 타입 | 특이한 점 |
| --- | --- | --- |
| JavaScript | `undefined`와 `null` | "없음"이 두 가지다 |
| JavaScript | `Symbol` | 절대 겹치지 않는 키를 만든다 |
| JavaScript | 객체 | 숫자 모양의 키가 앞으로 온다 |
| JavaScript | 배열 | 중간이 비어 있을 수 있다 |
| JavaScript | `WeakMap`, `WeakSet` | 키가 사라지면 값도 정리된다 |
| JavaScript | `ArrayBuffer` | 같은 메모리를 여러 타입으로 읽는다 |
| TypeScript | 리터럴과 유니온 | 값 자체가 타입이 된다 |
| TypeScript | 튜플 | 실행하면 평범한 배열이다 |
| TypeScript | `unknown`, `never` | 모든 값과 불가능한 값을 나타낸다 |

둘은 중요한 차이가 있다. JavaScript의 타입은 실행 중에 실제로 존재하지만, TypeScript의 타입은 **컴파일하면 사라진다.**

## JavaScript: 실행 중에 존재하는 타입

### 1. undefined와 null

대부분의 언어는 "값이 없음"을 하나로 표현하지만 JavaScript에는 두 개가 있다.

- `undefined`: 값이 아직 정해지지 않았다. 주로 언어가 넣어 준다.
- `null`: 값이 없다고 개발자가 직접 표시했다.

둘은 JSON으로 바꿀 때 차이가 드러난다.

```javascript
const user = { nickname: undefined, phone: null };

console.log(JSON.stringify(user)); // {"phone":null}
console.log(typeof null); // object
```

`undefined`인 속성은 아예 빠지고 `null`은 남는다. API에서 "수정하지 않음"과 "값을 지움"을 구별할 때 이 차이를 이용하기도 한다.

`typeof null`이 `object`인 것은 초기 버전의 오류가 호환성 때문에 그대로 남은 것이다. `null`은 객체가 아니므로 `value === null`로 확인해야 한다.

### 2. Symbol

`Symbol()`은 호출할 때마다 새로운 값을 만든다. 설명이 같아도 서로 다르다.

```javascript
const id = Symbol('id');
const account = { id: 'pino', [id]: 1004 };

console.log(Symbol('id') === Symbol('id')); // false
console.log(account[id]); // 1004
console.log(Object.keys(account).join(' ')); // id
```

문자열 키 `id`와 충돌하지 않고, `Object.keys()`에도 나오지 않는다. 단, 숨겨진 것은 아니다. `Object.getOwnPropertySymbols()`로 찾을 수 있으므로 비밀 값을 넣는 용도로는 쓸 수 없다.

언어가 미리 정해 둔 심볼도 있다. 객체에 `Symbol.iterator`를 구현하면 `for...of`로 순회할 수 있다. 자세한 내용은 [Symbol 글](/posts/tistory-71/)에서 다뤘다.

### 3. 순서가 바뀌는 객체

객체는 키와 값을 저장한다는 점에서 해시맵과 비슷하지만, 순서가 특이하다.

```javascript
const scores = { b: 1, 20: 2, a: 3, 10: 4 };

console.log(Object.keys(scores).join(' ')); // 10 20 b a
```

0 이상의 정수처럼 생긴 키가 먼저 **작은 순서대로** 나오고, 나머지 문자열 키는 넣은 순서대로 나온다. 사용자 ID를 키로 쓰면 넣은 순서가 유지되지 않는다는 뜻이다.

객체의 키는 문자열 아니면 심볼이다. 숫자를 넣어도 문자열로 바뀐다. 넣은 순서와 키의 타입을 지켜야 한다면 `Map`을 쓴다.

```javascript
const ranking = new Map([
  [20, '둘리'],
  [10, '또치'],
]);

console.log([...ranking.keys()].join(' ')); // 20 10
console.log(ranking.has('20')); // false
```

### 4. 빈 칸이 있는 배열

JavaScript의 배열은 객체의 한 종류다. 그래서 중간이 비어 있을 수 있다. 이를 희소 배열이라고 한다.

```javascript
const seats = ['A', , 'C'];

console.log(seats.length); // 3
console.log(1 in seats); // false
console.log(seats[1]); // undefined
```

빈 칸을 읽으면 `undefined`가 나오지만, `undefined`가 들어 있는 것과는 다르다. `map()`과 `forEach()`는 빈 칸을 건너뛴다.

`new Array(3)`도 빈 칸 3개를 만든다. 그래서 여기에 `map()`을 써도 함수가 한 번도 실행되지 않는다.

```javascript
let calls = 0;
new Array(3).map(() => calls++);
const numbers = Array.from({ length: 3 }, (_, index) => index);

console.log(calls); // 0
console.log(numbers.join(' ')); // 0 1 2
```

값을 채운 배열이 필요하다면 `Array.from()`을 쓰는 것이 안전하다.

### 5. WeakMap과 WeakSet

`Map`에 객체를 키로 넣으면, 다른 곳에서 그 객체를 더 쓰지 않아도 `Map`이 붙잡고 있어 메모리에 남는다. `WeakMap`은 키를 붙잡지 않는다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="320" loading="lazy" decoding="async" src="/images/javascript-typescript-unique-types/weakmap.ko.svg" alt="변수가 객체를 더 쓰지 않을 때 Map은 키인 객체를 붙잡아 객체와 값이 메모리에 남는다. WeakMap은 키를 붙잡지 않아 객체와 값이 함께 정리된다." /></div>

객체에 딸린 정보를 저장하되, 객체가 사라지면 함께 없어져야 할 때 쓴다. 계산 결과를 캐시하는 예를 보자.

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

`order`를 더 쓰지 않으면 캐시도 정리 대상이 된다. 직접 지울 필요가 없다.

대신 제약이 있다.

- 문자열이나 숫자는 키로 쓸 수 없다. 객체와, `Symbol()`로 만든 심볼만 된다.
- `size`가 없고 순회할 수 없다. 언제 정리될지 알 수 없기 때문이다.
- 내용이 바뀐 것은 알지 못한다. 위 코드에서 `prices`를 수정해도 예전 합계가 나온다.

`WeakSet`은 값 없이 객체만 담는다. "이미 처리한 객체인지" 표시할 때 쓴다.

### 6. ArrayBuffer와 타입 배열

`ArrayBuffer`는 바이트가 들어 있는 메모리 덩어리다. 직접 읽고 쓸 수는 없고, 어떻게 해석할지 정하는 **뷰**를 통해 접근한다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="280" loading="lazy" decoding="async" src="/images/javascript-typescript-unique-types/buffer.ko.svg" alt="DataView로 258을 쓰면 ArrayBuffer의 앞 두 바이트가 1과 2로 바뀌고, Uint8Array로 읽으면 1, 2, 0, 0이 나온다." /></div>

```javascript
const buffer = new ArrayBuffer(4);
const bytes = new Uint8Array(buffer);
const view = new DataView(buffer);

view.setUint16(0, 258); // 2바이트에 258을 쓴다

console.log(bytes.join(' ')); // 1 2 0 0
```

258은 `1 × 256 + 2`이므로 두 바이트에 1과 2로 저장된다. `DataView`로 쓴 값이 `Uint8Array`에서도 보이는 것은 둘이 같은 메모리를 보고 있어서다.

타입 배열은 정해진 범위를 넘는 값을 오류 없이 잘라 낸다.

```javascript
const pixel = new Uint8Array(1);
pixel[0] = 300; // 0~255만 담을 수 있다

console.log(pixel[0]); // 44
```

파일, 이미지, 네트워크 데이터를 다룰 때 쓴다. Node.js의 `Buffer`도 `Uint8Array`를 확장한 것이다.

## TypeScript: 컴파일하면 사라지는 타입

여기부터는 실행 결과가 아니라 **코드를 검사하는 방법**에 관한 이야기다.

### 7. 리터럴과 유니온

TypeScript에서는 값 하나를 타입으로 쓸 수 있다. 이런 리터럴 타입을 `|`로 묶으면 정해진 값만 받을 수 있다.

```typescript
type OrderStatus = 'pending' | 'paid' | 'canceled';

const status: OrderStatus = 'paid';

// @ts-expect-error 목록에 없는 값이다
const wrong: OrderStatus = 'payed';
```

객체끼리 묶을 때 공통 속성을 두면 더 유용하다. 그 속성을 확인하는 순간 TypeScript가 나머지 모양을 알아낸다. 이를 구별된 유니온이라고 한다.

```typescript
type PaymentResult =
  | { type: 'success'; paymentId: string }
  | { type: 'failure'; reason: string };

function describe(result: PaymentResult): string {
  if (result.type === 'success') {
    return `결제 번호 ${result.paymentId}`;
  }
  return `실패: ${result.reason}`; // 여기서는 failure만 남는다
}

console.log(describe({ type: 'failure', reason: '한도 초과' })); // 실패: 한도 초과
```

성공했는데 `reason`이 있거나, 실패했는데 `paymentId`를 읽는 코드를 컴파일할 때 막아 준다.

### 8. 튜플

튜플은 길이와 각 자리의 타입이 정해진 배열이다.

```typescript
type Point = [x: number, y: number];

const point: Point = [10, 20];
const [x, y] = point;

// @ts-expect-error 값이 하나 부족하다
const broken: Point = [10];

console.log(x + y); // 30
```

React의 `useState`가 값과 함수를 묶어 돌려줄 때도 튜플을 쓴다.

Python의 튜플은 만든 뒤 바꿀 수 없지만, TypeScript의 튜플은 실행하면 평범한 배열이다. 심지어 `push()`도 막지 않는다.

```typescript
point.push(30); // 오류가 나지 않는다
console.log(point.length); // 3

const fixed: readonly [number, number] = [10, 20];
// @ts-expect-error readonly 튜플에는 push가 없다
const tryPush = () => fixed.push(30);
```

바뀌면 안 되는 튜플에는 `readonly`를 붙이는 것이 좋다. 이것도 컴파일할 때만 검사한다.

### 9. unknown과 never

둘은 타입 체계의 양 끝에 있다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="328" loading="lazy" decoding="async" src="/images/javascript-typescript-unique-types/type-range.ko.svg" alt="string, number, boolean, object는 모두 unknown에 대입할 수 있다. never는 모든 타입에 대입할 수 있지만 never에 대입할 수 있는 값은 없다." /></div>

`unknown`에는 무엇이든 넣을 수 있지만, 타입을 확인하기 전에는 쓸 수 없다. 외부에서 받은 값을 `any` 대신 안전하게 다룰 때 쓴다.

```typescript
function getLength(value: unknown): number {
  // 여기서 value.length를 읽으면 오류가 난다
  if (typeof value === 'string') return value.length;
  return 0;
}

console.log(getLength('hello')); // 5
console.log(getLength(123)); // 0
```

`never`는 어떤 값도 넣을 수 없는 타입이다. 쓸모없어 보이지만, 빠뜨린 경우를 찾는 데 유용하다.

```typescript
function toLabel(status: OrderStatus): string {
  switch (status) {
    case 'pending':
      return '결제 대기';
    case 'paid':
      return '결제 완료';
    case 'canceled':
      return '취소';
    default: {
      const unreachable: never = status;
      throw new Error(`알 수 없는 상태: ${unreachable}`);
    }
  }
}

console.log(toLabel('paid')); // 결제 완료
```

모든 경우를 처리했다면 `default`에 올 값이 없으므로 `status`는 `never`가 된다. 나중에 `OrderStatus`에 `'refunded'`를 추가하면 이 줄에서 컴파일 오류가 나서, 고쳐야 할 곳을 바로 알 수 있다.

`any`, `void`와의 차이는 [any, unknown, void, never 글](/posts/tistory-69/)에서 다뤘다.

## 이름이 아니라 모양으로 비교한다

Java는 클래스 이름이 다르면 다른 타입이지만, TypeScript는 **모양이 같으면 같은 타입**으로 본다. 이를 구조적 타이핑이라고 한다.

```typescript
type UserId = { value: number };
type OrderId = { value: number };

const userId: UserId = { value: 1 };
const orderId: OrderId = userId; // 오류가 나지 않는다
```

편리하지만 사용자 ID를 주문 ID 자리에 넣는 실수도 통과한다. 구별해야 한다면 `type: 'user'`처럼 서로 다른 리터럴 속성을 하나씩 둔다.

## 타입이 값을 검사해 주지는 않는다

TypeScript의 타입은 실행할 때 남아 있지 않다. 그래서 API 응답에 타입을 붙여도 실제 값이 그 모양인지는 확인하지 않는다.

```typescript
type Product = { price: number };

const product = JSON.parse('{"price":"1000"}') as Product;

console.log(typeof product.price); // string
```

타입은 `number`라고 되어 있지만 실제로는 문자열이다. 외부에서 들어오는 값은 `typeof`로 확인하거나 Zod 같은 검증 라이브러리를 써야 한다.

## 정리

| 상황 | 선택 |
| --- | --- |
| 넣은 순서나 키의 타입을 지켜야 한다 | `Map` |
| 객체가 사라질 때 딸린 정보도 없애고 싶다 | `WeakMap` |
| 바이트 단위로 다룬다 | `ArrayBuffer`와 뷰 |
| 정해진 값만 받고 싶다 | 리터럴 유니온 |
| 상태마다 데이터 모양이 다르다 | 구별된 유니온 |
| 외부에서 받은 값이다 | `unknown`과 실행 중 검증 |
| 빠뜨린 경우를 찾고 싶다 | `never` |

JavaScript의 타입을 쓸 때는 **실제로 어떻게 동작하는지**를, TypeScript의 타입을 쓸 때는 **무엇을 막아 주고 무엇은 막지 못하는지**를 기억하면 된다.

`infer`나 `Awaited<ReturnType<...>>`처럼 더 복잡한 타입은 [TypeScript의 복잡한 타입 읽는 법](/posts/typescript-complex-types/)에서 이어서 다룬다.

## 참고 자료

- [MDN: Symbol](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol)
- [MDN: WeakMap](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap)
- [MDN: ArrayBuffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer)
- [TypeScript: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [TypeScript: Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html)
