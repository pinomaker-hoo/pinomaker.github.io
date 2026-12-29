---
title: "[ONE] Git Clone 후 작업하기."
description: "아래의 Git Remote Repository를 clone하여 사용한다."
pubDate: "2022-07-18T09:26:40+09:00"
category: "CS"
tistoryId: 64
---

<blockquote>해당 포스트는 Git, Github Desktop을 사용하여 진행 합니다.</blockquote>

<h4>1. Git Clone 하기.</h4>

<p>아래의 Git Remote Repository를 clone하여 사용한다.</p>

<p><a href="https://github.com/DongyangOne/Publishing" rel="noopener" target="_blank">GitHub - DongyangOne/Publishing</a> — Contribute to DongyangOne/Publishing development by creating an account on GitHub.</p>

<p>Github Desktop에서 Add/Clone Repository를 선택하여, DongyangOne/Publishing을 선택하여 원하는 경로에 다운 받는다.</p>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone 후 작업하기. — 이미지 1" decoding="async" height="393" loading="lazy" src="/tistory/64/1.png" width="400"/>
</figure>

<p>그 후에는 자신의 이름을 이용한 Branch를 생성하고, Publish branch 버튼을 클릭한다.</p>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone 후 작업하기. — 이미지 2" decoding="async" loading="lazy" src="/tistory/64/2.png"/>
</figure>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone 후 작업하기. — 이미지 3" decoding="async" loading="lazy" src="/tistory/64/3.png"/>
</figure>

<h4>2. SCSS 작업하기.</h4>

<p>Visual Studio Code로 clone한 폴더를 열어주고 터미널에 아래의 명령어를 입력하여 필요한 모듈을 설치 하고 실행한다.</p>

```bash
# 필요한 모듈 설치
npm install

# 리액트 실행
npm run dev
```

<figure class="alignCenter">
        <img alt="[ONE] Git Clone 후 작업하기. — 이미지 4" decoding="async" loading="lazy" src="/tistory/64/4.png"/>
</figure>

<p>src/pages 폴더에 컴포넌트 파일을 하나 생성하고, styles 폴더에 해당 컴포넌트 파일의 이름과 동일한 scss 파일을 생성한다.</p>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone 후 작업하기. — 이미지 5" decoding="async" height="542" loading="lazy" src="/tistory/64/5.png" width="300"/>
</figure>

<p>생성한 파일을 아래와 같이 import를 해주어 연결한다.</p>

```javascript
//src/pages/Test.jsx

import '../../styles/Test.scss'

export default function Test() {
  return (
    <div>
      <h1>Hello world</h1>
    </div>
  )
}
```

```css
/* styles/Test.scss */
h1 {
  color: blue;
}
```

<h4>3. 작업이 끝나고 PR하기.</h4>

<p>작업을 마쳤다면 commit -&gt; push -&gt; Pull Request를 진행하자.</p>

<p>Github Desktop에 들어가서 작업을 한다.</p>

<p>먼저 좌측 하단에 제목, 내용 순으로 Commit에 대한 내용을 작성 후 commit 한다.</p>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone 후 작업하기. — 이미지 6" decoding="async" height="244" loading="lazy" src="/tistory/64/6.png" width="300"/>
</figure>

<p>그 후 Push origin, Create Pull Request 버튼을 차례로 눌러, push와 PR을 진행한다.</p>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone 후 작업하기. — 이미지 7" decoding="async" height="136" loading="lazy" src="/tistory/64/7.png" width="600"/>
</figure>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone 후 작업하기. — 이미지 8" decoding="async" height="129" loading="lazy" src="/tistory/64/8.png" width="600"/>
</figure>

<p>PR 버튼을 누르면 자동으로 Github에 들어가게 되며, Create Pull Request 버튼을 눌러주면 끝이다.</p>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone 후 작업하기. — 이미지 9" decoding="async" height="391" loading="lazy" src="/tistory/64/9.png" width="600"/>
</figure>
