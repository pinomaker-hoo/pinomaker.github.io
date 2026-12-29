---
title: "Asynchronous JavaScript: Promises"
description: "Promise offers a way to access the data that can not be obtained right now but in the near future."
pubDate: "2022-06-09T23:08:05+09:00"
category: "F.E/JavaScript"
tistoryId: 58
---

<h4> In JavaScript, the non-motion processing was processed through the callback function that came out in the previous gashigl, but the complex code that callback function is intermittent and must continue to call is the case of continuous use of input, the addictivity of the code will decline significantly. <span>Colback in Hell.</span>This happens.</h4>

<h4>to solve the problem. <span>Promise</span>have been used.</h4>

<h4>The promise?</h4>

<p>Promise offers a way to access the data that can not be obtained right now but in the near future.</p>

<h4>Promise to create.</h4>

<p>For the creation of Promise objects as below, it is usually used as a return value of the function, not to be assigned to the variable.</p>

```javascript
const promise = new Promise((resolve, reject) => {})
```

<p>The promise object calls resolve and reject. </p>

<p>Resoleve() is normal processing, delivering the results that will be obtained in the future.</p>

<p>Reject() gives the exception that occurs at a future point.</p>

```javascript
function promise() {
  return new Promise((resolve, reject) => {})
}
```

<h4>Promise is</h4>

```javascript
// getStudent 함수 호출, 호출이 끝나면 then() 실행
getStudent("PINO", 22)
  .then((student) => {
      console.log(`학생의 이름은 ${student.name}이고, 나이는 ${student.age}살 이다.`)
  })
  .catch(err => console.log(err))
/*
* 결과
* Wait 0.1 sec
* 학생의 이름은 PINO이고, 나이는 22살 이다.
*/

getStudent(null, 22)
  .then((student) => {
      console.log(`학생의 이름은 ${student.name}이고, 나이는 ${student.age}살 이다.`)
  })
  .catch(err => console.log(err))
/*
* 결과
* Undefined Name
*/


// name, age를 매개 변수로 받음.
function getStudent (name, age) {
	// promise 객체를 생성(resolve, reject 존재) 후 리턴함.
    
    return new Promise((resolve, reject) => {
    
        //받은 name, age를 student 객체에 저장을 0.1초 후에 실행
        setTimeout( () => {
            console.log("Wait 0.1 sec")
            // 만약에 name 값이 없으면 reject()으로 에러 예외 처리
            if(!name) reject(new Error("Undefined Name"))
            student = {
                name : name,
                age : age
            }
            // resolve를 이용한 정상 호출 처리, student 객체를 넘겨줌
            resolve(student)
        }, 100)
    })
}
```
