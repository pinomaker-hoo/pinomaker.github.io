---
title: "[Node JS] http 모듈"
description: "http 모듈은 내장 모듈로, 별도의 설치 없이 이용 가능하다."
pubDate: "2022-05-05T09:04:26+09:00"
category: "B.E/Node JS"
tistoryId: 25
---

<h3>Http 모듈을 이용하여 서버를 활성화 하자</h3>

<p>http 모듈은 내장 모듈로, 별도의 설치 없이 이용 가능하다.</p>

```javascript
//http 모듈 추출
const http = require("http")

//http.createServer 이용하여 서버 객체 생성
const server = http.createServer((req, res) => {
  //Get반응으로 "/" 경로 요청시 Hello Node JS 반환
  if (req.url === "/" && req.method === "get") {
    res.statusCode = 200
    res.end("Hello Node JS")
  }
})

const port = 8080
server.listen(port, () => console.log(`Server on port : ${port}`))
```
