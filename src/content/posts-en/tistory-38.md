---
title: "Using react-router-dom"
description: "Use the package modules like npm or yarn to install the react-router-dom module."
pubDate: "2022-05-09T16:56:58+09:00"
category: "F.E/React"
tistoryId: 38
---

<h4>01. Install the react-router-dom</h4>

<p>Use the package modules like npm or yarn to install the react-router-dom module.</p>

```bash
#npm
npm install react-router-dom

#yarn
yarn add react-router-dom
```

<h4>02. BrowserRouter</h4>

<p>To use the router in react-router-dom, you need to use the BrowserRouter feature.</p>

<p>Enter the index.js &lt;App /&gt; tag below.</p>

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

<p>Routes Tag to the router.</p>

<p>The property value is the path and element each when connected to the current path, builds the element (component).</p>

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

<p>If you see the code above, each builds down.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>path</td>
<td>element(component)</td>
<td>and be</td>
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

<p>Now, when you have accessed any route, the component that you want is built.</p>

<p>But to access that path is not yet learned, as a tag in html is link to play the role.</p>

<p>Link Tag has the property To, and when you click it specifies the path you want.</p>

<p>The other files are the same, and only App.js can be modified.</p>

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

<p>If you print the code above, each click on Home, Hello and GoodBye below, you will go to the specified path.</p>

<figure class="alignLeft">
        <img alt="[React] react-router-dom use — image 1" decoding="async" height="224" loading="lazy" src="/tistory/38/1.png" width="300"/>
</figure>
