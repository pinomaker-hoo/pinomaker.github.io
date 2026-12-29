---
title: "JWT Authentication in React with Cookies and Axios"
description: "Today we will use axios and cookies to implement JWT with React."
pubDate: "2022-09-08T00:27:11+09:00"
category: "F.E/React"
tistoryId: 110
---

<p>Today we will use axios and cookies to implement JWT with React.</p>

<p>The order is like the image below.</p>

<p>1. Requested by Rooney.</p>

<p>2. AccessToken Reply</p>

<p>3. Save AccessToken in a cookie</p>

<p>4. When sending an API request, enter and send AccessToken to the Header.</p>

<p>5. The server responds after authentication using the Header’s AccessToken.</p>

<figure class="alignCenter">
        <img alt="[React] Use Cookie + JWT + axios to verify JWT. — Image 1" decoding="async" height="478" loading="lazy" src="/tistory/110/1.png" width="500"/>
</figure>

<figure class="alignLeft">
        <img alt="" decoding="async" loading="lazy" src="/tistory/110/2.png"/>
    <figcaption>Vite React Tree</figcaption>
</figure>

<p>First, create the cookie-related functionality in Cookie.tsx.</p>

<p>Using the react-cookie module to modulate cookies to create, view and delete functions to make them easy to use in other components.</p>

<ol>
<li>setCookie: receiving keys and values to create and store new cookies.</li>
<li>getCookie: receives the key and returns the value.</li>
<li>RemoveCookie: Take the key and delete the relevant cookies.</li>
</ol>

<p>When logging in, save the AccessToken responded with setCookie and when sending an API request, getCookie to Header to include AccessToken in the request message.</p>

<p>When log-out, you will removeCookie to delete the existing cookies.</p>

<h4><b>[src/common/Cookie.tsx]</b></h4>

```javascript
import { Cookies } from 'react-cookie'

const cookies = new Cookies()

/** Key, Value를 받아 Cookie 생성 후 저장
 * @param {string} name
 * @param {string} value
 */
export const setCookie = (name: string, value: string) => {
  return cookies.set(name, value, { maxAge: 60 * 60 * 3, path: '/' })
}

/** Key를 받아 Value를 반환
 * @param {string} name
 * @returns {string}
 */
export const getCookie = (name: string) => {
  return cookies.get(name)
}

/** Key를 받아 쿠키를 삭제
 * @param {string} name
 */
export const removeCookie = (name: string) => {
  return cookies.remove(name)
}
```

<p>If you need to continue to send a request with the same settings to axios, make a default setting not less every time you make a request or use axios that has the setings as below as a module.</p>

<p>We will use it as a custom module called AxiosC, and the method of use is the same as axios but we use getCookie to Header to include AccessToken and send request messages.</p>

<h4><b>[src/common/AxiosC.tsx]</b></h4>

```typescript
import axios from 'axios'
import { getCookie } from './Cookie'

export default axios.create({
  headers: {
    accessToken: await getCookie('accessToken'),
  },
})
```

<p>Make a simple page.</p>

<p>There are two buttons, one button (Login) connects the event receiving answers by logging in the server with email and information containing pw, and the other button (Logout) connects the log-out event.</p>

<p>First, use useState and onChange to manage the data (state) that the user enters in the Input.</p>

<p>And if you press the Login button, you will receive a login response and the reply has JWT Token. When logging is successful, the replied JWT Token will be stored in cookies using setCookie.</p>

<p>By pressing the Logout button, you will remove the token cookies stored in your browser.</p>

<h4><b>[src/App.tsx]</b></h4>

```typescript
import { useState } from 'react'
import AxiosC from './common/AxiosC'
import { removeCookie, setCookie } from './common/Cookie'

export default function App() {
  const [user, setUser] = useState({ email: '', pw: '' })

  /** Get User Login Info */
  const onChange = async (event: any) => {
    const { name, value } = event.target
    setUser({
      ...user,
      [name]: value,
    })
  }

  /** Get Login Response from Server */
  const clickBtnLogin = async () => {
    const config = {
      method: 'post',
      url: 'http://localhost:8000/api/auth',
      data: user,
    }
    const { data } = await AxiosC(config)
    setCookie('accessToken', data.token)
  }

  /** Logout */
  const clickBtnLogout = async () => {
    removeCookie('accessToken')
  }

  return (
    <div>
      <input
        onChange={onChange}
        name="email"
        type="text"
        placeholder="Enter Ur Email"
      />
      <input
        onChange={onChange}
        name="pw"
        type="password"
        placeholder="Enter Ur pw"
      />
      <button onClick={clickBtnLogin}>LOGIN</button>
      <button onClick={clickBtnLogout}>LOGOUT</button>
    </div>
  )
}
```

<h3><b>The conclusion</b></h3>

<p>1. JWT sent as login response setCookie to save as cookies in the browser</p>

<p>2. When sending requests to the API, we use AxiosC and getCookie to send JWT, which is a response information to Header.</p>

<p>3. When log-out, you will use getCookie to delete what is stored in the cookie.</p>
