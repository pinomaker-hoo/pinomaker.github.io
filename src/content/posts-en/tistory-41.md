---
title: "Getting Started with Axios in React"
description: "Axios is an asynchronous HTTP client library for browsers and Node.js."
pubDate: "2022-05-18T16:15:36+09:00"
category: "F.E/React"
tistoryId: 41
---

<figure class="alignCenter">
        <img alt="[React] Let’s learn about axios! — Image 1" decoding="async" height="245" loading="lazy" src="/tistory/41/1.png" width="600"/>
</figure>

<h4>The Axios?</h4>

<p>Axios is an asynchronous HTTP client library for browsers and Node.js.</p>

<p>Promise-based, async and shang can be used, it can be used through installations unlike the embedded library of JavaScript fetch, and by being compatible with the browser of the previous version, it can automatically convert data into JSON format.</p>

<h4>Use the Axios.</h4>

<p>Install axios using npm or yarn.</p>

```bash
#Use npm
npm install axios

#Use Yarn
yarn add axios
```

<p>Apply to the file after installing.</p>

```javascript
//JS ES6의 import 이용
import axios from "axios"
```

<p>The basic method of use of Axios is as below.</p>

```javascript
//Axios GET [1]
axios({
  method : "GET",
  URL : "URL",
})

//Axios GET [2]
axios.get("URL")
```

<p>Then (and catch) is possible, when the response comes and when error occurs.</p>

```javascript
//URL 주소에 POST방식으로 DATA객체(TEXT : "HELLO")를 전송함
axios({
  method : "POST",
  URL : "URL",
  DATA : {
    text : "HELLO"
  }
})

.then((res) => {
  //응답 res를 이용하여, 응답이 온 후의 코드 실행
})

.cahch((err) => {
  //에러가 발생할 경우의 err를 이용한 코드 실행
})
```

<h4>Ask for login in Axios POST way</h4>

```javascript
/*
* 해당 API가 존재한다고 가정
* URL : http://localhost:8080/api/login
* METHOD : "POST"
* Request Data : {id : id, pw : pw }
* Response Data(성공 시) : {result : true}
* Response Data(실패 시) : {result : false}
*/

axios({
  url : "http://localhost:8080/api/login",
  method : "post",
  data : {
    id : "admin",
    pw : "1234"
  }
})

.then((res) => {
  res.data.result ? console.log("Success") : console.log("False") //로그인 성공 시 Success, 실패시 False Console.log함
})
.catch(err = > console.log(err)) //Error의 경우 console.log(err)
```
