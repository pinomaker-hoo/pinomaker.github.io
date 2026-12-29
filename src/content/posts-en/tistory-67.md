---
title: "Getting Started with TypeScript: Data Types"
description: "Type scripts can specify the type behind the variable."
pubDate: "2022-08-02T23:18:22+09:00"
category: "F.E/TypeScript"
tistoryId: 67
---

<h3>1. Type of script.</h3>

<p>Type scripts can specify the type behind the variable.</p>

<p>If the value is not in accordance with the variable type, error occurs.</p>

```typescript
const a : string = "Hello World"
const b : string = 123 // ERROR!
```

<h4>Type of script system.</h4>

<ul>
<li>Number: Number of data</li>
<li>String: Text string data</li>
<li>Boolean: Yes, false data</li>
<li>Arrangements, objects, functions ...</li>
</ul>

```typescript
const a : string = "Hello world"
const b : number = 123
const c : boolean = true
const d : string[] = ["a", "b"]
const e : {name : string, age : number} = {
    name : "피노키오",
    age : 22
  }
```

<h4>Optional</h4>

<p>Type script can be used as optional as Java.</p>

```typescript
const person : {name : string, age : number} = {
  name  : "김인후"
}
// ERROR : age가 없음

const person2 : {name : string, age ?: number} = {
  name : "김인후"
}
// Success -> ?로 age가 number || undefined 처리
```

<p>Handle the Optional value when you read it.</p>

```typescript
const person : {name : string, age ?: number} = {
  name : "김인후"
}

console.log(person.age) // Error -> person.age가 undefiend 일 수도 있다.
console.log(person.age && person.age) // Success -> &&를 이용한 person.age가 있을 경우 실행
```

<h4>Type Alias</h4>

<p>With Type Alias, you can reduce the code when specify the same type.</p>

```typescript
type Student = {
  name : string,
  age : number
}

const pino : Student = {
  name : "피노키오",
  age : 22
}

const pino2 : Student = {
  name : "피노키오2",
  age : 22
}
```

<h4>Type of function.</h4>

<p>In TypeScript, you can specify the return type of function and the type of parameters.</p>

```typescript
type Student = {
  name : string,
  age : number
}

const createUser = (name : string, age : number) : Student => {
  return {
    name, age
  }
}

const pino = createUser("피노키오", 22)
```
