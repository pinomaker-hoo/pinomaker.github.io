---
title: "Using React useCallback"
description: "UseCallback is a React Hook used for performance optimization, along with useMemo, and if useMemo was a link to memoize values, useCallback is a link to memoize functions."
pubDate: "2022-08-26T11:38:09+09:00"
category: "F.E/React"
tistoryId: 98
tags: ["JavaScript", "Development", "WEB", "js", "REACT", "Fronted", "REACTJS", "useCallback"]
---

<blockquote>Study and repair of data.<br/>https://www.daleseo.com/react-hooks-use-callback/</blockquote>

<h3><b>useCallback</b></h3>

<p>useCallback is a React Hook that uses to optimize performance, along with useMemo. <span>If you have a memoization, useCallback is the function. <span>for the memoization.</span></span></p>

<p><span><span>UseCallback receives two factors, the first factor is callback function, and the second factor is dependent ordered, and the function that passes to the first factor can be saved and used until the value in the dependent order is updated.</span></span></p>

<p>For example, the dj add() function is a and b that are added and returned after it is declared within the component function, which generates a new function every time the component becomes rendering.</p>

```javascript
const add = (a, b) => {
  return a + b
}
```

<p>However, using useCallback, even if the component is rendered, the values on which the function depends are not updated, the existing function continues to return.</p>

<p>If a and b are changed, the add function will be created again.</p>

```javascript
const add = useCallback(() => a + b), [a, b])
```

<p>However, every time the component is rendered, it’s new to announce functions that considering how quickly JavaScript runs in your browser, there’s no big problem with performance. Instead, using useCallback within the component to prevent the function from repeating and generating it is meaningless or sometimes damaged.</p>

<p>The function in JavaScript is a reference object, even if it is the same code, even if it is the same function, the reference comparison according to the memory address occurs and does not come out to be the same.</p>

```javascript
const add1 = () => a + b
const add2 = () => a + b
console.log(add1 === add2) //false
```

<p>These characteristics cause problems in the code below.</p>

<p>The getUser function is running every time that the function is changed, the problem is function, the component is rendered every time it is new and reference values are changed, which again useEffect is running and the user's state value is changing, and then the endless badness that is rendered again is repeated.</p>

```javascript
import React, { useState, useEffect } from "react"

function Profile({ userId }) {
  const [user, setUser] = useState(null)

  const getUser = () =>
    fetch("URL")
      .then((res) => res.json())
      .then(({ user }) => user)

  useEffect(() => {
    getUser().then((user) => setUser(user))
  }, [getUser])
}
```

<p>To solve these problems, when using useCallback(), even if the component is rendered, getUser does not run useEffect again to keep the reference values identical.</p>

```javascript
import React, { useState, useEffect } from "react"

function Profile({ userId }) {
  const [user, setUser] = useState(null)

  const getUser = useCallback(
    () =>
      fetch("URL")
        .then((res) => res.json())
        .then(({ user }) => user),
    [userId]
  )

  useEffect(() => {
    getUser().then((user) => setUser(user))
  }, [getUser])
}
```
