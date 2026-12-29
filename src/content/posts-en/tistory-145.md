---
title: "Mocking with MSW, Part 1: The Browser"
description: "This article will learn about how to Mocking backend API using MSW. If you actually get into the project, there may be API when I do frontend work, but many cases are not."
pubDate: "2023-09-23T11:11:20+09:00"
category: "F.E/React"
tistoryId: 145
tags: ["mock", "JavaScript", "REACT", "mocking", "msw", "typeScript", "mocks"]
---

<p>Let’s learn about how to Mocking Backend API using MSW. If I actually get into the project, there may be an API when I do front-end work, but many cases are not. Usually when doing a project, the task to configure an UI in front-end and the task to develop an API in back-end are going on at the same time in the task order, so when you configure an UI, you can’t receive data from the back-end because it is fake data, Fake data, which is used to create and use Dammy data. </p>

<p>Thus created damm data, if the API is completed, does not use it and receives data from the back end but does not simply use false damm data, but with a false API that can actually be called, you can configure your UI a bit more secure. </p>

<h3><b>Mock Service Worker</b></h3>

<p>MSW is an API Mocking Library that uses Service Worker to cross network calls, and an API Mocking Library that can easily create a false API that can cross network calls.</p>

<p>Relatively recently, using the web standard technology, the service worker can do additional tasks such as browsers' out-of-the-counter requests, monitoring responses in the middle or modifying caching. </p>

<p>The advantage of MSW compared to the existing Mocking library is that Mocking occurs in a real network unit, and it can make front-end codes not different from communicating with the real back-end API, and later easily replace them with the real back-end API.</p>

<p>It also has the advantage that it can be returned and used in a test runner like Jest, not only in the browser but also in the Node.js environment, which has the advantage of minimizing the code you need to create for API mocking and reducing resources. It also supports REST API and GraphQL.</p>

<h3><b>Use MSW to make Mocking simple.</b></h3>

<p>First, let’s add msw using yarn for development and automatically generate the basic code.</p>

```bash
# msw 설치
yarn add -D msw

# 기반 코드 생성
npx msw init public/ --save
```

<p><br/>MSW makes it easy to use the CLI provided by MSW in order to create a basic code for registering the service walker to operate through the Service Walker in the browser, and Public/Part must specify a folder that has static resources in the project.</p>

<p>After that, you need to write a handler code that responds to the implementation of a false API, and it doesn’t matter where you write, but it’s usually written in the mocks directory.</p>

```typescript
// src/mocks/handlers/todo/index.ts

// ** msw Imports
import { rest } from 'msw'
import { Todo } from './mock.todo'

// ** Fake Imports

const getTodo = (isError?: boolean) => {
  return rest.get('/todo', (_, res, ctx) => {
    if (isError) {
      return res(ctx.status(500))
    }

    return res(ctx.status(200), ctx.json(Todo))
  })
}

export const todoHandler = [getTodo()]
```

<p>The handler can use the rest provided by MSW to cross requests, and it can declare that any URL is an API that comes into any Method and write a code for it. In my case, the data to be returned separated from below.</p>

```typescript
// src/mocks/handlers/todo/mock.todo.ts

export const Todo = [
  {
    id: 1,
    text: '배고프다.',
  },
  {
    id: 2,
    text: '배고프다.',
  },
  {
    id: 3,
    text: '배고프다.',
  },
  {
    id: 4,
    text: '배고프다.',
  },
]
```

<p>handler has made the domain based on the basis, and manages the created handlers as one handler.</p>

```typescript
// src/mocks/handlers/index.ts

// ** Handler Imports
import { todoHandler } from './todo'

export const handlers = [...Object.values(todoHandler)]
```

<p>In the above, MSW said that it returns not only to the browser environment but also to the Node.js environment, which can be created according to the browser or server as below.</p>

```typescript
// src/mocks/index.ts

import { setupServer } from 'msw/node'
import { handlers } from './handlers'
import { setupWorker } from 'msw'

// nodejs용 
export const server = setupServer(...handlers)

// 브라우저용
export const worker = setupWorker(...handlers)
```

<p>Let’s first check the browsers. I created React with VITE, not CRA, and the main.tsx is the main file not index.tsx. In the test or prod environment, you don’t need to use mocking data, so it creates a code that runs MSW only in the development environment.</p>

```typescript
// main.tsx

// ** React Imports
import ReactDOM from 'react-dom/client'

// ** Router Imports
import { BrowserRouter } from 'react-router-dom'

// ** Components Imports
import App from './App'

// ** Style Imports
import '@/style/global.css'

import { worker } from './mocks'

if (process.env.NODE_ENV === 'development') {
  worker.start()
}

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement)

root.render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
)
```

<p>Now let’s try the code that draw a simple list to the UI using the MSW false API we created.</p>

```typescript
// ** React Imports
import { Fragment, useEffect, useState } from 'react'

// ** Type Imports
import type { Todo } from './types/todo'

const App = () => {
  const [todo, setTodo] = useState<Todo[]>([])

  useEffect(() => {
    fetch('/todo').then(async (response) => {
      const body = await response.json()
      setTodo(body)
    })
  }, [])

  return (
    <Fragment>
      <h1>MSW TEST</h1>
      {todo.map((item) => (
        <li key={item.id}>{item.text}</li>
      ))}
    </Fragment>
  )
}

export default App
```

<p>If you see that code, it is a code that uses fetch to request data to the backend and receives it, but there is no real API but MSW passes through that API and delivers the data we have set up in response.</p>

<figure class="alignCenter">
        <img alt="Mocking with MSW(1) - Brower — Image 1" decoding="async" height="399" loading="lazy" src="/tistory/145/1.png" width="600"/>
</figure>

<p>If you see the network tab, there is no real backend but you can check that the data we set in the handler will be responded as it is from the real backend and you can see that the UI below will be implemented without backend.</p>

<figure class="alignCenter">
        <img alt="Mocking with MSW(1) - Brower — Image 2" decoding="async" loading="lazy" src="/tistory/145/2.png"/>
</figure>
