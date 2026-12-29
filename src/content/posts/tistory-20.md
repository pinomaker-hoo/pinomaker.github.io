---
title: "[JavaScript] 배열과 객체"
description: "JavaScript의 자료형은 Number, String, Null, Boolean, Undefinded ...가 있는 데, 그 중 배열(array)와 객체(object)에 대해서 알아보자."
pubDate: "2022-05-02T04:19:33+09:00"
category: "F.E/JavaScript"
tistoryId: 20
---

<p>JavaScript의 자료형은 Number, String, Null, Boolean, Undefinded ...가 있는 데, 그 중 배열(array)와 객체(object)에 대해서 알아보자.</p>

<h3>배열 Array</h3>

<p>배열은 여러가지의 값을 한 번에 저장할 수 있는 자료형이며, 형태는 아래와 같다.</p>

```javascript
//배열 생성
let ary1 = [1,2,3]

//빈 배열 생성
let ary2 = []
```

<p>배열은 자료의 순서가 중요한 자료형이며, 배열에 속한 값을 꺼낼 때는 아래와 같다.</p>

```javascript
let ary1 = [1,2,3]
ary[0] //1
ary[1] //2
ary[2] //3
```

<p>아래와 같은 방법으로 배열에 값을 넣거나, 수정할 수 있다.</p>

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

<h3>객체 Object</h3>

<p>순서가 중요한 배열과 달리 객체는 키와 값으로 구성되어있으며 형태는 아래와 같다.</p>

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

<p>객체는 키를 이용하여 값을 꺼낸다.</p>

```javascript
//object 생성
const obj1 = {
  name : "PINO",
  age : 22
}

console.log(obj1.name) // PINO
console.log(obj1.age) //22
```

<p>아래와 같은 방법으로 값을 넣거나 수정할 수 있다.</p>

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

<h3>배열과 객체 사용</h3>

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
