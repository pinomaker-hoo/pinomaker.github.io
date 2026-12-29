---
title: "Using React useMemo"
description: "useMemo is a representative Hook of React, which can optimize the performance of components, Memo means Memoization."
pubDate: "2022-08-26T10:29:09+09:00"
category: "F.E/React"
tistoryId: 97
tags: ["JavaScript", "REACT", "useMemo", "React hook"]
---

<h3><b>useMemo</b></h3>

<p>useMemo is a representative Hook of React, which can optimize the performance of components, Memo means Memoization.</p>

<p><span>Memoization means a programming technique that keeps the result value of the existing performed calculations somewhere and reuse when the same input comes into.</span></p>

<p>The functional component of the React is rendering -&gt; Component function calls, and all internal variables are initialized in order, as the value of the variable item is always initialized in the example below, the itemValue function is always re-called. Now it’s a light function, but if it’s a heavy function, continuing to call the function again is very inefficient.</p>

```javascript
function Component(){
  const value = itemValue()
  return <h1>{value}</h1>
}

function itemValue(){
  return 1
}
```

<p>If you are using useMemo, you will have the order to reuse the Rendering -&gt; Component function call, Memoize function, and it will allow you to extract and reuse the previously calculated values from memory without having to continue calling itemValue().</p>

<p>useMemo receives two factors, the first factor receives callback function and the second factor receives dependence order. Only when the dependence layout is updated, callback function again and update the Memoized value. If the empty layout enters, it will run only when the component is first mounted.</p>

```javascript
const value = useMemo(() => {
    return itemValue();
},[item])
```

<p>The point of attention is that it should only be used when necessary. Because it is consumption and storage of memory to recycle values, using unnecessary values, performance may rather be bad.</p>
