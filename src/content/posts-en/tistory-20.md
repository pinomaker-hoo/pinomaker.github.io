---
title: "JavaScript Arrays and Objects"
description: "JavaScript data types include Number, String, Null, Boolean, Undefinded ... and there are array and object."
pubDate: "2022-05-02T04:19:33+09:00"
category: "F.E/JavaScript"
tistoryId: 20
---

<p>JavaScript data types include Number, String, Null, Boolean, Undefinded ... and there are array and object.</p>

<h3>The Array</h3>

<p>The layout is a data type that can save multiple values at once, and the form is the same as below.</p>

```javascript
//배열 생성
let ary1 = [1,2,3]

//빈 배열 생성
let ary2 = []
```

<p>The order is the material's order is an important data type, and when extracting the value belonging to the order is as below.</p>

```javascript
let ary1 = [1,2,3]
ary[0] //1
ary[1] //2
ary[2] //3
```

<p>You can put a value in the layout or modify it in the same way as below.</p>

```javascript
//ary1
let ary1 = [1,2,3]
ary1[0] = 6

console.log(ary1) //[6,2,3]

//ary2
let ary2 = []
ary2[0] = "Lee"
ary2[1] = "Kim"
ary2[2] = "Park"

console.log(ary2) //["Lee", "Kim", "Park"]
```

<h3>The object</h3>

<p>Unlike the order is important arrangement, the object consists of keys and values, and the shape is the same as below.</p>

```javascript
//object 생성
const obj1 = {
  name : "PINO",
  age : 22
}

//빈 객체 생성
const obj2 = {

}
```

<p>The object uses the keys to extract the price.</p>

```javascript
//object 생성
const obj1 = {
  name : "PINO",
  age : 22
}

console.log(obj1.name) // PINO
console.log(obj1.age) //22
```

<p>You can add or modify the price in the same way as below.</p>

```javascript
//obj1
const obj1 = {
  name : "PINO",
  age : 22
}
obj1.name = "minu"
obj1.age = 15

console.log(obj1)
/*
  obj1 = {
    name : "minu",
    age = 15
  }
*/

//obj2
const obj2 = {

}

obj2.color = "blue"
obj2.size = "big"

console.log(obj2)
/*
  obj2 = {
    color : "blue",
    size = "big"
  }
*/
```

<h3>Use and arrangement.</h3>

```javascript
//ary
const ary = [1,"hello", [1,2,3], {name : "pino", age : 22}]
console.log(ary1[2][0]) //1
console.log(ary1[3].name) //pino

//obj
const obj = {
  name : "pino",
  age : 22,
  skill : ["JS", "JAVA", "HTML", "CSS"],
  //객체 안의 함수는 메소드(method)라고 칭함
  add : (a, b) => {return a + b}
}

console.log(obj.skill[0]) // JS
console.log(obj.add(3,2)) // 5
```
