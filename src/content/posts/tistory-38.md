---
title: "[React] react-router-dom 사용하기"
description: "npm 혹은 yarn 등의 패키지 모듈을 이용하여 react-router-dom 모듈을 설치한다."
pubDate: "2022-05-09T16:56:58+09:00"
category: "F.E/React"
tistoryId: 38
---

<h4>01. react-router-dom 설치하기</h4>

<p>npm 혹은 yarn 등의 패키지 모듈을 이용하여 react-router-dom 모듈을 설치한다.</p>

```bash
#npm
npm install react-router-dom

#yarn
yarn add react-router-dom
```

<h4>02. BrowserRouter</h4>

<p>react-router-dom에서 라우터를 사용하기 위해서는 BrowserRouter 기능을 사용해야한다.</p>

<p>index.js의 &lt;App /&gt; Tag를 아래와 같이 감싸주도록 하자.</p>

<p><span>src/index.js</span></p>

```javascript
//index.js

import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App"

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
```

<h4>03. Routes, Route</h4>

<p>라우터를 해주는 Route Tag를 Routes Tag 감싸준다.</p>

<p>속성 값으로는 path와 element로 각각 현재의 경로에 접속이 되면 해당 element(컴포넌트)를 빌드해준다.</p>

<p><span>src/app.js</span></p>

```javascript
//app.js

import { Route, Routes } from "react-router-dom";
import Goodbye from "./components/Goodbye";
import Hello from "./components/Hello";
import Main from "./components/Main";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Main />}/>
      <Route path="/hello" element={<Hello />}/>
      <Route path="/goodbye" element={<Goodbye />}/>
    </Routes>
  )
}
```

<p><span>src/components/Main.js</span></p>

```javascript
//Main.js

export default function Main () {
    return <h1>Welcome</h1>
}
```

<p><span>src/components/Hello.js</span></p>

```javascript
//Hello.js

export default function Hello () {
    return <h1>Hello world</h1>
}
```

<p><span>src/components/Goodbye.js</span></p>

```javascript
//Goodbye.js

export default function Goodbye () {
    return <h1>Good Bye</h1>
}
```

<p>위의 코드를 보면 각각 아래와 같이 빌드 된다.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>path</td>
<td>element(component)</td>
<td>내용</td>
</tr>
<tr>
<td>"/"</td>
<td>Main.js</td>
<td>Welcome</td>
</tr>
<tr>
<td>"/Hello"</td>
<td>Hello.js</td>
<td>Hello world</td>
</tr>
<tr>
<td>"/Goodbye"</td>
<td>Goodbye.js</td>
<td>Good Bye</td>
</tr>
</tbody>
</table></div>

<h4>04. Link</h4>

<p>이제 어느 경로로 접근 했을 때 원하는 컴포넌트를 빌드가 가능해졌다.</p>

<p>하지만 그 경로에 접근하는 것은 아직 배우지 못 했는 데, html의 a Tag와 같은 역할을 하는 것이 Link이다.</p>

<p>Link Tag는 속성으로 To를 가지며, 클릭 했을 때 원하는 path로 지정해준다.</p>

<p>다른 파일은 그대로이며, App.js만 수정한다.</p>

<p><span>src/App.js</span></p>

```javascript
//App.js

import { Link, Route, Routes } from "react-router-dom";
import Goodbye from "./components/Goodbye";
import Hello from "./components/Hello";
import Main from "./components/Main";

export default function App() {
  return (
    <div>
      <ul>
        <Link to={"/"}><li>Home</li></Link>
        <Link to={"/hello"}><li>Hello</li></Link>
        <Link to={"/goodbye"}><li>GoodBye</li></Link>
      </ul>
      <Routes>
        <Route path="/" element={<Main />}/>
        <Route path="/hello" element={<Hello />}/>
        <Route path="/goodbye" element={<Goodbye />}/>
      </Routes>
    </div>
  )
}
```

<p>위와 같은 코드를 짜면 아래의 Home, Hello, GoodBye를 각각 클릭 했을 때, 지정한 경로로 이동하게 된다.</p>

<figure class="alignLeft">
        <img alt="[React] react-router-dom 사용하기 — 이미지 1" decoding="async" height="224" loading="lazy" src="/tistory/38/1.png" width="300"/>
</figure>
