---
title: "Using Props in React Function Components"
description: "When building a component, the function that can be transmitted to the parameters of the function that generates a component"
pubDate: "2022-05-05T20:22:28+09:00"
category: "F.E/React"
tistoryId: 30
---

<h3>the props?</h3>

<p>When building a component, the function that can be transmitted to the parameters of the function that generates a component</p>

<p>The code below is the code that manages the status of the input tag with useState to transfer its value to the Btn component props.</p>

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

<h4>The price can be transferred to the props.</h4>

<p>Props generally exceed data, but functions can exceed different values.</p>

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
