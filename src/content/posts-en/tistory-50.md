---
title: "Connecting Node.js to MySQL with a Connection Pool"
description: "We use POSTMAN to verify that the data is in good way."
pubDate: "2022-05-31T09:48:39+09:00"
category: "B.E/Node JS"
tistoryId: 50
---

<h4>Let’s try to access DB in the Connection Pool mode with the MySQL module of Node.js.</h4>

<p>We use POSTMAN to verify that the data is in good way.</p>

<p><a href="https://www.postman.com/" rel="noopener" target="_blank">Postman API Platform | Sign Up for Free</a> — Postman is an API platform for building and using APIs. Postman simplifies each step of the API lifecycle and streamlines collaboration so you can create better APIs—faster.</p>

<p>The rescue is like below.</p>

<figure class="alignLeft">
        <img alt="[Node.js] Connection Pool, Connect Mysql — Image 1" decoding="async" height="307" loading="lazy" src="/tistory/50/1.png" width="350"/>
</figure>

<h4>Install the module below for development.</h4>

```javascript
npm install express mysql body-parser
```

<p>Create the database.js file in the config folder, and create and modulate files for DB connection.</p>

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

<p>My temporary DB information.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td colspan="3">tbl_user</td>
</tr>
<tr>
<td>Name</td>
<td>The data</td>
<td>by Vivo</td>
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

<p>Import the express and mysql, body-parser, import the database within the config folder and save it into a pool.</p>

<h4>(2) </h4>

<p>Set for receiving data from the client.</p>

<h4>(3)</h4>

<p>Extract the data sent from the client and save it in paramount.</p>

<p>pool() is the DB connection function that we have pre-seted.</p>

<p>With sql.query you can create SQL Query, and when you want to put data within the query, then the parameters that follow will enter your place.</p>

<p><span>sql.release is very important. If you do not write this, the server will be overloaded and slow.</span></p>

<h4><span>(4)</span></h4>

<p><span>The SQL query returns an array of objects, like [{}, {}, {}].</span><span></span></p>

<p><span>If there is no error in the Query, we send data to the client.</span></p>

<h4>(5)</h4>

<p>Port number and server key.</p>

<p>After creating a user with POSTMAN, let us try the search.</p>

<p>1) User creation</p>

<figure class="alignLeft">
        <img alt="[Node.js] Connection Pool, Connect Mysql — Image 2" decoding="async" loading="lazy" src="/tistory/50/2.png" width="600"/>
</figure>

<p>2) User viewing</p>

<figure class="alignLeft">
        <img alt="[Node.js] Connection Pool, Connect Mysql — Image 3" decoding="async" height="505" loading="lazy" src="/tistory/50/3.png" width="600"/>
</figure>
