---
title: "[React Native] expo를 활용하여 프로젝트 생성"
description: "01. 터미널의 명령어를 이용하여 expo-cli를 다운 받고, expo init으로 프로젝트 생성"
pubDate: "2022-05-02T03:44:48+09:00"
category: "F.E/React Native"
tistoryId: 17
---

<blockquote>저는 Xcode 혹은 Android Studio를 설치하여 진행하지 않고, expo로 휴대폰과 연결하여 사용 합니다.</blockquote>

<p>01. 터미널의 명령어를 이용하여 expo-cli를 다운 받고, expo init으로 프로젝트 생성</p>

```bash
//Install expo
npm install --global expo-cli

//Create Project(project name : FirstApp)
expo init FirstApp

//Templete Blank 선택
```

<p>02. App Store에서 <span>Expo Go</span> 어플 설치 및 실행 후 회원가입 및 로그인 진행</p>

<figure class="alignCenter">
        <img alt="[React Native] expo를 활용하여 프로젝트 생성 — 이미지 1" decoding="async" height="523" loading="lazy" src="/tistory/17/1.jpg" width="565"/>
</figure>

<p>03. expo login</p>

<p>아래의 명령을 이용하여 로그인을 해준다.</p>

```bash
expo login
// Username / Email Address : Eamil or ID 입력
// Password : 비밀번호 입력
```

<p>04. npm start</p>

<p>아래의 명령을 이용하여 프로그램을 실행 시킨다.</p>

```bash
npm start
```

<p>05. APP 확인</p>

<p>expo 실행 후 새로 생긴 연결된 프로젝트 선택 하면 아래와 같은 이미지가 나오면 성공이다.</p>

<figure class="alignCenter">
        <img alt="[React Native] expo를 활용하여 프로젝트 생성 — 이미지 2" decoding="async" loading="lazy" src="/tistory/17/2.png" width="200"/>
</figure>

<figure class="alignCenter">
        <img alt="[React Native] expo를 활용하여 프로젝트 생성 — 이미지 3" decoding="async" loading="lazy" src="/tistory/17/3.png" width="200"/>
</figure>
