---
title: "[JavaScript] 변수"
description: "데이터를 담을 수 있는 하나의 상자라고 생각하면 편하다."
pubDate: "2022-04-17T20:59:22+09:00"
category: "F.E/JavaScript"
tistoryId: 5
---

<h3>변수란?</h3>

<p>데이터를 담을 수 있는 하나의 상자라고 생각하면 편하다.</p>

<p>JavaScript에서는 var를 사용하여 변수 선언을 하며, 타 언어와는 다르게 JavaScript에서 타입 추론을 해준다.</p>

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

<h3>ES6 변수 선언</h3>

<p>JavaScript ES6에서 기존의 var의 문제점으로 새로운 변수 선언 방식이 생겼다.</p>

<p>앞으로는 const와 let을 이용하여 변수 선언을 해보자.</p>

<p>const와 let은 var에서 가능했던 변수 재선언이 불가능하며, const는 상수로 변수 값 재할당이 불가능하며, let은 재할당이 가능하다.</p>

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

<h3>자료형</h3>

<h4>(1) 기본 자료형</h4>

<p>기본형 자료형에는 Number(숫자), String(문자열), Null(빈 값), Undefined, Boolean, Symbol, Bigint 7가지가 있다.</p>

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

<h4>(2) 객체 자료형 (추후 다룰 예정)</h4>

<p>객체 자료형에는 배열, 객체가 있다.</p>
