---
title: "Building a User API with TypeScript, Sequelize, and Passport: Local Sign-In"
description: "Passport is a module for processing login in the Node."
pubDate: "2022-09-29T12:32:38+09:00"
category: "B.E/Node JS"
tistoryId: 115
tags: ["Passport", "JWT", "nodejs", "typeScript", "sequelize"]
---

<blockquote>I check the gathering!</blockquote>

<p><a href="https://pinomaker.com/114?category=1069213" rel="noopener" target="_blank">[Node.js] typescript + sequelize + passport user API development - Local User generating</a> — check and read the previous post:) [Node.js] typescript + sequelize + passport user API development - Sequelize setting that post must have a Typescript set. [Node.js] Typescr to Node.js</p>

<p>Passport is a module for processing login in the Node. </p>

<p>Simply thinking is a passport, if the service develops there are only local users, but there are times when you have to deal with different types of users using OAUTH like Google and Cacao, it is convenient to use the passport.</p>

<p>As if you have a national passport when logging, there is an advantage that logging logic can be easily shared depending on the type of user or local or cacao.</p>

<h3>1. The required module.</h3>

<div><span><span></span></span>
<p>Let’s install the modules required for the passport development first as below.</p>
<ul>
<li>passport, @types/passport: modules for passport settings</li>
<li>passport-local, @types/passport-local: passport modules for local login</li>
<li>jsonwebtoken, @types/jsonwebtoken: jwt related modules</li>
</ul>
</div>

```bash
npm install passport passport-local jsonwebtoken

npm install --save-dev @types/passport @types/passport-local @types/jsonwebtoken
```

<h3>2.  The passport</h3>

<p>First, add the code for passport as below in src/index.ts to make your passport setup!</p>

<p>Import and run PassportConfig with the passport settings, and use passport.initalize for passport use.</p>

<div> </div>

```typescript
// src/index.ts

import express from 'express'
import passport from 'passport'
import sequelize from './models'

const app = express()
// passport 파일 가져오기
const PassportCofig = require('./utils/passport')

// passport 실행
PassportCofig()
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
// passport 설정
app.use(passport.initialize())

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

<h3>3. Create the passport file.</h3>

<p>Create the utils folder in src and create the passport folder and index.ts inside it.</p>

<p>The file is considered a quarter-processing code according to the passport type.</p>

<p>Passport-local and local login.</p>

```typescript
// src/utils/passport/index.ts

import passportLocal from 'passport-local'
import passport from 'passport'
import { User } from '../../models/domain/User'
import * as bcrypt from 'bcrypt'

// passport-local 설정
const LocalStrategy = passportLocal.Strategy

module.exports = () => {
  // passport에서 "local"이면 해당 로직으로 들어옴.
  passport.use(
    new LocalStrategy(
      {
        usernameField: 'email',
        passwordField: 'password',
      },
      // Local Login 처리 로직
      async (email: any, password: any, done: any) => {
        try {
          // sequelize를 이용해 email를 검색해 유저를 조회한다.
          const findUser = await User.findOne({ where: { email: email } })
          // 유저가 없으면 없는 회원이라는 실패 로직 처리
          if (!findUser)
            done(null, false, { message: '가입되지 않은 회원 입니다.' })
          else {
            // 유저가 있으면 비밀번호를 암호화 해제를 해본다.
            const result = await bcrypt.compare(password, findUser.password)
            result
              ? done(null, findUser) // 비밀번호 일치하면 로그인 성공
              : done(null, false, { message: '비밀번호가 일치 하지 않음' }) // 일치 안 하면 실패
          }
        } catch (err) {
          console.error(err)
          // 에러 로직
          done(err)
        }
      },
    ),
  )
}
```

<h3>4. Local Login</h3>

<p>Now let's write the code below in user.service.</p>

<p>LocalLogin is the code that calls passport-local.</p>

<p>When the login is successful, it uses the user's idx to create jwt and enter it into a cookie.</p>

```typescript
// src/api/user/user.service.ts

import { Response, Request } from 'express'
import { User } from '../../models/domain/User'
import * as bcrypt from 'bcrypt'
import { Provider } from '../../models/interface/User.interface'
import passport from 'passport'
import jwt from 'jsonwebtoken'

exports.saveUser = async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body
    const hash = await bcrypt.hash(password, 10)
    const saveUser = await User.create({
      email,
      password: hash,
      name,
      provider: Provider.LOCAL,
    })
    res.json({ result: true, user: saveUser })
  } catch (err) {
    console.log(err)
  }
}

// Local Login
exports.localLogin = async (req: Request, res: Response) => {
  // passport-local로 전송
  passport.authenticate('local', { session: false }, (err, user) => {
    // passport-local 결과에서 Err가 있거나, 유저가 없을 때
    if (err || !user) {
      return res.status(400).json({
        message: 'Something is not right',
        user: user,
      })
    }
    // 로그인 후 코드 작성
    req.login(user, { session: false }, (err) => {
      // err 있을 때 처리
      if (err) {
        console.log(err)
        res.send(err)
      }
      // jwt를 이용하여 token을 생성
      const token = jwt.sign({ idx: user.idx }, '123')
      
      // cookie에 accessToken에 token을 담아서 저장
      res.cookie('accessToken', token, {
        expires: new Date(Date.now() + 86400e3),
        sameSite: 'lax',
      })
      
      // user 정보 리턴
      return res.send({ user })
    })
  })(req, res)
}
```

<p>And if you do /src/api/user/index.ts, the routing processing is over.</p>

```typescript
// src/api/user/index.ts

const router = require('express').Router()
const user = require('./user.service')

router.post('/', user.saveUser)
//Local Login 추가
router.post('/local', user.localLogin)

module.exports = router
export {}
```

<p>When you run the API with Postman, you can see cookies come well and work well.</p>

<figure class="alignLeft">
        <img alt="[Node.js] typescript + sequelize + passport user API development - Local login with Passport — image 1" decoding="async" loading="lazy" src="/tistory/115/1.png" width="700"/>
</figure>

<figure class="alignLeft">
        <img alt="[Node.js] typescript + sequelize + passport user API development - Local login with Passport — image 2" decoding="async" loading="lazy" src="/tistory/115/2.png" width="700"/>
</figure>
