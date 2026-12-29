---
title: "[JavaScript] Symbol(심볼)"
description: "JavaScript는 6개의 원시 타입(Number, String, null, undefined, Boolean, Symbol)과 1개의 객체 타입(Object)를 가지고 있으며, 심볼(Symbol) 타입도 6개의 원시 타입 중 하나로 ES6에서 추가 되었다."
pubDate: "2022-08-09T11:15:00+09:00"
category: "F.E/JavaScript"
tistoryId: 71
---

<p>JavaScript는 6개의 원시 타입(Number, String, null, undefined, Boolean, Symbol)과 1개의 객체 타입(Object)를 가지고 있으며, 심볼(Symbol) 타입도 6개의 원시 타입 중 하나로 ES6에서 추가 되었다.</p>

<h4>Symbol이란?</h4>

<p>객체의 속성 키(Property Key)를 고유하게 설정하여, 속성 키의 충돌을 방지하기 위해서 사용된다.</p>

<h4>Symbol의 생성</h4>

<p>Symbol은 함수 Symbol()를 통해 생성한다.</p>

```javascript
const symbol1 = Symbol()
const symbol2 = Symbol("Hello") 

console.log(symbol1) //Symbol()
console.log(symbol2) //Symbol(Hello)
```

<p>Symbol은 유일성이 보장되는 자료형이라 같은 문자열을 넣어도 다른 값이 나온다.</p>

```javascript
const a = Symbol()
const b = Symbol() 
a == b ? console.log("true") : console.log("false") //false

const c = Symbol("Hello")
const d = Symbol("Hello")
c == d ? console.log("true") : console.log("false") //false
```

<h4>Symbol의 사용</h4>

<p>객체의 키는 고유성을 가지고 있어야 하기에, 유일성을 보장되는 Symbol를 키 값으로 사용 할 수 있다.</p>

```javascript
const obj = {}
 
const a = Symbol()
const b = Symbol()

obj.a = "Hello"
obj.b = "GoodBye"
 
console.log(obj) // {Symbol(): 'Hello', Symbol(): 'GoodBye'}
console.log(obj.a) // Hello
console.log(obj.b) // GoodBye
```
