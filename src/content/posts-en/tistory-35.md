---
title: "Building a To-Do List with React and map"
description: "[React] Use Map to do List"
pubDate: "2022-05-08T11:31:30+09:00"
category: "F.E/React"
tistoryId: 35
---

<blockquote>Use of function.<br/>- Map<br/>- useState</blockquote>

```javascript
//App.js

import { useState } from "react"

function App() {
  //input 입력 값 관리
  const [toDo, setToDo] = useState("")
  
  //To do List 상태 관리
  const [toDos, setToDos] = useState([])
  
  //BtnClick Event
  const onSubmit = (e) => {
    e.preventDefault()
    
    //input 입력 값이 빈 값이면 다시 돌려보냄
    if (toDo === "") {
      return
    }
    
    //입력 값을 현재 배열과 더해 새로운 배열을 생성
    setToDos((current) => [...current, toDo])
    
    //입력 값 초기화
    setToDo("")
  }
  console.log(toDos)
  return (
    <div>
      <h1>My To Dos({toDos.length})</h1>
      <form onSubmit={onSubmit}>
        <input
          value={toDo}
          onChange={(e) => setToDo(e.target.value)}
          type="text"
          placeholder="Write ur to do"
        />
        <button>Add to do</button>
        <br />
      </form>
      <ul>
        {toDos.map((item) => (
          <li>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
```
