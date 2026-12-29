---
title: "JavaScript Hoisting"
description: "Hoisting means that only the declaration of the variable is pulled up to the top of that scope. let's see the example below and understand it."
pubDate: "2022-09-01T14:31:03+09:00"
category: "F.E/JavaScript"
tistoryId: 109
tags: ["JavaScript", "js", "hoisting"]
---

<h3><b>Hoisting</b></h3>

<p>Hoisting means bringing the declaration of the variable to the top of that scope. Let’s see the examples below.</p>

<p>If you look at the 1 below, x is where declaration and initialization are made under console.log, but there is an undefiend not Error. I think this is the example of Hoistring. </p>

<p>The code that is written as 1 is declared below as 2 as Hoistring, and the variable declared above is undefined.</p>

```javascript
// 1번
console.log(x) // undefiend
var x = 1

// 2번
var x
console.log(x)
x = 1
```

<p>So if you see what happens if Hoisting isn’t, you can see ReferenceError coming out.</p>

```javascript
console.log(x) // ReferenceError
x = 1
```

<p>So what will happen with the function?</p>

<p>The function is also Hoisting, but something var and can see something different from what undefined does not come out, that function is different from the variable because the function has no initialization and there is only declaration so when it is Hoisting, undefined does not come out.</p>

```javascript
// 1번
console.log(foo()) // foo
function foo(){
    return "foo"
}

// 2번
function foo(){
    return "foo"
}

console.log(foo()) // foo
```

<h3><b>binding</b></h3>

<p>Bining is the definition of which identifier in the code actually teaches what value, and JavaScript makes binding through lexical scope, wherein the lexical scope can access the external variable inside but not the opposite.</p>

<p>For example, if you look at the code 1 below, you can see that ReferenceError has come out by not binding the inside x to the outside, but if you look at the code 2 you can binding the inside x to the outside, you can see that Hello has come out.</p>

```javascript
// 1번
const foo = () => {
  var x = "Hello"
  console.log(x) // Hello
}

console.log(x) // ReferenceError

// 2번
var x = "Hello"
const foo = () => {
  console.log(x) // Hello
}
```

<p>var is not the object of block scoping, but the code as below can also be written, but let, const is recognized as two statements and errors.</p>

```javascript
var x = 1
if(true) var x = 2
console.log(x) // 2

// let, const는 block scoping를 받아 위와 같이 할 수 없다.
```
