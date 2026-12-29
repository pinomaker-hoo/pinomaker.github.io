---
title: "[TypeScript] ReadOnly : 수정 불가능한 데이터"
description: "readonly는 타입 스크립트에서 사용하는 것으로, 선언을 하면 데이터의 수정이 불가능하다."
pubDate: "2022-08-02T23:27:35+09:00"
category: "F.E/TypeScript"
tistoryId: 68
---

<h3>readonly</h3>

<p>readonly는 타입 스크립트에서 사용하는 것으로, 선언을 하면 데이터의 수정이 불가능하다.</p>

<p>객체에서의 readonly</p>

```typescript
const person : { readonly name : string, age : number} = {
  name : "피노",
  age : 22
}

person.age = 23
person.name = "피노2" // Error -> readonly이기에, 수정 불가능
```

<p>배열에서의 readonly</p>

```typescript
const numbers : readonly number[] = [1,2,3,4]
numbers.push(5) // Error -> 배열은 readonly로 수정 불가능
```
