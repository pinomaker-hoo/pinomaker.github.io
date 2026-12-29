---
title: "[React] 함수형 컴포넌트에서 props 사용하기."
description: "컴포넌트를 빌드할 때, 컴포넌트를 생성하는 함수의 매개 변수로 전달이 가능한 기능"
pubDate: "2022-05-05T20:22:28+09:00"
category: "F.E/React"
tistoryId: 30
---

<h3>props란?</h3>

<p>컴포넌트를 빌드할 때, 컴포넌트를 생성하는 함수의 매개 변수로 전달이 가능한 기능</p>

<p>아래의 코드는 input tag의 상태를 useState로 관리하여 그 값을 Btn 컴포넌트 props에 넘겨주는 코드 입니다.</p>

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
        //props를 매개변수로 받는 Btn
        function Btn(props) {
            return(
                //props.name을 출력
                <button>{props.name}</button>
            )
        }

        function App () {
            //useState
            const [value,setValue] = React.useState("PINO")       
            return(
                <div>
                    <h1>Fuction props 활용</h1>
                    <br />
                    <input type="text" onChange = {(e) => setValue(e.target.value)}/>
                    <br />
                    <Btn name = {value}/>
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
        //props를 매개변수로 받는 Btn
        function Btn(props) {
            return(
                //props.name을 출력
                <button>{props.name}</button>
            )
        }

        function App () {
            //useState
            const [value,setValue] = React.useState("PINO")       
            return(
                <div>
                    <h1>Fuction props 활용</h1>
                    <br />
                    <input type="text" onChange = {(e) => setValue(e.target.value)}/>
                    <br />
                    <Btn name = {value}/>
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

<h4>props에 넘길 수 있는 값</h4>

<p>props에는 일반적으로 데이터를 넘기지만, 함수 등 다양한 값을 넘길 수 있다.</p>

```javascript
const Test = ({name, click}) => {
	return(
    	<button onClick={click}>{name}</button>
    )
}

const App = () => {
	
    const onClick = () => {
    	window.alert("Click Success")
    }

	return(
    	<Test name = "PINO" click = {onClick} />
    )
}
```
