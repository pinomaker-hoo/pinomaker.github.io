---
title: "[TypeScript] any, unknown, void, never"
description: "any는 TypeScript의 보호장치에서 벗어나고 싶다면 사용하는 자료형이다. 아무 타입이나 될 수 있다."
pubDate: "2022-08-02T23:46:45+09:00"
category: "F.E/TypeScript"
tistoryId: 69
---

<h3>any</h3>

<p>any는 TypeScript의 보호장치에서 벗어나고 싶다면 사용하는 자료형이다. 아무 타입이나 될 수 있다.</p>

```typescript
const a : any[] = [1,2,3,4,5]
const b : any = true

console.log(a+b) // Success "1,2,3,4,5true"
```

<h3>unknown</h3>

<p>unknown은 API에서 응답을 받을 때 등 자료가 어떤 타입이 올 지 모를 때 사용하며, 타입을 먼저 확인해야 사용할 수 있다.</p>

```typescript
let a : unknown

const b = a + 1 // Error -> b의 타입이 unknown이라 타입을 확인 할 수 없어 에러 발생

if(typeof a === "number"){
  const c = a + 1 // if문에서 타입이 number임을 확인하여 성공
}

if(typeof a === "string"){
  const c = a.toUpperCase() / if문에서 타입이 string임을 확인하여 성공
}
```

<h3>void</h3>

<p>void는 아무 것도 return하지 않는 함수를 대상으로 사용된다.</p>

```typescript
const hello = () => {
  console.log("Hello world")
}

const hello = () : void => {
  console.log("Hello world")
}

//void를 적든 안 적든 상관 없음, 타입 추론
```

<h3>never</h3>

<p>never는 함수가 절대 return을 하지 않을 때, 예외가 발생할 때 사용된다.</p>
