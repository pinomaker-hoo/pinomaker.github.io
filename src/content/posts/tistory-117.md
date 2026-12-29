---
title: "[MySQL] MySQL 설치, 설정 - Mac With Homebrew"
description: "해당 게시글은 Homebrew가 Mac에 설치가 되어있다는 전제하에 진행 합니다."
pubDate: "2022-10-11T23:28:26+09:00"
category: "Database/MySQL"
tistoryId: 117
---

<blockquote>참고 블로그 : https://shanepark.tistory.com/41</blockquote>

<p>해당 게시글은 Homebrew가 Mac에 설치가 되어있다는 전제하에 진행 합니다.</p>

<p><a href="https://brew.sh/index_ko" rel="noopener" target="_blank">Homebrew</a> — The Missing Package Manager for macOS (or Linux).</p>

<h3><b>1. MySQL 설치</b></h3>

<p>터미널을 켜서 아래의 명령어로 homebrew를 통하여 MySQL를 설치한다.</p>

```bash
brew install mysql
```

<figure class="alignCenter">
        <img alt="[MySQL] MySQL 설치, 설정 - Mac With Homebrew — 이미지 1" decoding="async" loading="lazy" src="/tistory/117/1.png"/>
</figure>

<p>문제 없이 설치가 완료 된다면 아래의 명령어를 통하여, MySQL의 설치 여부와 버전을 확인한다.</p>

```bash
mysql -V
```

<figure class="alignCenter">
        <img alt="[MySQL] MySQL 설치, 설정 - Mac With Homebrew — 이미지 2" decoding="async" loading="lazy" src="/tistory/117/2.png"/>
</figure>

<p>그리고 MySQL를 실행시키기 위한 명령어를 입력하면 아래와 같이 나온다.</p>

```bash
mysql.server start
```

<figure class="alignCenter">
        <img alt="[MySQL] MySQL 설치, 설정 - Mac With Homebrew — 이미지 3" decoding="async" loading="lazy" src="/tistory/117/3.png"/>
</figure>

<h3><b>2. MySQL 설정하기.</b></h3>

<p>MySQL를 설공적으로 설치 했다면, 초기 설정을 해줘야한다.</p>

<p>아래의 명령어로 초기 설정을 해보자.</p>

```bash
mysql_secure_installation
```

<h4><b>[비밀번호 설정하기]</b></h4>

<p>위의 문구는 비밀번호 복잡성 유무에 대한 질문으로 필자는 No를 선택했다. 복잡한 비밀번호를 원하는 사람은 Yes를 선택하자.</p>

<figure class="alignCenter">
        <img alt="[MySQL] MySQL 설치, 설정 - Mac With Homebrew — 이미지 4" decoding="async" loading="lazy" src="/tistory/117/4.png"/>
</figure>

<p>그리고 원하는 비밀번호를 입력하면 된다.</p>

<figure class="alignCenter">
        <img alt="[MySQL] MySQL 설치, 설정 - Mac With Homebrew — 이미지 5" decoding="async" loading="lazy" src="/tistory/117/5.png"/>
</figure>

<h4><b>[익명 유저 설정]</b></h4>

<p>그리고 나오는 화면이다.</p>

<p>MySQL은 기본 설정으로 익명 유저를 생성하는 데, 제거를 원한다면 Yes를 누르도록 하자.(필자는 Yes를 선택했다.)</p>

<figure class="alignCenter">
        <img alt="[MySQL] MySQL 설치, 설정 - Mac With Homebrew — 이미지 6" decoding="async" loading="lazy" src="/tistory/117/6.png"/>
</figure>

<h4><b>[root 외부 접속 설정]</b></h4>

<p>그리고는 localhost에서만 root로 접속 가능한 지 혹은 외부에서도 가능한 지 여부에 대한 설정으로 외부에서 root 접속이 불가능하게 하려면 Y를 누르면 된다.(필자는 No 선택)</p>

<figure class="alignCenter">
        <img alt="[MySQL] MySQL 설치, 설정 - Mac With Homebrew — 이미지 7" decoding="async" loading="lazy" src="/tistory/117/7.png"/>
</figure>

<h4><b>[Test database 삭제 설정]</b></h4>

<p>Test Database를 삭제할 건지에 대한 여부로, Yes를 입력하면 test database를 모두 삭제한다.</p>

<figure class="alignCenter">
        <img alt="[MySQL] MySQL 설치, 설정 - Mac With Homebrew — 이미지 8" decoding="async" loading="lazy" src="/tistory/117/8.png"/>
</figure>

<h4><b>[설정 적용]</b></h4>

<p>마지막으로 privilege 테이블을 리로드 할 건지를 묻는 질문인데, 리로드 하면 설정한 내용이 즉각 적용되기에 Y를 입력한다.</p>

<figure class="alignCenter">
        <img alt="[MySQL] MySQL 설치, 설정 - Mac With Homebrew — 이미지 9" decoding="async" loading="lazy" src="/tistory/117/9.png"/>
</figure>

<h3><b>3. MySQL 접속하기.</b></h3>

```bash
mysql -u root -p
```

<figure class="alignCenter">
        <img alt="[MySQL] MySQL 설치, 설정 - Mac With Homebrew — 이미지 10" decoding="async" loading="lazy" src="/tistory/117/10.png"/>
</figure>
