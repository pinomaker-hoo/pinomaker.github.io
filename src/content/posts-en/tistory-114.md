---
title: "Building a User API with TypeScript, Sequelize, and Passport: Creating a Local User"
description: "Use Sequelize that has been hard-seted before and now create Local User, which means developing local membership."
pubDate: "2022-09-29T11:58:26+09:00"
category: "B.E/Node JS"
tistoryId: 114
tags: ["nodejs", "typeScript", "sequelize"]
---

<blockquote>Please check and read the gathering :)</blockquote>

<p><a href="/en/posts/tistory-113/" rel="noopener" target="_blank">[Node.js] typescript + sequelize + passport user API development - Sequelize setting</a> The post must have a typescreen set. [Node.js] Set Node.js as a Typescript project. 1. Create a folder to start Node Project and start it with the command below. n..</p>

<p>Use Sequelize that has been hard-seted before and now create Local User, which means developing local membership.</p>

<p>The folder structure creates the API folder in src, and the user API will be created by creating the index.ts to process routing within the user folder and the business logic to process user.service.ts.</p>

<p>If you develop the API, you will create a further folder.</p>

<figure class="alignLeft">
        <img alt="[Node.js] typescript + sequelize + passport user API development - Local User creation — image 1" decoding="async" loading="lazy" src="/tistory/114/1.png" width="350"/>
</figure>

<p>First, let’s try the routing processing on src/index.ts.</p>

<p>If you use app.use(), any Http Method will be running, and /api path to capture all requests and send it to the src/api folder to modify src/index.ts as below.</p>

```typescript
// src/index.ts

import express, { Request, Response } from 'express'
import sequelize from './models'

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: false }))

// /api에 Http 요청이 오면 api 폴더로 가게 함.
app.use('/api', require('./api'))

const port: number = 3000
app.listen(port, async () => {
  console.log(`SERVER ON! PORT : ${port}`)
  await sequelize
    .authenticate()
    .then(async () => {
      console.log('connection success')
    })
    .catch((e) => {
      console.log(e)
    })
})
```

<p>And it creates index.ts in the API folder, and again processes routing when requests enter /api.</p>

<p>Similarly to what is done in src/index.ts, it uses router.use to process any Http Method entering /api/user and sends it to the user folder.</p>

```typescript
// src/api/index.ts

const router = require('express').Router()

// /api/user에 요청이 오면 user 폴더로 이동
router.use('/user', require('./user'))

module.exports = router
export {}
```

<p>And the user folder also generates index.ts and now creates the code to routing the user’s API request.</p>

<p>When you enter /api/user, the membership will continue.</p>

<p>Therefore, it takes the role of importing user.service.ts to handle business logic and matching the logic in accordance with the API request.</p>

```typescript
// src/api/user/index.ts

const router = require('express').Router()
const user = require('./user.service')

router.post('/', user.saveUser)

module.exports = router
export {}
```

<p>Now you’ll use exports to write functions responsible for business logic and make it possible to read outside.</p>

<p>The saveUser function is matching if a request for post comes from src/api/user/index.ts to /api/user.</p>

```typescript
// src/api/user/user.service.ts

import { Response, Request } from 'express'
import { User } from '../../models/domain/User'
import * as bcrypt from 'bcrypt'
import { Provider } from '../../models/interface/User.interface'

exports.saveUser = async (req: Request, res: Response) => {
  try {
    // request body에서 eamil, password, name 추출
    const { email, password, name } = req.body
    
    // bcrypt를 이용하여, 비밀번호를 암호화
    const hash = await bcrypt.hash(password, 10)
    
    // sequelize를 이용하여 간단하게 DB에 컬럼 추가
    const saveUser = await User.create({
      email,
      password: hash,
      name,
      provider: Provider.LOCAL,
    })
    
    // 생성한 User를 리턴
    res.json({ result: true, user : saveUser })
  } catch (err) {
    console.log(err)
  }
}
```

<p>Once you extract email, password and name from req.body and use bcrypt to encrypt your password.</p>

<p>And we use create to add columns to DB during sequelize methods to generate users.</p>

<p>If you successfully create a return code and use async &amp; await, try &amp; catch to capture errors.</p>

<p>Postman is working properly!</p>

<figure class="alignLeft">
        <img alt="[Node.js] typescript + sequelize + passport user API development - Local User creation — image 2" decoding="async" loading="lazy" src="/tistory/114/2.png" width="500"/>
</figure>
