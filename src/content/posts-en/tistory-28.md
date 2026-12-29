---
title: "Building a Super Converter in React"
description: "[React] Super Converter"
pubDate: "2022-05-05T16:21:47+09:00"
category: "F.E/React"
tistoryId: 28
---

<h4>1. Functional implementation</h4>

<p>1. Time – Minutes</p>

<p>2. Km &lt;-&gt; Meter</p>

```html
<!DOCTYPE html>
<html lang="ko">
    <head>
        <meta charset="UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>React Start</title>
        <!--react cdn-->
        <script crossorigin src="https://unpkg.com/react@17/umd/react.production.min.js"></script>
        <script crossorigin src="https://unpkg.com/react-dom@17/umd/react-dom.production.min.js"></script>
        <!--babel cdn-->
        <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    </head>
    <body>
        <!--기본 div root 생성-->
        <div id="root"></div>
        <script type="text/babel">
            function SecondToHours() {

                const [amount, setAmount] = React.useState(0)
                const [fliped, setFliped] = React.useState(false)

                const reset = (e) => {
                    setAmount(0)
                }

                const Flip = (e) => {
                    setFliped((current) => !current)
                    reset()
                }

                return(
                    <div>
                        <h1>Time Converter</h1>
                        <input disabled = {fliped === true} type="number" value = {fliped ? amount*60 : amount} onChange = {(e)=>setAmount(e.target.value)} />
                        <br />
                        <input disabled = {fliped === false} type="number" value={fliped ? amount : Math.round(amount/60)} onChange = {(e)=>setAmount(e.target.value)} />
                        <br/>
                        <button onClick = {reset}>RESET</button>
                        <button onClick = {Flip}>{fliped ? "Hour To Minutes" : "Minutes To Hour"}</button>
                    </div>
                )
            }
            function KmToMeter() {

                const [amount, setAmount] = React.useState(0)
                const [fliped, setFliped] = React.useState(false)

                const reset = (e) => {
                    setAmount(0)
                }

                const Flip = (e) => {
                    setFliped((current) => !current)
                    reset()
                }

                return(
                    <div>
                        <h1>Distance Converter</h1>
                        <input disabled = {fliped === true} type="number" value = {fliped ? amount*1000 : amount} onChange = {(e)=>setAmount(e.target.value)} />
                        <br />
                        <input disabled = {fliped === false} type="number" value={fliped ? amount : Math.round(amount/1000)} onChange = {(e)=>setAmount(e.target.value)} />
                        <br/>
                        <button onClick = {reset}>RESET</button>
                        <button onClick = {Flip}>{fliped ? "Meter To Km" : "Km To Meter"}</button>
                    </div>
                )
            }
            function App () {
                const [index, setIndex] = React.useState(0)
                
                const onSelect = (e) => {
                    setIndex(e.target.value)
                }

                return(
                    <div>
                        <h1>SUPER CONVERTER</h1>
                        <select value={index} onChange={onSelect}>
                            <option value="0">Select ur Unit</option>
                            <option value="1">SecondToHours</option>
                            <option value="2">KmToMeter</option>
                        </select>
                        <hr />
                        {index === "0" ? <h3>Select ur Unit</h3> : null }
                        {index === "1" ? <SecondToHours /> : null }  
                        {index === "2" ? <KmToMeter /> : null }  
                    </div>
                )
            }
            //ReactDom을 이용하여, root Div에 Counter Render
            ReactDOM.render(
                <App />, document.getElementById("root")
            )
        </script>
        </body>
</html>
```

```html
<!DOCTYPE html>
<html lang="ko">
    <head>
        <meta charset="UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>React Start</title>
        <!--react cdn-->
        <script crossorigin src="https://unpkg.com/react@17/umd/react.production.min.js"></script>
        <script crossorigin src="https://unpkg.com/react-dom@17/umd/react-dom.production.min.js"></script>
        <!--babel cdn-->
        <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    </head>
    <body>
        <!--기본 div root 생성-->
        <div id="root"></div>
        <script type="text/babel">
            function SecondToHours() {

                const [amount, setAmount] = React.useState(0)
                const [fliped, setFliped] = React.useState(false)

                const reset = (e) => {
                    setAmount(0)
                }

                const Flip = (e) => {
                    setFliped((current) => !current)
                    reset()
                }

                return(
                    <div>
                        <h1>Time Converter</h1>
                        <input disabled = {fliped === true} type="number" value = {fliped ? amount*60 : amount} onChange = {(e)=>setAmount(e.target.value)} />
                        <br />
                        <input disabled = {fliped === false} type="number" value={fliped ? amount : Math.round(amount/60)} onChange = {(e)=>setAmount(e.target.value)} />
                        <br/>
                        <button onClick = {reset}>RESET</button>
                        <button onClick = {Flip}>{fliped ? "Hour To Minutes" : "Minutes To Hour"}</button>
                    </div>
                )
            }
            function KmToMeter() {

                const [amount, setAmount] = React.useState(0)
                const [fliped, setFliped] = React.useState(false)

                const reset = (e) => {
                    setAmount(0)
                }

                const Flip = (e) => {
                    setFliped((current) => !current)
                    reset()
                }

                return(
                    <div>
                        <h1>Distance Converter</h1>
                        <input disabled = {fliped === true} type="number" value = {fliped ? amount*1000 : amount} onChange = {(e)=>setAmount(e.target.value)} />
                        <br />
                        <input disabled = {fliped === false} type="number" value={fliped ? amount : Math.round(amount/1000)} onChange = {(e)=>setAmount(e.target.value)} />
                        <br/>
                        <button onClick = {reset}>RESET</button>
                        <button onClick = {Flip}>{fliped ? "Meter To Km" : "Km To Meter"}</button>
                    </div>
                )
            }
            function App () {
                const [index, setIndex] = React.useState(0)
                
                const onSelect = (e) => {
                    setIndex(e.target.value)
                }

                return(
                    <div>
                        <h1>SUPER CONVERTER</h1>
                        <select value={index} onChange={onSelect}>
                            <option value="0">Select ur Unit</option>
                            <option value="1">SecondToHours</option>
                            <option value="2">KmToMeter</option>
                        </select>
                        <hr />
                        {index === "0" ? <h3>Select ur Unit</h3> : null }
                        {index === "1" ? <SecondToHours /> : null }  
                        {index === "2" ? <KmToMeter /> : null }  
                    </div>
                )
            }
            //ReactDom을 이용하여, root Div에 Counter Render
            ReactDOM.render(
                <App />, document.getElementById("root")
            )
        </script>
        </body>
</html>
```
