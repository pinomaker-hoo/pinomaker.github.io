---
title: "Getting to Work After Cloning a Git Repository"
description: "Clone the Git Remote Repository."
pubDate: "2022-07-18T09:26:40+09:00"
category: "CS"
tistoryId: 64
---

<blockquote>This post is used by Git and GitHub Desktop.</blockquote>

<h4>1. Go to Clone.</h4>

<p>Clone the Git Remote Repository.</p>

<p><a href="https://github.com/DongyangOne/Publishing" rel="noopener" target="_blank">GitHub - DongyangOne/Publishing</a> — Contribute to DongyangOne/Publishing development by creating an account on GitHub.</p>

<p>In GitHub Desktop, select Add/Clone Repository and select DongyangOne/Publishing to get down on the desired path.</p>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone After Working. — Image 1" decoding="async" height="393" loading="lazy" src="/tistory/64/1.png" width="400"/>
</figure>

<p>Then create a Branch using your own name, and click the Publish branch button.</p>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone After Working. — Image 2" decoding="async" loading="lazy" src="/tistory/64/2.png"/>
</figure>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone After Working. — Image 3" decoding="async" loading="lazy" src="/tistory/64/3.png"/>
</figure>

<h4>2. SCSS to work.</h4>

<p>Open the cloned folder with Visual Studio Code and enter the command below in the terminal to install and run the required modules.</p>

```bash
# 필요한 모듈 설치
npm install

# 리액트 실행
npm run dev
```

<figure class="alignCenter">
        <img alt="[ONE] Git Clone After Working. — Image 4" decoding="async" loading="lazy" src="/tistory/64/4.png"/>
</figure>

<p>Create one component file in the src/pages folder and create the same scss file as the name of the component file in the styles folder.</p>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone After Working. — Image 5" decoding="async" height="542" loading="lazy" src="/tistory/64/5.png" width="300"/>
</figure>

<p>Create the files to import and connect.</p>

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

<h4>3. PR after the work.</h4>

<p>After the work is completed, go to commit -&gt; push -&gt; Pull Request.</p>

<p>Go to GitHub Desktop and work.</p>

<p>First on the bottom left, the title, and then commit to the content of the Commit.</p>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone After Working. — Image 6" decoding="async" height="244" loading="lazy" src="/tistory/64/6.png" width="300"/>
</figure>

<p>Then press the Push origin, Create Pull Request button and push and PR.</p>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone After Working. — Image 7" decoding="async" height="136" loading="lazy" src="/tistory/64/7.png" width="600"/>
</figure>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone After Working. — Image 8" decoding="async" height="129" loading="lazy" src="/tistory/64/8.png" width="600"/>
</figure>

<p>Pressing the PR button will automatically enter GitHub, and pressing Create Pull Request button will end.</p>

<figure class="alignCenter">
        <img alt="[ONE] Git Clone After Working. — Image 9" decoding="async" height="391" loading="lazy" src="/tistory/64/9.png" width="600"/>
</figure>
