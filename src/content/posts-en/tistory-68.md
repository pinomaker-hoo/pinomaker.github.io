---
title: "Immutable Data with TypeScript Readonly"
description: "readonly is used in type script, and it is impossible to modify the data when declared."
pubDate: "2022-08-02T23:27:35+09:00"
category: "F.E/TypeScript"
tistoryId: 68
---

<h3>readonly</h3>

<p>readonly is used in type script, and it is impossible to modify the data when declared.</p>

<p>The readonly</p>

```typescript
const person : { readonly name : string, age : number} = {
  name : "피노",
  age : 22
}

person.age = 23
person.name = "피노2" // Error -> readonly이기에, 수정 불가능
```

<p>The readonly.</p>

```typescript
const numbers : readonly number[] = [1,2,3,4]
numbers.push(5) // Error -> 배열은 readonly로 수정 불가능
```
