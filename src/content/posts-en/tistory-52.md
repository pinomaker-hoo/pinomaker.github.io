---
title: "Making Asynchronous Requests with the JavaScript Fetch API"
description: "[JavaScript] Uninterrupted Communications Fetch"
pubDate: "2022-06-04T22:52:55+09:00"
category: "F.E/JavaScript"
tistoryId: 52
---

<h4>FrontEnd is also important to configure the screen with design and events, but it is also important to import the desired data through communication with the server.</h4>

<h4>It has a function for communication with the server.</h4>

```javascript
 //비동기 함수 httpRequest
 const httpRequest = async () => {
 	//fetch("url", {method, body, header 설정}) 요청 후 응답을 res에 저장
    const res = await fetch("http://3.39.32.181:8080/api/auth/login", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: inputId,
        pw: inputPw,
      }),
    })
    
    //result에 응답인 res를 json()을 통해 json으로 변환
    const result = await res.json()
  }
  
httpRequest()
```
