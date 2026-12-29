---
title: "[Spring] Spring Boot 프로젝트 배포"
description: "배포를 희망하는 프로젝트를 Git에 업로드하고, clone 받는다."
pubDate: "2022-08-21T10:47:06+09:00"
category: "B.E/Spring"
tistoryId: 86
---

<blockquote>해당 강좌는 EC2 혹은 개인 서버가 있다는 가정하에 진행 합니다.</blockquote>

<h3><b>0. 프로젝트</b></h3>

<blockquote>Java : 11<br/>Gradlew Project</blockquote>

<p><a href="https://github.com/pino-hoo/RockPaperScissors.git" rel="noopener" target="_blank">GitHub - pino-hoo/RockPaperScissors</a> — Contribute to pino-hoo/RockPaperScissors development by creating an account on GitHub.</p>

<h3><b>1. Git Clone</b></h3>

<p>배포를 희망하는 프로젝트를 Git에 업로드하고, clone 받는다.</p>

```bash
# git clone [주소]
git clone https://github.com/pino-hoo/RockPaperScissors.git
```

<h3><b>2. Java 설치</b></h3>

<p>프로젝트 버전에 맞는 JDK를 설치한다.</p>

```bash
sudo apt-get install openjdk-11-jdk
```

<h3><b>3. 프로젝트 빌드</b></h3>

```typescript
sudo chmod +x gradlew 

sudo ./gradlew build
```

<h3><b>4. 실행</b></h3>

```bash
java -jar build/libs/생성된파일.jar
```

<h3><b>5. 백그라운드 실행</b></h3>

<p>nohup 별도 설치</p>

```java
nohup java -jar abcdefg.jar &
```
