---
title: "[React] useState 사용하기."
description: "useState는 함수형 컴포넌트에서 상태를 관리할 수 있게 해주는 React Hook이다."
pubDate: "2022-08-10T10:58:49+09:00"
category: "F.E/React"
tistoryId: 74
---

<h3>useState</h3>

<p>useState는 함수형 컴포넌트에서 상태를 관리할 수 있게 해주는 React Hook이다.</p>

<p>useState는 react로부터 import를 하여 사용할 수 있다.</p>

<p>const [상태, 상태변경 함수] = useState(초기값)의 형태로 작성을 하게 된다.</p>

```javascript
import {useState} from "react"

const [item, setItem] = useState()

const [상태, 상태변경 함수] = useState(초기값)
```

<h4>useState 비동기 처리</h4>

<p>useState의 setState가 비동기로 작동하기에, 가끔 문제가 있을 수도 있다.</p>

<p>그 때는 useState setState를 함수를 이용한다.</p>

```javascript
const [item, setItem] = useState()

// 기존
setItem(1)

// 비동기 처리
setItem(() => 1)
```

<hr/>

<h3>useState를 사용하여, 카운트 컴포넌트를 제작해보자.</h3>

<h4>설계도</h4>

<ol>
<li>증가 버튼과 감소 버튼이 있고, 숫자가 있다.</li>
<li>증가 버튼을 누르면 숫자가 1씩 증가</li>
<li>감소 버튼을 누르면 숫자가 1씩 감소</li>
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
