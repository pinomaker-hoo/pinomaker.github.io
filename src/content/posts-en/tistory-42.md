---
title: "Asynchronous JavaScript: Callback Functions"
description: "One task does not have to be completed, but means how to perform the next task."
pubDate: "2022-05-18T17:00:27+09:00"
category: "F.E/JavaScript"
tistoryId: 42
---

<h2>JavaScript is a non-movical language.</h2>

<h4>The Asynchronous </h4>

<p>One task does not have to be completed, but means how to perform the next task.</p>

<h4>is synchronous?</h4>

<p>After one task is completed, it means how to perform the next task.</p>

<p>For example, let’s go to a cafe and buy coffee.</p>

<h4>Motivational processing.</h4>

<p>Go to the cafe and order coffee. </p>

<p>When I arrived at the cafe, I ordered ice American to the shopper, and the shopper came with another guest while making coffee after the order was received, but until he made a coffee and passed to me, he did not receive any other guest's order and did not make the coffee he wanted.</p>

<p>In such a motivated processing, it is characterized by not running another task until one task is completed.</p>

<h4>Uninterrupted processing.</h4>

<p>Go to the cafe and order coffee.</p>

<p>When I arrived at the cafe, I ordered a ice American to the shopper, I received a vibration bell and the other shopper started making coffee.</p>

<p>And the buyer ordered the other guest's guests, and the other guest's menu began to make, and I got a finished coffee.</p>

<p>Such non-motionary processing is characterized by the simultaneous progress of one task, without a response status (not giving me coffee) and receiving other requests.</p>

<p>The advantage is that non-movical processing goes a bit faster, but it may be a problem not to wait.</p>

<p>If the non-motionary processing, I ordered it first, but the person who came behind can come out first and there may be a mistake.</p>

<h4>Motivation of JavaScript.</h4>

```javascript
console.log("1st")
console.log("2nd")
console.log("3rd")

/*
* 결과
* 1st
* 2nd
* 3rd
*/
```

<p>If you see the code above, you can check that one is running in order.</p>

<p>Uninterrupted processing of JavsScript</p>

```javascript
console.log("1st")

//setTimeout 메서드를 이용한 1번째 매개 변수(함수)를 2번째 매개 변수(지연 시간) 후에 실행 시킨다.
setTimeout( () => {
  console.log("2nd")
}, 0)

console.log("3rd")

/*
* 결과
* 1st
* 3rd
* 2nd
*/
```

<p>The reason for the results above is that, as described above, you have received orders and not had to respond to other requests before getting 2nd out, you have first issued 3rd.</p>

<p>I will try to write this problem.</p>

```javascript
//학생의 이름과 나이를 받아 출력하는 예제

// 학생의 이름과 나이를 받아 객체로 반환 하는 함수
function getStudent (name, age) {
  let student
  //받은 name, age를 student 객체에 저장을 0.1초 후에 실행
  setTimeout( () => {
    console.log("Wait 0.1 sec")
    student = {
    name : name,
    age : age
    }
  }, 100)
  
  // student 객체 반환
  return student
}

const student = getStudent("김인후", 22) //A
console.log(`학생의 이름은 ${student.name}이고, 나이는 ${student.age}살이다.` //B

/*
* 결과
* 학생의 이름은 undefined이고, 나이는 undefined이다.
* Wait 0.1 sec
*/
```

<p>The reason for not finding and output the student’s name and age values as above is because it has been carried out by an uninterrupted processing, before receiving a request from A (getStudent) and receiving a response, another request, a request B (console.log()) has been executed.</p>

<h4>Use of CallBack Function</h4>

<p>If you have a problem like above, you can use CallBack Function to solve the problem as below.</p>

```javascript
//학생의 이름과 나이를 받아 출력하는 예제

// 학생의 이름과 나이, 함수를 받아 실행식을 실행 시키는 함수
function getStudent (name, age, func) {

  //받은 name, age를 student 객체에 저장을 0.1초 후에 실행
  setTimeout( () => {
    console.log("Wait 0.1 sec")
    student = {
    name : name,
    age : age
    }
    func(student)
  }, 100)
  
}

getStudent("김인후", 22, (student) => {
  console.log(`학생의 이름은 ${student.name}이고, 나이는 ${student.age}살 이다.`)
})



/*
* 결과
* 학생의 이름은 김인후이고, 나이는 22살이다..
* Wait 0.1 sec
*/
```

<p>The JavaScript project is growing and becoming more complex, and CallBack Function makes it difficult to solve. <span>Promise</span>I am <span>async/await</span>Use the method to use it.</p>
