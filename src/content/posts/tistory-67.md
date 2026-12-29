---
title: "[TypeScript] TypeScript 시작하기 - 자료형"
description: "타입 스크립트는 변수 뒤에 타입을 지정 할 수 있다."
pubDate: "2022-08-02T23:18:22+09:00"
category: "F.E/TypeScript"
tistoryId: 67
---

<h3>1. 타입 스크립트</h3>

<p>타입 스크립트는 변수 뒤에 타입을 지정 할 수 있다.</p>

<p>변수 타입에 맞지 않는 값을 넣으면 에러 발생</p>

```typescript
const a : string = "Hello World"
const b : string = 123 // ERROR!
```

<h4>타입 스크립트의 타입 시스템</h4>

<ul>
<li>number : 숫자 자료형</li>
<li>string : 문자열 자료형</li>
<li>boolean : 참, 거짓 자료형</li>
<li>배열, 객체, 함수 ...</li>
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

<p>타입 스크립트는 자바와 같이 Optional을 사용할 수 있다.</p>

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

<p>Optional로 처리한 데이터는 사용할 때 Optional 처리를 해줘야한다.</p>

```typescript
const person : {name : string, age ?: number} = {
  name : "김인후"
}

console.log(person.age) // Error -> person.age가 undefiend 일 수도 있다.
console.log(person.age && person.age) // Success -> &&를 이용한 person.age가 있을 경우 실행
```

<h4>Type Alias</h4>

<p>Type Alias를 이용하면 같은 타입을 지정할 때의 코드를 줄일 수 있다.</p>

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

<h4>Function의 타입 지정</h4>

<p>TypeScript에서는 함수의 반환형과 매개 변수의 타입을 지정할 수 있다.</p>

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
