---
title: "[Node JS] Connection Pool로, Mysql 연결하기"
description: "POSTMAN을 이용하여 데이터가 잘 들어가는 지에 대한 확인도 진행한다."
pubDate: "2022-05-31T09:48:39+09:00"
category: "B.E/Node JS"
tistoryId: 50
---

<h4>Node JS의 MySQL 모듈로 Connection Pool 방식으로 DB에 접근을 해보자.</h4>

<p>POSTMAN을 이용하여 데이터가 잘 들어가는 지에 대한 확인도 진행한다.</p>

<p><a href="https://www.postman.com/" rel="noopener" target="_blank">Postman API Platform | Sign Up for Free</a> — Postman is an API platform for building and using APIs. Postman simplifies each step of the API lifecycle and streamlines collaboration so you can create better APIs—faster.</p>

<p>폴더 구조는 아래와 같다.</p>

<figure class="alignLeft">
        <img alt="[Node JS] Connection Pool로, Mysql 연결하기 — 이미지 1" decoding="async" height="307" loading="lazy" src="/tistory/50/1.png" width="350"/>
</figure>

<h4>개발을 진행하기 위한 모듈을 아래와 같이 설치한다.</h4>

```javascript
npm install express mysql body-parser
```

<p>config 폴더 안에 database.js파일을 생성하고, DB 연결을 위한 파일을 생성하고 모듈화한다.</p>

```javascript
/* database.js */
//Module Require
const mysql = require("mysql"),
  //DB 정보 선언
  dbInfo = {
    host: "", //DB 주소
    port: "", //DB Port
    user: "", //DB 계정 ID
    password: "", //DB 계정 PW
    database: "", //DB 내 사용 database
  },
  //pool에 DB 정보를 담아 연결한 Pool 저장
  pool = mysql.createPool(dbInfo)

//모듈화
module.exports = (callback) => {
  pool.getConnection((err, conn) => {
    if (!err) {
      callback(conn)
    }
  })
}
```

<p>저의 임시 DB 정보 입니다.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td colspan="3">tbl_user</td>
</tr>
<tr>
<td>이름</td>
<td>데이터형</td>
<td>비고</td>
</tr>
<tr>
<td>id</td>
<td>varchar(30)</td>
<td>primary key</td>
</tr>
<tr>
<td>pw</td>
<td>varchar(100)</td>
<td> </td>
</tr>
<tr>
<td>name</td>
<td>varchar(50)</td>
<td> </td>
</tr>
</tbody>
</table></div>

<h4>Index.js</h4>

```javascript
/* index.js */
//Moduel Require (1)
const express = require("express"),
      app = express(),
      pool = require("./config/database"),
      bodyParser = require('body-parser')
    
//Middleware Set (2)
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended : true}))

/* POST : New User (3) */ 
app.post("/", (req,res) => {
    //Request Param 추출
    const param = [req.body.id, req.body.pw, req.body.name]
    //pool 실행
    pool((sql) => {
        //sql를 매개 변수 설정 시, sql.query로 sql Query 작성
        //데이터를 넣을 곳에 ?를 넣어 뒤의 매개 변수 param가 ?에 들어감
        sql.query("insert into tbl_user value(?,?,?)", param, (err, doc) => {
            //err가 있으면 err를 출력하고, 없으면 true를 보내줌
            err ? console.log(err) : res.send({result : true})
        })
        //DB 연결 해제
        sql.release()
    })
})

/* Get : Get Users (4) */ 
app.get("/", (req,res) => {
    pool((sql) => {
        //가져온 DB 정보가 row에 배열 형식으로 담김
        sql.query("select * from tbl_user", (err, row) => {
            //err가 없으면 결과를 보내줌
            err ? console.log(err) : res.send({result : row})
        })
        //DB 연결 해제
        sql.release()
    })
})

/* SERVER ON (5)*/
const port = 8080
app.listen(port, () => console.log(`SERVER ON PORT : ${port}`))
```

<h4>(1)</h4>

<p>express와 mysql, body-parser를 가져오고, config 폴더 내에 있는 database를 가져와 pool로 저장한다.</p>

<h4>(2) </h4>

<p>클라이언트로부터 데이터를 받기 위한 설정</p>

<h4>(3)</h4>

<p>클라이언트에서 보내준 데이터를 추출하여 param에 저장</p>

<p>pool()은 우리가 미리 설정해둔 DB 연결 기능이다.</p>

<p>sql.query를 이용하면 SQL Query를 작성 가능하고, 쿼리문 내에 데이터를 넣고 싶을 땐 ?를 넣어주면 그 뒤에 오는 매개 변수가 자리에 들어간다.</p>

<p><span>sql.release()가 정말 중요 합니다. 이거 안 작성하면 서버가 과부하 걸려서 느려집니다.</span></p>

<h4><span>(4)</span></h4>

<p><span>SQL Query문의 결과가 [{}, {}, {}] 이런 형식으로 데이터가 넘어온다.</span><span></span></p>

<p><span>Query문에 에러가 없으면 클라이언트에 데이터를 보내준다.</span></p>

<h4>(5)</h4>

<p>포트 번호 설정 및 서버 키기</p>

<p>POSTMAN으로 유저를 생성 후, 조회를 해보도록 하자.</p>

<p>(1) User 생성</p>

<figure class="alignLeft">
        <img alt="[Node JS] Connection Pool로, Mysql 연결하기 — 이미지 2" decoding="async" loading="lazy" src="/tistory/50/2.png" width="600"/>
</figure>

<p>(2) User 조회</p>

<figure class="alignLeft">
        <img alt="[Node JS] Connection Pool로, Mysql 연결하기 — 이미지 3" decoding="async" height="505" loading="lazy" src="/tistory/50/3.png" width="600"/>
</figure>
