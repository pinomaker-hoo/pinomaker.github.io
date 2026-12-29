---
title: "Using React useState"
description: "useState is a React Hook that allows you to manage the state in functional components."
pubDate: "2022-08-10T10:58:49+09:00"
category: "F.E/React"
tistoryId: 74
---

<h3>useState</h3>

<p>useState is a React Hook that allows you to manage the state in functional components.</p>

<p>UseState can be used by import from react.</p>

<p>const [state, state change function] = useState (initial value) form.</p>

```javascript
import {useState} from "react"

const [item, setItem] = useState()

const [상태, 상태변경 함수] = useState(초기값)
```

<h4>UseState Processing</h4>

<p>When useState’s setState works on a non-motion, sometimes there may be problems.</p>

<p>Then use the useState setState.</p>

```javascript
const [item, setItem] = useState()

// 기존
setItem(1)

// 비동기 처리
setItem(() => 1)
```

<hr/>

<h3>Use useState, let’s try to create a count component.</h3>

<h4>The design</h4>

<ol>
<li>There are increasing buttons and reducing buttons, there are numbers.</li>
<li>Press the increase button, the number increases by 1.</li>
<li>Press the drop button to reduce the number by one.</li>
</ol>

```html
<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>React Start</title>
    <script
      crossorigin
      src="https://unpkg.com/react@17/umd/react.production.min.js"
    ></script>
    <script
      crossorigin
      src="https://unpkg.com/react-dom@17/umd/react-dom.production.min.js"
    ></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  </head>
  <body>
    <!--기본 div root 생성-->
    <div id="root"></div>

    <script type="text/babel">
      //Counter 컴포넌트 생성
      const Counter = () => {
        //useState 사용하여, 변수 및 Setter 생성
        const [count, setCount] = React.useState(0); //count의 기본 값 0
        const increase = () => setCount((current) => current + 1);
        const decrease = () => setCount((current) => current - 1);

        //JSX Return
        return (
          <div>
            <button onClick={increase}>+</button>
            <button onClick={decrease}>-</button>
            <h1>Total : {count}</h1>
          </div>
        );
      };

      //ReactDom을 이용하여, root Div에 Counter Render
      ReactDOM.render(<Counter />, document.getElementById("root"));
    </script>
  </body>
</html>
```

```javascript
import { useState } from "react";

export default function Counter() {
  //useState 사용하여, 변수 및 Setter 생성
  const [count, setCount] = useState(0) //count의 기본 값 0

  //현재 값에서 1을 추가
  const increase = () => setCount((current) => current + 1)

  //현재 값에서 1을 추가
  const decrease = () => setCount((current) => current - 1)

  return (
    <div>
      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
      <h1>Total : {count}</h1>
    </div>
  )
}
```
