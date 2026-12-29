---
title: "Evaluation, First-Class Functions, and Higher-Order Functions in JavaScript"
description: "The code means calculating and creating value."
pubDate: "2022-06-09T21:55:30+09:00"
category: "F.E/JavaScript"
tistoryId: 57
---

<h4>to evaluate?</h4>

<p>The code means calculating and creating value.</p>

<h4>of grade?</h4>

<p>It means that you are in the bottom.</p>

<ul>
<li>The price can be dealt with.</li>
<li>The class can be changed.</li>
<li>It is possible to use as a functional person.</li>
<li>It can be used as a result of the function.</li>
</ul>

```javascript
// a와 10은 변수에 담을 수도, 값으로 다룰 수 있어 일급이다.
const a = 10

// abc()와 a, def는 모두 일급이다.
const abc = a => a + 10
const def = abc(a)
```

<h4>The first class.</h4>

<p>You can deal with the price, you can deal with the price.</p>

<p>In JavaScript, the first function is that it can be used as a tool of combination and abstraction.</p>

```javascript
// 함수 a => a + 5는 변수 add에 저장 할 수 있기에, 1급이다.
const add = a => a + 5
console.log(add) // a => a + 5
console.log(add(5)) // 10


const f1 = () => () => 1
console.log(f1()) // () => 1

// 함수는 일급이기에, 값으로 취급되어, 인자로 넣을 수 있다.
const f2 = f1()
console.log(f2) // () => 1
console.log(f2()) // 1
```

<h4>to be carried?</h4>

<p>Treatment of the value.</p>

<p>The high function has a function that receives the function as a parameter, and a function that creates the function to return.</p>

<p><span>The variable that is given by the variable.</span></p>

```javascript
/* 예시 1 */
// f1은 함수 f를 매개변수로 받아서 1의 매개변수를 넣어 실행
const f1 = f => f(1)
// f2는 매개 변수 a를  받아 a + 2를 리턴하는 함수
const f2 = a => a + 2

// f1에 f2를 넣어 실행하여, f2 매개 변수에 1를 담는다.
console.log(f1(f2)) // 3
// f1(f2)는 f => (1) => 1 + 2의 구조다.

/* 예시 2 */
// times는 함수 f와 n을 매개 변수로 받아 f 함수를 매개변수 i를 넣어 n번 실행시킨다.
const times = (f, n) => {
  let i = 1
  while(++i < n) f(i)
}

times(console.log, 3) //0, 1, 2
times(a => console.log(a+10), 4) //10, 11, 12, 13
```

<p><span>Create a function to return (Closer to create a function to return)</span></p>

```javascript
const addMaker = a => b => a + b

// 함수 add는 addMaker의 매개변수인 a(10)을 기억하게 된다.
const add = addMaker(10)
console.log(add) // b => a + b
console.log(add(5) // 15
```

<h4><span>The Closer?</span></h4>

<p><span>The environment created by the function a and the function itself.</span></p>
