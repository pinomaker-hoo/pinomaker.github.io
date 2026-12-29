---
title: "Building a User API with TypeScript, Sequelize, and Passport: Setting Up Sequelize"
description: "First, let’s install the modules required for sequelize and user-related API development as below."
pubDate: "2022-09-29T11:39:40+09:00"
category: "B.E/Node JS"
tistoryId: 113
tags: ["MySQL", "nodejs", "typeScript", "sequelize"]
---

<blockquote>This post must have a typescreen set.</blockquote>

<p><a href="https://pinomaker.com/112?category=1069213" rel="noopener" target="_blank">[Node.js] Set Node.js as a Typescript project.</a> — 1. Create a folder to start Node Project and start it with the command below. npm init -y 2. Install a module for the installation project. Modules that are not used when distributing --save</p>

<blockquote>The post series will be covered using typescript, passport, sequelize, Local login, Kakao login, Naver Login and JWT.</blockquote>

<h3>1. The required module.</h3>

<p>First, let’s install the modules required for sequelize and user-related API development as below.</p>

<ul>
<li>dotenv: modules for setting environmental variables</li>
<li>bcrypt, @types/bcrypt: modules for password encryption</li>
<li>mysql2, sequelize, sequelize-cli: modules for sequelize</li>
</ul>

```bash
npm install dotenv bcrypt mysql2 sequelize sequelize-cli

npm install --save-dev @types/bcrypt
```

<h3>2. Sequelize setup</h3>

<p>There are a lot of files and folders to create than you think, so it’s better to check the image first!</p>

<figure class="alignLeft">
        <img alt="" decoding="async" loading="lazy" src="/tistory/113/1.png" width="300"/>
    <figcaption>Project Folders Rescue</figcaption>
</figure>

<p>First create the models folder in src, and then create index.ts in it and write as below.</p>

<p>However, to prevent the leakage to DB SERVER, use dotenv to enter the DB settings as a environmental variable.</p>

```typescript
// src/models/index.ts

import { Sequelize } from 'sequelize'
import config from '../config/sequelize.config'

const sequelize = new Sequelize(
  config.development.database,
  config.development.username,
  config.development.password,
  {
    host: config.development.host,
    dialect: 'mysql',
    timezone: '+09:00',
  },
)

export default sequelize
```

<p>Use dotenv to set environmental variables.</p>

<p>Create a config folder in src, and make sequelize.config.ts in it and put your own DB information and write as below!</p>

```bash
// src/config/sequelize.config.ts

import dotenv from 'dotenv'
dotenv.config()

const config = {
  development: {
    username: 'USER-NAME',
    password: 'PASSWORD',
    database: 'DB-NAME',
    host: 'DB-HOST',
    dialect: 'mysql',
  },
}

export default config
```

<p>Now, when the server is activated in src/index.ts to run Sequelize, sequelize will set it to run.</p>

<p>Use the express JSON parser to receive additional JSON format requests!</p>

```typescript
// src/index.ts

import express, { Request, Response } from 'express'
import sequelize from './models'

const app = express()

// json-parser 사용
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

const port: number = 3000
app.listen(port, async () => {
  console.log(`SERVER ON! PORT : ${port}`)
  // 서버 실행 시, 시퀄라이즈로 DB 연결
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

<h3>3. Create the User Model</h3>

<p>Now we have finished sequelize settings, let’s create the User Models to use in sequelize.</p>

<p>The User Models will take the same structure as below.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td><span>colum</span></td>
<td><span>Explanation</span></td>
<td><span>colum</span></td>
<td><span>Explanation</span></td>
</tr>
<tr>
<td>idx</td>
<td>PK</td>
<td>password</td>
<td>User's password, Kakao and Naver login is Null processing</td>
</tr>
<tr>
<td>email</td>
<td>User Email (Unique)</td>
<td>provider</td>
<td>Enum to use the route.</td>
</tr>
<tr>
<td>name</td>
<td>The name of the user</td>
<td>providerId</td>
<td>Local login is zero processing.</td>
</tr>
</tbody>
</table></div>

<p>Now, after creating the models folder in src, let’s create the interface folder and domain folder each.</p>

<p>In the interface folder you will place the Models’ interface file and entity file in the domain.</p>

<p>First, create User.interface.ts in the interface folder.</p>

```typescript
// src/models/interface/User.interface.ts

// User의 컬럼
export interface UserAttributes {
  // 자동 주입이기에, 옵셔널
  idx?: number
  email: string
  
  // kakao, Naver 유저는 null
  password?: string
  name: string
  provider: Provider
  
  //Local 유저는 null
  providerId?: string
}

// User enum
export enum Provider {
  LOCAL,
  KAKAO,
  NAVER,
}
```

<p>The post will log in to Cacao and Naver, local in a total of three ways, the subscription route will be made by Provider enum, when Cacao and Naver logs, the password is null, each service provider gives the providerId provided, local login uses the password and providerId. Treated by zero.</p>

<p>Therefore, the value that null can enter is used to process optional.</p>

<p>Create the User.ts file in the domain folder.</p>

```typescript
import { DataTypes, Model } from 'sequelize'
import sequelize from '../index'
import { Provider, UserAttributes } from '../interface/User.interface'

// User Class 정의
export class User extends Model<UserAttributes> {
  public readonly idx?: number
  public email!: string
  public password!: string
  public name!: string
  public provider!: Provider
  public providerId!: string

  // 생성 날짜, 수정 날짜 자동 생성
  public readonly createdAt!: Date
  public readonly updatedAt!: Date

  public static associations: {}
}

// DB에 초기화
User.init(
  {
    idx: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING(50),
      unique: true,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING(120),
      allowNull: true,
    },
    name: {
      type: DataTypes.STRING(45),
      allowNull: false,
    },
    provider: {
      type: DataTypes.STRING(15),
      allowNull: false,
    },
    providerId: {
      type: DataTypes.STRING(45),
      allowNull: true,
    },
  },
  {
    modelName: 'User',
    // Table name
    tableName: 'tbl_user',
    sequelize,
    freezeTableName: true,
  },
)
```

<h3>4. Create a Table with Migration</h3>

<p>If you run a project, you can create a Table automatically, but this time we use Migration to create it.</p>

<p>Create the migrations folder in src, create-table folder and migation-all-table.ts file as below.</p>

<figure class="alignLeft">
        <img alt="[Node.js] typescript + sequelize + passport user API development - Sequelize setting — image 2" decoding="async" loading="lazy" src="/tistory/113/2.png" width="400"/>
</figure>

<p>The way to create a Table with migrations is to read the migration-all-table.ts file in the terminal and to create a Table in DB, the migration-all-table.ts file is to read the files containing the command to generate a Table of each Model within the create-table folder and to create a Table.</p>

<p>If you want to follow the gashegl, you need to follow the folder and file name.</p>

<p>First, write the src/migrations/migration-all-table.ts as below.</p>

```typescript
// src/migrations/migration-all-table.ts

import * as fs from 'fs'
import * as path from 'path'
import { exec, execFile } from 'child_process'
import * as util from 'util'
console.log('migration-all-table')

const asyncExec = util.promisify(exec)
console.log(`
    --------------------------------------
    +++Laggard Project Migration Start+++
    --------------------------------------
`)
let migrationAllTable = async () => {
  let migrationFiles: string[] = []
  fs.readdir(path.join(__dirname, '/', 'create-table'), async (err, files) => {
    if (err) console.log('err : ', err)
    if (files) {
      files.forEach((el) => {
        if (el.substr(el.indexOf('.') + 1, 12) === 'create-table') {
          migrationFiles.push(el)
        }
      })
      migrationFiles.sort((a, b) => {
        return (
          Number(a.substr(0, a.indexOf('.'))) -
          Number(b.substr(0, b.indexOf('.')))
        )
      })
      console.log('migrationFiles : ', migrationFiles)
      for (let el of migrationFiles) {
        console.log('Migration File Name : ', el)
        const { stdout, stderr } = await asyncExec(
          `./node_modules/.bin/ts-node "${__dirname}/create-table/${el}"`,
        )
        if (stdout) console.log(stdout)
        if (stderr) console.error('Std Err : ', stderr)
      }
    }
  })
}

migrationAllTable()
```

<p>src/migrations/migration-all-table.ts should think that it creates a Table after reading the files starting with the number + create-table in the create-table folder of the same path!</p>

<p>Then create the 1.create-table-user.ts file to generate a Table in the User Model in src/migrations/create-table.</p>

```typescript
// src/migrations/create-table/1.create-table-user.ts

import { User } from '../../models/domain/User'

console.log('======Create User Table======')

const create_table_user = async () => {
  await User.sync({ force: true })
    .then(() => {
      console.log('✅Success Create User Table')
    })
    .catch((err) => {
      console.log('❗️Error in Create User Table : ', err)
    })
}

create_table_user()
```

<p>Finally, if you add and run the command to package.json, you will be able to see the table was created with the screen below.</p>

```javascript
 "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "nodemon --watch \"src/**/*.ts\" --exec \"ts-node\" src/index.ts",
    // migration 실행 스크립트
    "db": "./node_modules/.bin/ts-node ./src/migrations/migration-all-table.ts"
  },
```

<p>Migration Scripts Command</p>

```bash
npm run db
```

<figure class="alignCenter">
        <img alt="[Node.js] typescript + sequelize + passport user API development - Sequelize setting — image 3" decoding="async" loading="lazy" src="/tistory/113/3.png"/>
</figure>
