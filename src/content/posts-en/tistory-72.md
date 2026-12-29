---
title: "Creating a React Project with Vite"
description: "It requires a Node.js above 14.18.0."
pubDate: "2022-08-09T11:31:51+09:00"
category: "F.E/React"
tistoryId: 72
---

<blockquote>There is a more detailed description on the official website of Vite.</blockquote>

<p><a href="https://vitejs-kr.github.io/guide/" rel="noopener" target="_blank">Vite</a> — Vite next generation front-end development tool start the development environment you wanted.</p>

<h4>Create a Vite Project using NPM.</h4>

<p>It requires a Node.js above 14.18.0.</p>

```bash
npm create vite@latest
```

<p>When you enter the command above, you will have to select the project name, package name and which framework to use.</p>

<figure class="alignLeft">
        <img alt="[React] Use Vite to create a React project. — Image 1" decoding="async" loading="lazy" src="/tistory/72/1.png" width="500"/>
</figure>

<figure class="alignLeft">
        <img alt="[React] Create a React project using Vite. — Image 2" decoding="async" loading="lazy" src="/tistory/72/2.png" width="500"/>
</figure>

<p>After the installation is completed, enter the generated folder and install the required modules.</p>

```bash
npm install

# npm install만 입력하면 package.json 기준으로 적힌 모듈을 설치한다.
```

<p>The folder structure is similar to React, but there is a difference that it uses the JSX extender.</p>

<figure class="alignLeft">
        <img alt="[React] Create a React project using Vite. — Image 3" decoding="async" height="409" loading="lazy" src="/tistory/72/3.png" width="250"/>
</figure>

<p>The Vit React</p>

```bash
npm run dev
```
