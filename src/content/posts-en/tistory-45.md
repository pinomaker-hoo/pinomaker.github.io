---
title: "Building a Node.js API Server with Express"
description: "NPM is the Node Package Module."
pubDate: "2022-05-27T11:25:44+09:00"
category: "B.E/Node JS"
tistoryId: 45
---

<h4>01. Use the npm module to set a Node environment.</h4>

<p>NPM is the Node Package Module.</p>

<p>Create the folder where you want and then open the folder through VSCODE.</p>

<p>Create the project folder into a Node.js project environment.</p>

```bash
npm init -y
```

<figure class="alignLeft">
        <img alt="[Node.js] 1. build API Server - express — image 1" decoding="async" loading="lazy" src="/tistory/45/1.png" width="500"/>
</figure>

<p>After the above screen appears, you can check that the Package.json file is created in the folder.</p>

<figure class="alignLeft">
        <img alt="[Node.js] 1. build API Server - express — image 2" decoding="async" loading="lazy" src="/tistory/45/2.png"/>
</figure>

<p>package.json is an important file with information about the project, and when you install the module, it also contains the information of the module here.</p>

```javascript
{
  "name": "node-js",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC"
}
```

<h4>02. Express Module</h4>

<p>Use npm or yarn to install express modules.</p>

```bash
#npm
npm install express

#yarn
yarn add express
```

<p>After the installation is completed, you can see that the package.json file has been added to express.</p>

```bash
{
  "name": "node-js",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "dependencies": {
    "express": "^4.18.1"
  }
}
```

<p>Create the index.js file in the folder and write it as below.</p>

```javascript
//(1) Module 추출 
const express = require('express'),
    app = express() 

//(2) Server Port SET
const port = 8080

//(3) Server ON
app.listen(port, () => console.log(`SERVER ON PORT : ${port}`))
```

<p><span>(1)</span></p>

<p><span>require<span>You can use the installed module to save and use it in a variable. Express modules are extracted and stored in the variable express, and the methods of express are stored in the variable app.</span></span></p>

<p><span><span>(2)</span></span></p>

<p><span><span>Keep the server in a port of variable.</span></span></p>

<p><span><span>(3) </span></span></p>

<p><span><span>The app is express(), so using this method, listen, you can kill the server. </span></span></p>

<p><span><span>The first parameter enters the port number and the second variable enters the function to run after the server is set.</span></span></p>

<p><span><span>We’ve installed the 8080 port server and then used console.log() to output SERVER ON PORT: 8080, and we used the string literal ′′.</span></span></p>

<p><span><span>Enter the terminal as below and run index.js to key the server.</span></span></p>

```bash
node index.js
```

<figure class="alignCenter">
        <img alt="[Node.js] 1. build API Server - express — image 3" decoding="async" loading="lazy" src="/tistory/45/3.png"/>
</figure>

<p>You can see what’s going well. Node is a failure that requires to run the server again when modifying the file, so let’s install and use the nodemon module that reactivates the server every time it is stored.</p>

<p>Press Ctrl+C in the terminal to stop the server. This works on Windows and macOS.</p>

<p>Install the nodemon module.</p>

```bash
npm install --save-dev nodemon
#--save-dev를 사용하면 배포할 때 해당 모듈을 배포하지 않는다.
```

<figure class="alignCenter">
        <img alt="[Node.js] 1. build API Server - express — image 4" decoding="async" loading="lazy" src="/tistory/45/4.png"/>
</figure>

<p>Now we use nodemon to run index.js on the terminal, and let’s modify the pakage.json file to create a command word.</p>

```bash
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    #npm start -> nodemon index.js
    "start": "nodemon index.js"
  },
```

<p>After the composition ends, enter npm start in the terminal and enter the server.</p>

```bash
npm start
```

<figure class="alignCenter">
        <img alt="[Node.js] 1. build API Server - express — image 5" decoding="async" loading="lazy" src="/tistory/45/5.png"/>
</figure>

<p>Now, every time you modify and save the file, nodemon runs the server.</p>
