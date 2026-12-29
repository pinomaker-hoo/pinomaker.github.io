---
title: "Using React useEffect"
description: "useEffect is a key that will run every time the component is built, and every time it is updated."
pubDate: "2022-05-08T10:54:29+09:00"
category: "F.E/React"
tistoryId: 34
---

<p>useEffect is a key that will run every time the component is built, and every time it is updated.</p>

```javascript
export default function Count () {
	const [count, setCount] = useState()
    
    console.log("Count On")
    
	return <button onClick={()=> setCount((current) => current + 1}>{count}</button>
}
```

<p>Once you write the code above, each time the status of count changes, React refreshs the component, and console.log (“Count On”) continues to be recorded.</p>

<p>However, we will useEffect to run only once that component is built.</p>

```javascript
import { useEffect } from 'react'

export default function Count () {
	const [count, setCount] = useState()
    
    useEffect(() => {
    	console.log("Count On")
    }, [])
    
    
	return <button onClick={()=> setCount((current) => current + 1}>{count}</button>
}
```

<p>When you write the code as above, you will run console.log ("Count On") only once the Count component is built.</p>

<p>If you write as reference below, it is possible to write the code when the component was built and when it disappeared.</p>

```javascript
import { useEffect } from 'react'

export default function Count () {
	const [count, setCount] = useState()
    
    useEffect(() => {
    	//컴포넌트가 생길 때
    	console.log("Count On")
        //컴포넌트가 없어질 때
    	return () => {
        	console.log("Count Out")
        }
    }, [])
    
    
	return <button onClick={()=> setCount((current) => current + 1}>{count}</button>
}
```

<p>If you write the code, if there is a code that you want to run every time one state changes, write it as below.</p>

```javascript
import { useEffect } from 'react'

export default function Count () {
	const [count, setCount] = useState()
    
    useEffect(() => {
    	console.log("Count On")
    }, [count])
    
    
	return <button onClick={()=> setCount((current) => current + 1}>{count}</button>
}
```

<p>When the state variable is placed in the useEffect settings section, useEffect will run every time that state changes.</p>
