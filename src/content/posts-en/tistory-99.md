---
title: "Understanding React useReducer"
description: "We used useState() when managing any state, but useState() is made inside the component, so there was a difficulty when transmitting status from A component to B component."
pubDate: "2022-08-26T12:05:09+09:00"
category: "F.E/React"
tistoryId: 99
tags: ["JavaScript", "Development", "WEB", "js", "REACT", "Fronted", "Reducer", "React hook", "useReducer"]
---

<p>When we manage any state, we have used useState(), but useState() is made inside the component. There was also a difficulty in transmitting the state from component A to component B.</p>

<p>The way to solve this is useReducer. UseReducer can separate the state update logic of components from components, and it can be written outside of components or created, called and used in other files.</p>

<p><span>In useReducer, the reducer is a function that receives current state and action objects as parameters and returns new state.</span></p>

<p><span>The state returning from the reducer will soon become a new state that the component will have. Here action has information to update the status, and it is mainly used as an object with type values but there are no rules that must be followed.</span></p>

```javascript
function reducer(state, action) {
  /**
  * 새로운 상태를 만드는 로직
  * 그 후 새로운 상태를 만들어서 반환
  */
  return nextState;
}
```

<p><span>If you see the code below, </span>action<span><span> The form of the object can be seen as free. There is a habit of typing values mainly using big letters and - but it doesn't necessarily need to follow.</span></span></p>

```javascript
// 카운터에 1을 증가하는 action
{
  type: 'INCREMENT'
}
// 카운터에 1을 감소하는 action
{
  type: 'DECREMENT'
}
// input 값을 바꾸는 액션
{
  type: 'CHANGE_INPUT',
  key: 'name',
  value: 'pino'
}
```

<p>Let’s see how to use the reducer.</p>

```javascript
const [state, dispatch] = useReducer(reducer, initialState)
```

<p>UseReducer is used as the above, state is the state we can use in the component, and dispatch is the function that generates action, which will be used as below.</p>

```javascript
dispatch({ type: 'INCREMENT' })
```

<p>The first factor in useReducer is the reducer function, and the second is the initial state.</p>

<p>Let’s try to make an example of the component that increases numbers, reduces.</p>

<p>The example below is the number increases by pressing the increase button, and the number decreases by pressing the reduction button, and once using useState to manage the numbers.</p>

```javascript
import React, { useState } from 'react'

export default function Counter() {
  const [number, setNumber] = useState(0)

  const onIncrease = () => {
    setNumber(current => current + 1)
  }

  const onDecrease = () => {
    setNumber(current => current - 1)
  }
  
  return (
    <div>
      <h1>{number}</h1>
      <button onClick={onIncrease}>증가</button>
      <button onClick={onDecrease}>감소</button>
    </div>
  )
}
```

<p>The code below is an example of managing the status using useReducer, not useState.</p>

<p>First create the reducer function, if the action type is "INCREMENT", you will increase the status 1; if it is "DECREMENT", you will reduce the status 1 and make it returned, and useReducer to manage the status using the reducer generated within the component.</p>

```javascript
import React, { useReducer } from 'react'

const reducer = (state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return state + 1
    case 'DECREMENT':
      return state - 1
    default:
      return state
  }
}

export default function Counter() {
  const [number, dispatch] = useReducer(reducer, 0)

  const onIncrease = () => {
    dispatch({ type: 'INCREMENT' })
  }

  const onDecrease = () => {
    dispatch({ type: 'DECREMENT' })
  }

  return (
    <div>
      <h1>{number}</h1>
      <button onClick={onIncrease}>증가</button>
      <button onClick={onDecrease}>감소</button>
    </div>
  )
}
```
