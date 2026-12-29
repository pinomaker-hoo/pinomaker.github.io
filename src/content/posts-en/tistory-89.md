---
title: "Using body-parser in Node.js"
description: "Body-parser is one of the modules in Node.JS, which can easily extract parameters from the Body of Request Data that the client sends."
pubDate: "2022-08-21T12:04:03+09:00"
category: "B.E/Node JS"
tistoryId: 89
---

<p>Body-parser is one of the modules in Node.JS, which can easily extract parameters from the Body of Request Data that the client sends.</p>

<blockquote>method : post<br/>url : http://localhost:8080<br/>data : { id : "admin", pw : "1234" }</blockquote>

<p>Try the code to process the request above.</p>

```bash
const express = require("express")
const app = express()

app.post("/", (req,res) => {
  const {id, pw} = req.body
  console.log(id, pw)
})

const port = 8080
app.listen(port, () => console.log(`SERVER ON PORT : ${port}`))
```

<p>When you write this code, you can see that undefiend comes out in id and pw.</p>

<p>This is because before using the body-parser, the req.body value has been set to undefined.</p>

<p>Use the body-parser to process Request data.</p>

<p>First install the body-parser module.</p>

```bash
npm install body-parser
```

<p>Calling the module and setting it on a midware can solve the problem.</p>

```javascript
const express = require("express")
const bodyParser = require("body-parser")
const app = express()

app.use(bodyParser.json()) // 요청을 JSON으로 파싱
app.use(bodyParser.urlencoded({extended: false})) 

app.post("/", (req,res) => {
  const {id, pw} = req.body
  console.log(id, pw)
})

const port = 8080
app.listen(port, () => console.log(`SERVER ON PORT : ${port}`))
```

<p>Except that Express actually contains body-parser, which can also be used as below.</p>

```javascript
const express = require("express")
const app = express()

app.use(express.json())

app.post("/", (req,res) => {
  const {id, pw} = req.body
  console.log(id, pw)
})

const port = 8080
app.listen(port, () => console.log(`SERVER ON PORT : ${port}`))
```
