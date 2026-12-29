---
title: "Managing Inputs in React"
description: "Learn how to manage the INPUT in which users can enter data in React."
pubDate: "2022-08-21T11:09:10+09:00"
category: "F.E/React"
tistoryId: 87
---

<p>Learn how to manage the INPUT in which users can enter data in React.</p>

<p>Use the useState to manage one input and manage several.</p>

<h3><b>1. Manage 1 input.</b></h3>

<p>Connect and manage the set function of the input tag onChange and useState.</p>

<p>OnChange is one of the events, running every time there is a change.</p>

<p>Therefore, every time there is a change in INPUT, that is, every time the user enters INPUT, the value is stored in text.</p>

```javascript
import { useState } from 'react'

export default function App() {
  const [text, setText] = useState() // text 상태 관리
  
  const onChange = (event) => setText(event.target.value) // 변화가 일어날 때 마다, 이벤트 대상의 값을 text에 저장
  
  const onReset = () => setText('') // text 초기화
  return (
    <div>
      <input onChange={onChange} value={text} />
      <button onClick={onReset}>RESET</button>
      <h1>{text}</h1>
    </div>
  )
}
```

<figure class="alignLeft">
        <img alt="[React] Manage INPUT. — Image 1" decoding="async" height="169" loading="lazy" src="/tistory/87/1.png" width="400"/>
</figure>

<h3><b>2. Manage multiple input.</b></h3>

<p>When managing multiple INPUTs, you can use multiple useState, but one useState can be managed as an object and managed at once.</p>

<p>When this is done, when onChage is created, it extractes the name not only value of input and saves it into the object as key, value.<b></b></p>

```javascript
import { useState } from 'react'

export default function App() {
  // 한 개의 상태지만 객체를 이용해 하나로 관리
  const [user, setUser] = useState({
    name: '',
    age: 0,
  })

  const { name, age } = user // name, age를 비구조화 할당으로 선언
  
  // 어떤 이벤트에 연결되어있는 지를 추출하여 상태 관리
  const onChange = (event) => {
    const { value, name } = event.target // 이벤트 대상의 값 뿐만 아닌 name도 추출
    // 이벤트 name과 value로 매칭해 객체 관리
    setUser({
      ...user,
      [name]: value,
    })
  }

  const onReset = () => {
    setUser({
      name: '',
      age: '',
    })
  }
  return (
    <div>
      <input name="name" type="text" onChange={onChange} value={name} />
      <input name="age" type="number" onChange={onChange} value={age} />
      <button onClick={onReset}>RESET</button>
      <h1>이름 : {name}</h1>
      <h1>나이 : {age}</h1>
    </div>
  )
}
```

<figure class="alignLeft">
        <img alt="[React] Manage the INPUT. — Image 2" decoding="async" loading="lazy" src="/tistory/87/2.png" width="400"/>
</figure>
