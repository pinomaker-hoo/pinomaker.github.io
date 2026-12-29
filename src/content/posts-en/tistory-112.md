---
title: "Setting Up a Node.js Project with TypeScript"
description: "Create the folder to work and start it with Node Project in the command below."
pubDate: "2022-09-29T10:39:31+09:00"
category: "B.E/Node JS"
tistoryId: 112
tags: ["nodejs", "typeScript"]
---

<h3>1. Node Project Initiation</h3>

<p>Create the folder to work and start it with Node Project in the command below.</p>

```bash
npm init -y
```

<h3>2. Module Installation</h3>

<p>Install the modules for the project.</p>

<p>Modules that are no longer used when distributing. <span>--save-dev</span> To install using the option, mainly typecript modules are installed.</p>

<p>To continue the Node with Typescript, you need to install the existing modules and install the @types modules for distribution.</p>

<p>Install the module below.</p>

```bash
npm install typescript express ts-node

npm install --save-dev @types/express nodemon
```

<h3>3. Create the folder structure, index.ts generate</h3>

<figure class="alignLeft">
        <img alt="[Node.js] Set Node.js as a Typescript project. — Image 1" decoding="async" loading="lazy" src="/tistory/112/1.png" width="300"/>
</figure>

<p>Refer to the map structure above, create src/index.ts and write as below.</p>

```javascript
// src/index.ts

import express, { Request, Response } from 'express'

const app = express()

app.get('/', async (req: Request, res: Response) => {
  res.send('Hello Typescript')
})

const port: number = 3000
app.listen(port, () => console.log(`SERVER ON! PORT : ${port}`))
```

<h3>4. Project Run Command Script Added</h3>

<p>In the package.json file, add the command to execute a project to the scripts section as below and if you want to execute a project, compile Typescipt after running it.</p>

```javascript
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    // 추가한 스크립트 명령어
    "dev": "nodemon --watch \"src/**/*.ts\" --exec \"ts-node\" src/index.ts"
  },
```

<h4>5. Project run.</h4>

```bash
npm run dev
```

<p>If you run the project with the command above, you can see that it works well as below.</p>

<figure class="alignCenter">
        <img alt="[Node.js] Set Node.js as a Typescript project. — Image 2" decoding="async" loading="lazy" src="/tistory/112/2.png" width="400"/>
</figure>

<figure class="alignCenter">
        <img alt="[Node.js] Set Node.js as a Typescript project. — Image 3" decoding="async" loading="lazy" src="/tistory/112/3.png" width="400"/>
</figure>
