---
title: "[React] 컴포넌트의 타입 관리, prop-types"
description: "React는 props에 매개 변수를 넘길 때 타입 검사를 하지 않는다."
pubDate: "2022-05-05T20:35:59+09:00"
category: "F.E/React"
tistoryId: 31
---

<h4>React props의 타입 문제</h4>

<p>React는 props에 매개 변수를 넘길 때 타입 검사를 하지 않는다. </p>

<p>나는 Number 자료형으로 넘겨 받고 싶지만, 만약 String이 넘겨와도 문제가 되지 않는다</p>

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!--react cdn-->
    <script crossorigin src="https://unpkg.com/react@17/umd/react.production.min.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@17/umd/react-dom.production.min.js"></script>
    <!--babel cdn-->
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <title>Document</title>
</head>
<body>
    <div id="root"></div>
    <script type="text/babel">
        const Age = (props) => {
            return <h1>{props.age}</h1>
        }

        const App = () => {
            return(
                <div>
                <Age age = {3} />
                <Age age = "3" />
                </div>
            )
        }
        //ReactDom을 이용하여, root Div에 App Render
        ReactDOM.render(
           <App />, document.getElementById("root")
        )

    </script>
</body>
</html>
```

```javascript
const Age = (props) => {
    return <h1>{props.age}</h1>
}

const App = () => {
    return(
        <div>
        <Age age = {3} />
        <Age age = "3" />
        </div>
    )
}
```

<p>위와 같은 경우가 생기기에, 좀 더 타입을 명확히 해주기 위해서 PropsTypes 기능을 사용한다.</p>

```bash
//prop-types 모듈을 설치한다.

npm install prop-types
```

<h4>Proptypes 사용 방법</h4>

<p>이제 &lt;Age age = "3" /&gt;을 사용하게 되면 타입이 맞지 않아 문제가 된다.</p>

```bash
const Age = (props) => {
    return <h1>{props.age}</h1>
}

Age.propTypes = {
	age : PropTypes.string
}

const App = () => {
    return(
        <div>
            <Age age = {3} />
            <Age age = "3" />
        </div>
    )
}
```
