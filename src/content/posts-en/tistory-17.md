---
title: "Creating a React Native Project with Expo"
description: "Use the command of the terminal to download expo-cli, and create a project with expo init"
pubDate: "2022-05-02T03:44:48+09:00"
category: "F.E/React Native"
tistoryId: 17
---

<blockquote>I do not install Xcode or Android Studio, but connect to my phone with expo.</blockquote>

<p>01. Use the command of the terminal to download expo-cli, and create a project with expo init</p>

```bash
//Install expo
npm install --global expo-cli

//Create Project(project name : FirstApp)
expo init FirstApp

//Templete Blank 선택
```

<p>02. from App Store <span>Expo Go</span> Install and run after membership and login progress.</p>

<figure class="alignCenter">
        <img alt="[React Native] expo to create projects — image 1" decoding="async" height="523" loading="lazy" src="/tistory/17/1.jpg" width="565"/>
</figure>

<p>03. expo login</p>

<p>Use the instructions below.</p>

```bash
expo login
// Username / Email Address : Eamil or ID 입력
// Password : 비밀번호 입력
```

<p>04. npm start</p>

<p>Use the command below to run the program.</p>

```bash
npm start
```

<p>05. App verification</p>

<p>If you select a new linked project after expo running, the image below will be successful.</p>

<figure class="alignCenter">
        <img alt="[React Native] expo to create projects — image 2" decoding="async" loading="lazy" src="/tistory/17/2.png" width="200"/>
</figure>

<figure class="alignCenter">
        <img alt="[React Native] expo to create projects — image 3" decoding="async" loading="lazy" src="/tistory/17/3.png" width="200"/>
</figure>
