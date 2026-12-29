---
title: "JavaScript Variables"
description: "It is easy to think that it is a box that can contain data."
pubDate: "2022-04-17T20:59:22+09:00"
category: "F.E/JavaScript"
tistoryId: 5
---

<h3>the change?</h3>

<p>It is easy to think that it is a box that can contain data.</p>

<p>JavaScript uses var to declare variables, and differently from other languages it makes type-argumentation in JavaScript.</p>

```javascript
//var 변수명 = 데이터값
var a = 3

//변수 선언
var b

//변수에 값 할당
b = 3

//선언 및 할당
var b = 3

//재선언
var c = 3
var c = 4
```

<h3>ES6 Variable Statement</h3>

<p>JavaScript ES6 has a new variable declaration method as the problem of the existing var.</p>

<p>Let us use const and let to declare changes.</p>

<p>const and let are impossible to re-declarate the variables that were possible in var, const is impossible to re-declarate the variable value as an equivalent, and let is possible to re-declarate.</p>

```javascript
//const
const a = 3
const a = 4 //Error -> 재선언 불가
a = 5 //Error -> 재할당 불가

//let
let b = 3
let b = 4 //Error -> 재선언 불가
b = 5 //가능 -> 재할당 가능
```

<h3>The data</h3>

<h4>1) Basic data</h4>

<p>The default data types include Number, String, Null, Undefined, Boolean, Symbol and Bigint.</p>

```typescript
//Number -> 정수, 실수...
const num1 = 3
const num2 = 3.14

//String -> 문자열
const Str1 = "Hello"
const Str2 = 'hello'

//Boolean -> 참, 거짓
const bool1 = true //true == 1
const bool2 = false //false == 0

//Null
const nul = null //null(변수에 값이 빈 값임)

//Undefined -> 값이 없음
```

<h4>(2) Data subject (for subsequent treatment)</h4>

<p>In the data system there is a set, an object.</p>
