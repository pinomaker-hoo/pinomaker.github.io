---
title: "Using a useInput Hook in React"
description: "Create a function called useInput instead of using the existing useState to manage input status."
pubDate: "2022-08-10T11:12:37+09:00"
category: "F.E/React"
tistoryId: 75
---

<p>Create a function called useInput instead of using the existing useState to manage input status.</p>

```javascript
import { useState } from "react"

const useInput = (init) => {
  const [item, setItem] = useState(init)
  onchange = (event) => {
    setItem(event.target.value)
  }
  return { item, onchange }
}

export default function Counter() {
  const name = useInput()
  return (
    <div>
      <h1>Enter Your Name</h1>
      <input {...name}/>
      <h2>Name : {name.item}</h2>
    </div>
  )
}
```
