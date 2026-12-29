---
title: "Iterating in JavaScript: for, for…of, for…in, and forEach"
description: "Only lists with Symbol.iterator can be used."
pubDate: "2022-08-09T11:02:46+09:00"
category: "F.E/JavaScript"
tistoryId: 70
---

<h4>The list round means that all the values in the list are turning.</h4>

<h4>The existing ES5 used the list round, but with the creation of ES6 there were different ways.</h4>

<h4>List of doors used.</h4>

<p>The most basic way of circulation.</p>

```javascript
//ES5
var list = [1,2,3,4,5]
for (var i = 0; i<list.length; i++){
  console.log(list[i])
}
// 1, 2, 3, 4, 5

var str = "abc"
for (var i = 0; i<str.length; i++){
  console.log(tsr[i])
}
// a, b, c
```

<h4>List of Used For.</h4>

<p>Only lists with Symbol.iterator can be used.</p>

```javascript
//ES6
const list = [1,2,3,4,5]
for(const a of list){
  console.log(a)
}
// 1, 2, 3, 4, 5

const str = "abc"
for(const a of str){
  console.log(a)
}
// a, b, c
```

<h4>The list used for.</h4>

<p>The way to identify the properties of the object.</p>

```javascript
const list = {
    a: 1, 
    b: 2, 
    c: 3
}

for (key in list) {
    console.log(key, list[key]) 
}
// a 가, b 나, c 다
```

<h4>Listing for each.</h4>

<p>Array, Map and Set Objects.</p>

```typescript
const list = [1, 2, 3, 4, 5];

list.forEach((item,index,arr2) => {
    console.log(item,index,arr2[index+1]);
})

// 1, 2, 3, 4, 5

// forEach의 매개 변수
// 1. 배열의 각각의 item
// 2. 배열의 index
// 3. 배열
```
