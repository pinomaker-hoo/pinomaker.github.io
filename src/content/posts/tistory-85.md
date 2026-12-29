---
title: "[Nest JS] Nest JS 시작하기."
description: "NestJS는 Node.JS 기반의 웹 API F ramework로 Express 혹은 Fastify F ramework를 래핑하여 동작한다."
pubDate: "2022-08-19T14:03:58+09:00"
category: "B.E/Nest JS"
tistoryId: 85
---

<p><a href="https://docs.nestjs.com/" rel="noopener" target="_blank">Documentation | NestJS - A progressive Node.js framework</a> — Nest is a framework for building efficient, scalable Node.js server-side applications. It uses progressive JavaScript, is built with TypeScript and combines elements of OOP (Object Oriented Progamming), FP (Functional Programming), and FRP (Functional Reac</p>

<h3><b>NestJS</b></h3>

<p>NestJS는 Node.JS 기반의 웹 API F<span>ramework로 Express 혹은 Fastify F<span>ramework를 래핑하여 동작한다.</span></span></p>

<p><span><span>Node.JS는 쉽게 사용이 가능하고, 뛰어난 확장성을 가지고 있지만, 과도한 유연함은 프로그램의 품질이 일정하지 않게되고, 라이브러리 탐색을 위한 많은 시간을 할애해야한다.</span></span></p>

<p><span><span>NestJS는 DB, ORM, Config, 유효성 검사등 수많은 기능을 기본 제공하면서, 필요한 라이브러리를 쉽게 설치하여 기능을 확장할 수 있는 장점이 있다.</span></span></p>

<p><span><span>또한 IoC, DI, AOP와 같은 객체 지향 개념을 사용하며, TypeScript를 기본으로 사용해 <span>TypeScript의 장점도 사용할 수 있다.</span></span></span></p>

<h3><b>NestJS 시작하기</b></h3>

<p>NestJS 프로젝트를 생성하기 위해서는<span><span> </span>@nestjs/cli를 설치해야한다.</span></p>

```bash
npm install -g @nestjs/cli
```

<p>그 후 원하는 경로에서 nest new을 이용하면 NestJS 프로젝트를 생성 할 수 있으며, 순서에 맞게, 프로젝트 이름과 npm, yarn 중 하나를 선택하면 생성이 완료된다.</p>

```javascript
 nest new
```

<figure class="alignCenter">
        <img alt="[Nest JS] Nest JS 시작하기. — 이미지 1" decoding="async" loading="lazy" src="/tistory/85/1.png"/>
</figure>

<figure class="alignCenter">
        <img alt="[Nest JS] Nest JS 시작하기. — 이미지 2" decoding="async" loading="lazy" src="/tistory/85/2.png"/>
</figure>

<p>프로젝트 생성이 완료되면 구조는 아래와 같다.</p>

<figure class="alignLeft">
        <img alt="[Nest JS] Nest JS 시작하기. — 이미지 3" decoding="async" loading="lazy" src="/tistory/85/3.png" width="250"/>
</figure>
