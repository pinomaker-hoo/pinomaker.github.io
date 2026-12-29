---
title: "Deploying a Spring Boot Project"
description: "Projects that are hoping for distribution to be uploaded to Git and clone."
pubDate: "2022-08-21T10:47:06+09:00"
category: "B.E/Spring"
tistoryId: 86
---

<blockquote>The course goes on with the assumption that there is EC2 or a personal server.</blockquote>

<h3><b>0. Project</b></h3>

<blockquote>Java : 11<br/>Gradlew Project</blockquote>

<p><a href="https://github.com/pino-hoo/RockPaperScissors.git" rel="noopener" target="_blank">GitHub - pino-hoo/RockPaperScissors</a> — Contribute to pino-hoo/RockPaperScissors development by creating an account on GitHub.</p>

<h3><b>1. Git Clone</b></h3>

<p>Projects that are hoping for distribution to be uploaded to Git and clone.</p>

```bash
# git clone [주소]
git clone https://github.com/pino-hoo/RockPaperScissors.git
```

<h3><b>2. Installation of Java</b></h3>

<p>Install the JDK according to the project version.</p>

```bash
sudo apt-get install openjdk-11-jdk
```

<h3><b>3. The project building.</b></h3>

```typescript
sudo chmod +x gradlew 

sudo ./gradlew build
```

<h3><b>4. Execute</b></h3>

```bash
java -jar build/libs/생성된파일.jar
```

<h3><b>5. Background operations.</b></h3>

<p>Nohup Star Installation</p>

```java
nohup java -jar abcdefg.jar &
```
