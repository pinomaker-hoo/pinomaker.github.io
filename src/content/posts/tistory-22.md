---
title: "[React] 컴포넌트 빌드하기"
description: "//1 export default 설정을 해두면 해당 파일을 읽을 때 기본적으로 해당 함수(Hello)를 호출한다."
pubDate: "2022-05-02T14:35:12+09:00"
category: "F.E/React"
tistoryId: 22
---

<h4>01. src 폴더 안에 components 폴더 생성 후 Hello.js파일 생성</h4>

```bash
cd src
mkdir components
cd components
touch Hello.js
```

<figure class="alignLeft">
        <img alt="[React] 컴포넌트 빌드하기 — 이미지 1" decoding="async" height="479" loading="lazy" src="/tistory/22/1.png" width="200"/>
</figure>

<h4>02. Hello Function 생성 후 &lt;h1&gt; Tag 반환</h4>

```javascript
export default function Hello () { //1
    return(
        <div>
            <h1>Hello React</h1>
        </div>
    )
}
```

<p>//1 export default 설정을 해두면 해당 파일을 읽을 때 기본적으로 해당 함수(Hello)를 호출한다.</p>

<h4>03. App.js에서 호출하기</h4>

```javascript
import Hello from "./components/Hello"; //1

export default function App() {
  return (
    <div>
      <Hello /> //2
    </div>
  )
}
```

<p>//1 import from을 사용하여 Hello 파일을 가져온다.</p>

<p>//2 Hello 파일을 태그 방식으로 호출한다.</p>

<h4>04. 결과</h4>

<figure class="alignLeft">
        <img alt="[React] 컴포넌트 빌드하기 — 이미지 2" decoding="async" loading="lazy" src="/tistory/22/2.png" width="400"/>
</figure>
