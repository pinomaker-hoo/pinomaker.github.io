---
title: "[Linux] 자주 사용하는 터미널 명령어"
description: "'cd' 명령어는 디렉토리(폴더 경로)를 이동하고 싶을 때 사용한다."
pubDate: "2022-05-09T11:20:14+09:00"
category: "DevOps/OS"
tistoryId: 37
---

<h4>cd </h4>

<p>'cd' 명령어는 디렉토리(폴더 경로)를 이동하고 싶을 때 사용한다.</p>

<p>상대 경로 혹은 절대 경로로 사용이 가능하다.</p>

```bash
#현재 경로에 있는 test 폴더로 이동
cd test

#현재 경로의 상위 폴더로 이동
cd ..

#현재 경로에 있는 test/hello 폴더로 이동
cd test/hello

#절대 경로 이동
cd /usr/admin/documents
```

<h4>ls</h4>

<p>'ls' 명령어는 현재 디렉토리에 존재하는 모든 파일 목록을 확인 할 수 있다.</p>

<figure class="alignLeft">
        <img alt="[Linux] 자주 사용하는 터미널 명령어 — 이미지 1" decoding="async" loading="lazy" src="/tistory/37/1.png" width="500"/>
</figure>

<h4>mkdir</h4>

<p>'mkdir' 명령어는 폴더를 현재 경로에 생성한다.</p>

```bash
#test 폴더 생성
mkdir test

#test 폴더로 이동
cd test
```

<h4>touch</h4>

<p>'touch' 명령어는 현재 경로에서 파일을 생성 할 수 있다.</p>

```bash
#hello 파일 생성
touch hello

#index.js 파일 생성
touch index.js
```
