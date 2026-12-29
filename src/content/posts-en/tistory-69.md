---
title: "TypeScript: any, unknown, void, and never"
description: "Any is a data type that you can use if you want to get rid of TypeScript’s protective device."
pubDate: "2022-08-02T23:46:45+09:00"
category: "F.E/TypeScript"
tistoryId: 69
---

<h3>any</h3>

<p>Any is the data type that you use if you want to get out of TypeScript’s protective device. It can be any kind.</p>

```typescript
const a : any[] = [1,2,3,4,5]
const b : any = true

console.log(a+b) // Success "1,2,3,4,5true"
```

<h3>unknown</h3>

<p>Unknown is used when the API receives a response, such as when the data does not know what type of material will come, and it can be used to check the type first.</p>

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

<p>Void is used to target functions that do not return anything.</p>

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

<p>Never is used when the function never returns, when exceptions occur.</p>
