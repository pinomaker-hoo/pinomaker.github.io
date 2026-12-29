---
title: "[React] axios에 대해서 알아보자!"
description: "Axios란 브라우저, Node JS를 위한 HTTP 비동기 통신 라이브러리다."
pubDate: "2022-05-18T16:15:36+09:00"
category: "F.E/React"
tistoryId: 41
---

<figure class="alignCenter">
        <img alt="[React] axios에 대해서 알아보자! — 이미지 1" decoding="async" height="245" loading="lazy" src="/tistory/41/1.png" width="600"/>
</figure>

<h4>Axios란?</h4>

<p>Axios란 브라우저, Node JS를 위한 HTTP 비동기 통신 라이브러리다.</p>

<p>Promise 기반이며, async, awit 사용이 가능하며, JavaScript의 내장 라이브러리인 fetch와 다르게 설치를 통해서 사용이 가능하며, 구버전의 브라우저와 호환이 되기에, 데이터를 JSON 형태로 자동 변환할 수 있다.</p>

<h4>Axios 사용하기.</h4>

<p>npm 혹은 yarn을 이용하여 axios를 설치한다.</p>

```bash
#Use npm
npm install axios

#Use Yarn
yarn add axios
```

<p>설치 후엔 사용할 파일에 적용해준다.</p>

```javascript
//JS ES6의 import 이용
import axios from "axios"
```

<p>Axios의 기본적인 사용 방법은 아래와 같다.</p>

```javascript
//Axios GET [1]
axios({
  method : "GET",
  URL : "URL",
})

//Axios GET [2]
axios.get("URL")
```

<p>then()과 catch()를 이용하여, 요청 후 응답이 왔을 때와 에러가 발생 했을 때의 분기처리가 가능하다.</p>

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

<h4>Axios로 POST 방식으로 Login 요청</h4>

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
