---
title: "[JavaScript] 반복문"
description: "for문은 몇 번의 횟수에 따라 반복을 시키고 싶을 때 사용한다."
pubDate: "2022-04-17T21:18:16+09:00"
category: "F.E/JavaScript"
tistoryId: 8
---

<h3>For문</h3>

<p>for문은 몇 번의 횟수에 따라 반복을 시키고 싶을 때 사용한다.</p>

```javascript
//기존
console.log('Hello JavaScript')
console.log('Hello JavaScript')
console.log('Hello JavaScript')
console.log('Hello JavaScript')
console.log('Hello JavaScript')

//for문
for(i=0; i<5; i++){
  console.log('Hello JavaScript') //a
}

//for문 실행 순서
//1. 변수 값 선언 -> i=0;
//2. 조건 비교 -> i<5;
//3. 조건이 true일 경우 a 실행, 아니면 탈출
//4. a를 실행 시키고, 후위식 실행 -> i++
//위의 과정 반복
```

<h3>While문</h3>

<p>While문은 조건에 따라서 반복 하고 싶을 때 사용한다.</p>

```javascript
//기존
console.log('Hello JavaScript')
console.log('Hello JavaScript')
console.log('Hello JavaScript')

//while
const a = 0
while(a == 3){
  console.log('Hello JavaScript')
  a++
}
```
