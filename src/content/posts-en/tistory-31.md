---
title: "Checking React Prop Types with prop-types"
description: "React does not do type testing when it passes the parameters to the props."
pubDate: "2022-05-05T20:35:59+09:00"
category: "F.E/React"
tistoryId: 31
---

<h4>Types of React Props</h4>

<p>React does not do type testing when it passes the parameters to the props. </p>

<p>I want to be transferred to the number format, but if String is transferred, it's not a problem.</p>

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

<p>When the above case occurs, use PropsTypes to clarify the type a bit more.</p>

```bash
//prop-types 모듈을 설치한다.

npm install prop-types
```

<h4>How to use Proptypes</h4>

<p>Using &lt;Age age = "3" /&gt; now causes a type mismatch.</p>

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
