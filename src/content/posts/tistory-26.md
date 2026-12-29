---
title: "[JavaScript] ES6 문법(1)"
description: "ECMAScript 2015 혹은 ECMAScript 6는 ECMAScript의 표준 버전이다."
pubDate: "2022-05-05T09:56:45+09:00"
category: "F.E/JavaScript"
tistoryId: 26
---

<h4>ES6란?</h4>

<p>ECMAScript 2015 혹은 ECMAScript 6는 ECMAScript의 표준 버전이다.</p>

<p>문법의 해당 사항으로는 아래와 같다.</p>

<ul>
<li>변수 선언, const &amp; let</li>
<li>화살표 함수, Arrow Function</li>
<li>템플릿 리터럴, Template Literals</li>
<li>기본 매개 변수, Default parameters</li>
<li>배열, 객체의 비구조화, Array &amp; object destructing</li>
<li>가져오기 및 내보내기, import &amp; export</li>
<li>프로미스, promise</li>
<li>클래스, Class</li>
<li>나머지 매개 변수 및 확산 연산자, Rest parameter &amp; Spread operator</li>
</ul>

<h4>변수 선언, const &amp; let</h4>

<p><span>const</span>와 <span>let</span>은 변수 선언을 위한 새로은 ES6의 키워드다.</p>

```javascript
//기존 변수 선언 var
var a = 3

//const
const b = 4

//let
let c = 5
```

<p>const는 변수를 재선언 혹은 재할당이 불가능하다.</p>

```javascript
//const 선언
const a = 3

const a = 5 //ERROR 재선언

a = 4 //ERROR 재할당
```

<p>let은 변수의 재선언은 불가능하지만, 재할당은 가능하다.</p>

```javascript
//let 선언
let a = 4

a = 5 //true

let a = 5 //ERROR 재선언
```

<h4>화살표 함수, Arrow Function</h4>

<p>ES5 함수 선언 방법</p>

```javascript
//ES5
function hello() {
	return "Hello JS"
}

var hello = function () {
	return "Hello JS"
}
```

<p>ES6 함수 선언 방법</p>

```javascript
//ES6
const Hello = () => {
	return "Hello JS"
}

//return 생략 가능
const Hello = () => "Hello JS"
```

<h4>템플릿 리터럴, Template Literals</h4>

<p>백틱(`)을 사용한 문자열 사용법이다.</p>

<p>ES5를 이용한 문자열 출력</p>

```javascript
//ES5
function Hello (name){
	console.log("안녕 나의 이름은 " + name + "야!")
}

Hello("피노") //안녕 나의 이름은 피노야!
```

<p>ES6를 이용한 문자열 출력</p>

```javascript
//ES6
const Hello = (name) => {
	console.log(`안녕 나의 이름은 ${name}야!`)
}

Hello("피노") //안녕 나의 이름은 피노야!
```

<h4>기본 매개 변수, Default parameters</h4>

<p>매개 변수에 기본 값을 지정할 수 있다.</p>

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

<h4>배열 및 객체 비구조화, Array and object destructing</h4>

<p>비구조화를 통하여 배열, 객체의 값을 쉽게 배열에 할당 가능하다.</p>

<p>ES5를 이용한 할당</p>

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

<p>ES6를 이용한 할당</p>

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

<h4>가져오기 내보내기, impot &amp; export</h4>

<p>두 개의 파일이 있다. -&gt; controller.js와 index.js</p>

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
