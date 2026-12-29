---
title: "Using Axios in React"
description: "Axios is a Promise-based HTTP client for node.js and browsers, which does not only operate on the browser but also on NodeJS, in the browsers it uses XMLHttpRequests and in NodeJS it uses http modules."
pubDate: "2023-11-21T02:03:13+09:00"
category: "F.E/React"
tistoryId: 155
tags: ["axios"]
---

<figure class="alignCenter">
        <img alt="Apply axios in React. — Image 1" decoding="async" loading="lazy" src="/tistory/155/1.png"/>
</figure>

<p><a href="https://axios-http.com/kr/" rel="noopener" target="_blank">Axios</a> — Promise-based HTTP client library for browsers and node.js Axios is a simple promise-based HTTP client for browsers and node.js. Axios is a small package with extended interface.</p>

<h3><b>0. is axios?</b></h3>

<p>Axios is a Promise-based HTTP client for node.js and browsers. This means that it works not only on the browser but also on NodeJS, in the browser it uses XMLHttpRequests and in NodeJS it uses http modules.</p>

<p>Axios is one of the promise-based HTTP libraries that automatically convert data to JSON, which is much more convenient than the fetch that it provides as a default.</p>

<p>Using axios, you can also take advantage of the intercepts for requests and data conversion, request cancellation, etc. functions.</p>

<p>Today, this poster focuses on how to use axios and how it can be used in React.</p>

<h3><b>1. Start the Axios.</b></h3>

<p>First you need to install axios.</p>

```javascript
yarn add axios
```

<p>You can use axios to easily send HTTP requests such as GET, POST, DELETE, PUT.</p>

```typescript
  axios.get('/hello')

  axios.post('/hello', {
    name: 'pinomaker',
  })
```

<p>The result is returned to the Promise object, and unlike fetch, you do not have to pass for conversion to JSON.</p>

```typescript
  axios
    .get('/hello')
    .then((response) => {
      console.log(response)
    })
    .catch((error) => {
      console.error(error)
    })
```

<p>You can also use try catch and async/await.</p>

```typescript
  const callApi = async () => {
    try {
      const response = await axios.get('/hello')

      console.log(response)
    } catch (error) {
      console.error(error)
    }
  }
```

<p>In addition, config or header is also possible.</p>

```typescript
{
  // `url`은 요청에 사용될 서버 URL입니다.
  url: '/user',

  // `method`는 요청을 생성할때 사용되는 메소드입니다.
  method: 'get', // 기본값

  // `url`이 절대값이 아닌 경우 `baseURL`은 URL 앞에 붙습니다.
  // 상대적인 URL을 인스턴스 메서드에 전달하려면 `baseURL`을 설정하는 것은 편리합니다.
  baseURL: 'https://some-domain.com/api',


  // `transformRequest`는 요청 데이터를 서버로 전송하기 전에 변경할 수 있게 해줍니다.
  // 이것은 'PUT', 'POST', 'PATCH', 'DELETE' 메소드에서만 적용됩니다.
  // 마지막 함수는 Buffer, ArrayBuffer, FormData 또는 Stream의 인스턴스 또는 문자열을 반환해야 합니다.
  // 헤더 객체를 수정할 수 있습니다.
  transformRequest: [function (data, headers) {
    // 데이터를 변환하려는 작업 수행

    return data;
  }],

  // `transformResponse`는 응답 데이터가 then/catch로 전달되기 전에 변경할 수 있게 해줍니다.
  transformResponse: [function (data) {
    // 데이터를 변환하려는 작업 수행

    return data;
  }],

  // `headers`는 사용자 지정 헤더입니다.
  headers: {'X-Requested-With': 'XMLHttpRequest'},

  // `params`은 요청과 함께 전송되는 URL 파라미터입니다.
  // 반드시 일반 객체나 URLSearchParams 객체여야 합니다.
  // 참고: null이나 undefined는 URL에 렌더링되지 않습니다.
  params: {
    ID: 12345
  },

  // `paramsSerializer`는 `params`의 시리얼라이즈를 담당하는 옵션 함수입니다.
  // (예: https://www.npmjs.com/package/qs, http://api.jquery.com/jquery.param/)
  paramsSerializer: function (params) {
    return Qs.stringify(params, {arrayFormat: 'brackets'})
  },

  // `data`는 요청 바디로 전송될 데이터입니다.  
  // 'PUT', 'POST', 'PATCH', 'DELETE' 메소드에서만 적용 가능합니다.
  // `transformRequest`가 설정되지 않은 경우 다음 타입 중 하나여야 합니다.
  // - string, plain object, ArrayBuffer, ArrayBufferView, URLSearchParams
  // - 브라우저 전용: FormData, File, Blob
  // - Node 전용: Stream, Buffer
  data: {
    firstName: 'Fred'
  },

  // 바디로 전송하는 데이터의 대안 문법
  // POST 메소드
  // 키가 아닌 값만 전송됩니다.
  data: 'Country=Brasil&City=Belo Horizonte',

  // `timeout`은 요청이 시간 초과되기 전의 시간(밀리초)을 지정합니다.
  // 요청이 `timeout`보다 오래 걸리면 요청이 중단됩니다.
  timeout: 1000, // 기본값은 `0` (타임아웃 없음)

  // `withCredentials`은 자격 증명을 사용하여 사이트 간 액세스 제어 요청을 해야 하는지 여부를 나타냅니다.
  withCredentials: false, // 기본값

  // `adapter`'은 커스텀 핸들링 요청을 처리할 수 있어 테스트가 쉬워집니다.
  // 유효한 Promise 응답을 반환해야 합니다. (lib/adapters/README.md 참고)
  adapter: function (config) {
    /* ... */
  },

  // `auth`는 HTTP Basic 인증이 사용되며, 자격 증명을 제공합니다.
  // `auth`를 사용하면, `Authorization` 헤더가 설정되어 `headers`를 사용하여 설정한 기존의 `Authorization` 사용자 지정 헤더를 덮어씁니다.
  // 이 파라미터를 통해 HTTP Basic 인증만 구성할 수 있음을 참고하세요.
  // Bearer 토큰 등의 경우 `Authorization` 사용자 지정 헤더를 대신 사용합니다.
  auth: {
    username: 'janedoe',
    password: 's00pers3cret'
  },

  // `responseType`은 서버에서 받는 데이터의 타입입니다.
  // 옵션: 'arraybuffer', 'document', 'json', 'text', 'stream'
  // 브라우저 전용: 'blob'
  responseType: 'json', // 기본값

  // `responseEncoding`은 응답 디코딩에 사용할 인코딩입니다.
  // Node.js 전용
  // 참고: 클라이언트 사이드 요청 또는 `responseType`이 'stream'이면 무시합니다.
  responseEncoding: 'utf8', // 기본값

  // `xsrfCookieName`은 xsrf 토큰 값으로 사용할 쿠키의 이름입니다.
  xsrfCookieName: 'XSRF-TOKEN', // 기본값

  // `xsrfHeaderName`은 xsrf 토큰 값을 운반하는 HTTP 헤더의 이름입니다.
  xsrfHeaderName: 'X-XSRF-TOKEN', // 기본값

  // `onUploadProgress`는 업로드 진행 이벤트를 처리합니다.
  // 브라우저 전용
  onUploadProgress: function (progressEvent) {
    // 업로드 진행 이벤트 작업 수행
  },

  // `onDownloadProgress`는 다운로드로드 진행 이벤트를 처리합니다.
  // 브라우저 전용
  onDownloadProgress: function (progressEvent) {
    // 다운로드 진행 이벤트 작업 수행
  },

  // `maxContentLength`는 node.js에서 허용되는 http 응답 콘텐츠의 최대 크기를 바이트 단위로 정의합니다.
  maxContentLength: 2000,

  // `maxBodyLength`는 허용되는 http 요청 콘텐츠의 최대 크기를 바이트 단위로 정의합니다.
  // Node.js 전용
  maxBodyLength: 2000,

  // `validateStatus`는 지정된 HTTP 응답 상태 코드에 대한 Promise를 이행할지 또는 거부할지 여부를 정의합니다. 
  // 만약 `validateStatus`가 true를 반환하면(또는 'null' 또는 'undefined'으로 설정) Promise는 이행됩니다.
  // 그렇지 않으면, 그 Promise는 거부될 것이다.
  validateStatus: function (status) {
    return status >= 200 && status < 300; // 기본값
  },

  // `maxRedirects`는 node.js에서 리디렉션 최대값을 정의합니다.
  // 0으로 설정하면 리디렉션되지 않습니다.
  maxRedirects: 5, // 기본값

  // `socketPath`는 node.js에서 사용될 UNIX 소켓을 정의합니다.
  // 예: '/var/run/docker.sock' 도커 데몬에 요청을 보냅니다.
  // 오직 `socketPath` 또는 `proxy`만 지정할 수 있습니다.
  // 둘 다 지정되면 `socketPath`가 사용됩니다.
  socketPath: null, // 기본값

  // `httpAgent`와 `httpsAgent`는 각각 node.js에서 http 및 https 요청을 수행할 때 사용할 사용자 지정 에이전트를 정의합니다.
  // 이렇게 하면 기본적으로 활성화되지 않은 `keepAlive`와 같은 옵션을 추가할 수 있습니다.
  httpAgent: new http.Agent({ keepAlive: true }),
  httpsAgent: new https.Agent({ keepAlive: true }),

  // `proxy`는 프록시 서버의 호스트이름, 포트, 프로토콜을 정의합니다.
  // 기존의 `http_proxy`와 `https_proxy` 환경 변수를 사용하여
  // 프록시를 정의할 수도 있습니다.
  // 프록시 구성에 환경 변수를 사용하는 경우, 'no_proxy' 환경 변수를 
  // 쉼표로 구분된 프록시가 되지 않는 도메인 목록으로 정의할 수도 있습니다.
  // `false`를 사용하면 프록시를 사용하지 않고, 환경 변수를 무시합니다.
  // `auth`는 프록시에 연결하는데 HTTP Basic auth를 사용해야 함을 나타내며, 
  // 자격 증명을 제공합니다. 그러면 `Proxy-Authorization` 헤더가 설정되고,
  // `headers`를 사용하여 기존의 `Proxy-Authorization` 사용자 지정 해더를 덮어씁니다.
  // 만약 프록시 서버가 HTTPS를 사용한다면, 프로토콜을 반드시 `https`로 설정해야 합니다.
  proxy: {
    protocol: 'https',
    host: '127.0.0.1',
    port: 9000,
    auth: {
      username: 'mikeymike',
      password: 'rapunz3l'
    }
  },

  // `cancelToken`은 요청을 취소하는 데 사용할 수 있는 취소 토큰을 지정합니다.
  // (자세한 내용은 요청 취소 섹션 참조)
  cancelToken: new CancelToken(function (cancel) {
  }),

  // `decompress`는 응답 바디의 자동 압축 해제 여부를 나타냅니다.
  //  `true`로 설정하면, 압축 해제된 모든 응답에서 'content-encoding' 헤더도 제거됩니다.
  // Node.js 전용 (XHR은 압축 해제할 수 없습니다)
  decompress: true // 기본값

}
```

<p>For more details, see the official website.</p>

<h3><b>2. Create axios instances.</b><b></b></h3>

<p>As below, using axios' create methods you can generate axios instances and use them to set common properties or interceptors, etc.</p>

```typescript
  const axiosInstance = axios.create({
    baseURL: '/api',
  })
```

<p>As below, when you ask for HTTP and when you receive answers, the ability to handle using an interceptor is one of the advantages of axios. You can use this to insert and process tokens such as JWT in the Request Interceptor at once, or if 401, 403 is thrown on the Response Interceptor, you can also add the logic of re-electing Access Token using Refresh Token.</p>

```typescript
  // 요청 인터셉터 추가하기
  axiosInstance.interceptors.request.use(
    function (config) {
      // 요청이 전달되기 전에 작업 수행
      return config
    },
    function (error) {
      // 요청 오류가 있는 작업 수행
      return Promise.reject(error)
    },
  )

  // 응답 인터셉터 추가하기
  axiosInstance.interceptors.response.use(
    function (response) {
      // 2xx 범위에 있는 상태 코드는 이 함수를 트리거 합니다.
      // 응답 데이터가 있는 작업 수행
      return response
    },
    function (error) {
      // 2xx 외의 범위에 있는 상태 코드는 이 함수를 트리거 합니다.
      // 응답 오류가 있는 작업 수행
      return Promise.reject(error)
    },
  )
```

<h3><b>3. Use the Axios objects properly in React</b></h3>

<p>Axios creates axiosInstance and uses it to generate five functions each GET, POST, PUT, DELETE, PATCH. The function takes the type for Response and allows you to use the type argument in TS.<b></b></p>

```typescript
/src/api/util/index.ts
import { CommonResponse } from '@/types/common'
import axios, { AxiosRequestConfig, AxiosResponse } from 'axios'

const axiosInstance = axios.create({})

export const Get = async <T>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<AxiosResponse<CommonResponse<T>>> => {
  const response = await axiosInstance.get(url, config)

  return response
}

export const Post = async <T>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig,
): Promise<AxiosResponse<CommonResponse<T>>> => {
  const response = await axiosInstance.post(url, data, config)

  return response
}
export const Put = async <T>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig,
): Promise<AxiosResponse<CommonResponse<T>>> => {
  const response = await axiosInstance.put(url, data, config)

  return response
}

export const Patch = async <T>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig,
): Promise<AxiosResponse<CommonResponse<T>>> => {
  const response = await axiosInstance.patch(url, data, config)

  return response
}

export const Delete = async <T>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig,
): Promise<AxiosResponse<CommonResponse<T>>> => {
  const response = await axiosInstance.delete(url, config)

  return response
}
```

<p>And declare and use the HTTP Response objects used when communicating with Backend as an interface.</p>

```typescript
// ** /src/types/common.d.ts

export interface CommonResponse<T> {
  data?: T
}
```

<p>Now I’m ready to use axios, so I’ll make it like a login.</p>

<p>First to declare the type of use.</p>

```typescript
// ** /src/types/auth.d.ts
import { CommonResponse } from './common'

export interface RequestLoginParams {
  username: string
  password: string
}

export interface ResponseLogin extends CommonResponse {
  data: {
    accessToken: string
    refreshToken: string
  }
}
```

<p>And the API folder generates a file based on the domain to create a service file.</p>

```typescript
// ** src/api/auth/index.ts
import { RequestLoginParams, ResponseLogin } from '@/types/auth'
import { Post } from '../util'

// ** Type Imports
const authService = {
  loginApi: async (data: RequestLoginParams) => {
    const response = await Post<ResponseLogin>('/auth', data)

    return response
  },
}

export const { loginApi } = authService
```

<p>You can call it on LoginPage below.</p>

```typescript
import { loginApi } from '@/api'
import { RequestLoginParams } from '@/types/auth'
import { ChangeEvent, useState } from 'react'

const LoginPage = () => {
  const [user, setUser] = useState<RequestLoginParams>({
    username: '',
    password: '',
  })

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUser((cur) => ({ ...cur, [e.target.name]: e.target.value }))
  }

  const handleLogin = () => {
    loginApi(user)
      .then((response) => {
        console.log(response)
      })
      .catch((error) => {
        console.error(error)
      })
  }

  return (
    <div>
      <input
        type="text"
        name="username"
        value={user.username}
        onChange={onChange}
      />
      <input
        type="password"
        name="password"
        value={user.password}
        onChange={onChange}
      />
      <button onClick={handleLogin}>LOGIN</button>
    </div>
  )
}

export default LoginPage
```

<h3><b>4. Finished...</b></h3>

<p>Recently, there are many things that can be replaced by axios. React Query, React-Form and Redux Toolkit Query. I prefer Redux Toolkit Query rather than axios. These data fetch libraries are good to offer a variety of features, including caching, handler and Redux Toolkit Query has the advantage of working directly with the Redux state, but axios is also good to use in simple projects.</p>

<p>Hold the site.</p>

<p><a href="https://axios-http.com/kr/" rel="noopener" target="_blank">Axios</a> — Promise-based HTTP client library for browsers and node.js Axios is a simple promise-based HTTP client for browsers and node.js. Axios is a small package with extended interface.</p>
