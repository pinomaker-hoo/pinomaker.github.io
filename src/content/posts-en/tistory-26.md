---
title: "ES6 Syntax, Part 1"
description: "ECMAScript 2015 or ECMAScript 6 is the standard version of ECMAScript."
pubDate: "2022-05-05T09:56:45+09:00"
category: "F.E/JavaScript"
tistoryId: 26
---

<h4>The ES6?</h4>

<p>ECMAScript 2015 or ECMAScript 6 is the standard version of ECMAScript.</p>

<p>The syntax is as follows.</p>

<ul>
<li>The Const &amp; Let</li>
<li>Arrow Function, Arrow Function</li>
<li>Template Literals, Template Literals</li>
<li>The default parameters.</li>
<li>Array and object destructing</li>
<li>Import and Export, Import and Export</li>
<li>The Promise, Promise</li>
<li>Class and class.</li>
<li>Rest Parameters and Spread Operators</li>
</ul>

<h4>The Const &amp; Let</h4>

<p><span>const</span>and <span>let</span>The new word for the variable declaration is ES6.</p>

```javascript
//기존 변수 선언 var
var a = 3

//const
const b = 4

//let
let c = 5
```

<p>Const is impossible to re-declarate the variable or re-representation.</p>

```javascript
//const 선언
const a = 3

const a = 5 //ERROR 재선언

a = 4 //ERROR 재할당
```

<p>Let's re-announcement of the variable is impossible, but re-admission is possible.</p>

```javascript
//let 선언
let a = 4

a = 5 //true

let a = 5 //ERROR 재선언
```

<h4>Arrow Function, Arrow Function</h4>

<p>ES5 function declaration method</p>

```javascript
//ES5
function hello() {
	return "Hello JS"
}

var hello = function () {
	return "Hello JS"
}
```

<p>ES6 function declaration method</p>

```javascript
//ES6
const Hello = () => {
	return "Hello JS"
}

//return 생략 가능
const Hello = () => "Hello JS"
```

<h4>Template Literals, Template Literals</h4>

<p>The use of the backpack.</p>

<p>Use of ES5</p>

```javascript
//ES5
function Hello (name){
	console.log("안녕 나의 이름은 " + name + "야!")
}

Hello("피노") //안녕 나의 이름은 피노야!
```

<p>Use of ES6</p>

```javascript
//ES6
const Hello = (name) => {
	console.log(`안녕 나의 이름은 ${name}야!`)
}

Hello("피노") //안녕 나의 이름은 피노야!
```

<h4>The default parameters.</h4>

<p>You can set a basic value on the parameters.</p>

```javascript
//ES5
function hello (name, age) {
	console.log("안녕 나의 이름은 " + name + "이고, 나이는 " + age + "살이야" )
}

Hello("피노") //안녕 나의 이름은 피노이고, 나이는 undefined살이야

//ES6
const hello = (name, age = 22) {
	console.log(`안녕 나의 이름은 ${name}이고, 나이는 ${age}살이야`
}

Hello("피노") //안녕 나의 이름은 피노이고, 나이는 22살이야
```

<h4>Array and object destructing</h4>

<p>Through unregulatory arrangement, the value of the object is easily assigned to the arrangement.</p>

<p>The use of ES5.</p>

```javascript
//ES5
const student = {
	name : "피노",
    age : "22",
}

let name = student.name
let age = student.age

const numArr = [1,2,3]

let num1 = numArr[0]
let num2 = numArr[1]
let num3 = numArr[2]
```

<p>Use of ES6</p>

```javascript
//ES6

//obj
const student = {
	name : "피노",
    age : "22",
}

let {name, age} = student

console.log(name) // 피노
console.log(age) // 22

//변수 이름 변경 방법
let {name : myName, age} = student

console.log(myName) //피노

//arr
const numArr = [1,2,3]

let [value1, value2, value3] = numArr

console.log(value1) //1
console.log(value2) //2
console.log(value3) //3
```

<h4>Import, Impot and Export</h4>

<p>There are two files. Controller.js and index.js</p>

```javascript
//controller.js
exports.getName = (name) => `나의 이름은 ${name}야`

exports.getAge = (name) => `너의 나이는 ${age}살이야`

/*
* 만약 export default function Hello () {
*	return "안녕하세요!"
*}
* 설정 시 해당 파일을 외부에서 읽으면 해당 함수 호출
*/
```

```javascript
//index.js

//1번
import index from "./controller"

console.log(index) //안녕하세요.


//2번
import {getName, getAge} from "./controller"

console.log(index.getName(피노)) //나의 이름은 피노야
console.log(index.getAge(22)) //나의 나이는 22살이야
```
