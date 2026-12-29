---
title: "[React] Vite를 이용하여 React 프로젝트 만들기."
description: "vite는 14.18.0이상의 Node JS가 필요하다."
pubDate: "2022-08-09T11:31:51+09:00"
category: "F.E/React"
tistoryId: 72
---

<blockquote>Vite 공식 사이트에 좀 더 자세한 설명이 있습니다.</blockquote>

<p><a href="https://vitejs-kr.github.io/guide/" rel="noopener" target="_blank">Vite</a> — Vite 차세대 프런트엔드 개발 툴 당신이 원했던 개발 환경을 시작해보세요.</p>

<h4>NPM을 이용한 Vite Project 생성하기.</h4>

<p>vite는 14.18.0이상의 Node JS가 필요하다.</p>

```bash
npm create vite@latest
```

<p>위의 명령어를 입력하면, 프로젝트 이름, 패키지 이름과 어떤 프레임 워크를 사용할 지 선택하면 된다.</p>

<figure class="alignLeft">
        <img alt="[React] Vite를 이용하여 React 프로젝트 만들기. — 이미지 1" decoding="async" loading="lazy" src="/tistory/72/1.png" width="500"/>
</figure>

<figure class="alignLeft">
        <img alt="[React] Vite를 이용하여 React 프로젝트 만들기. — 이미지 2" decoding="async" loading="lazy" src="/tistory/72/2.png" width="500"/>
</figure>

<p>설치가 끝나면 생성한 폴더로 들어가, 필요한 모듈을 설치한다.</p>

```bash
npm install

# npm install만 입력하면 package.json 기준으로 적힌 모듈을 설치한다.
```

<p>폴더 구조는 React와 비슷하지만 JSX 확장자를 사용한다는 차이가 있다.</p>

<figure class="alignLeft">
        <img alt="[React] Vite를 이용하여 React 프로젝트 만들기. — 이미지 3" decoding="async" height="409" loading="lazy" src="/tistory/72/3.png" width="250"/>
</figure>

<p>vite React 실행</p>

```bash
npm run dev
```
