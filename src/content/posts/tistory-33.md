---
title: "[Django] Django 개발 환경 구축(Mac, Anaconda, IntelliJ)"
description: "해당 사이트에 접속하여 Andaconda를 설치한다."
pubDate: "2022-05-07T12:51:35+09:00"
category: "Language/Python"
tistoryId: 33
---

<blockquote>해당 게시글은 Mac에서 Anaconda와 IntelliJ를 이용하여 구축 합니다.</blockquote>

<h4>01. Anaconda 설치</h4>

<p>해당 사이트에 접속하여 Andaconda를 설치한다.</p>

<p><a href="https://www.anaconda.com/products/distribution" rel="noopener" target="_blank">Anaconda | Anaconda Distribution</a> — Anaconda's open-source Distribution is the easiest way to perform Python/R data science and machine learning on a single machine.</p>

<figure class="alignLeft">
        <img alt="[Django] Django 개발 환경 구축(Mac, Anaconda, IntelliJ) — 이미지 1" decoding="async" height="297" loading="lazy" src="/tistory/33/1.png" width="400"/>
</figure>

<h4>02. Django 설치</h4>

<p>Anaconda를 이용하여 Django를 설치한다.</p>

```bash
 #conda를 이용한 Django 설치
 conda install django
```

<h4>03. Django 폴더 생성</h4>

```bash
django-admin startproject djangoStudy #djangoStudy 프로젝트 폴더 생성
```

<h4>04. IntelliJ에서 Python Plugin 설치</h4>

<p>IntelliJ를 실행 후 Plugin에서 Python을 설치한다.</p>

<figure class="alignLeft">
        <img alt="[Django] Django 개발 환경 구축(Mac, Anaconda, IntelliJ) — 이미지 2" decoding="async" height="315" loading="lazy" src="/tistory/33/2.png" width="400"/>
</figure>

<h4>05. IntelliJ에서 Django실행</h4>

<p>(1) IntelliJ에서 생성한 djangoStudy 폴더를 연다.</p>

<figure class="alignLeft">
        <img alt="[Django] Django 개발 환경 구축(Mac, Anaconda, IntelliJ) — 이미지 3" decoding="async" height="301" loading="lazy" src="/tistory/33/3.png" width="400"/>
</figure>

<p>(2) 터미널을 열고, 아래의 명령어를 입력한다.</p>

```bash
#Django 실행
python manage.py runserver

#실행하면 아래와 같은 로그가 나옴

#Watching for file changes with StatReloader
#Performing system checks...

#System check identified no issues (0 silenced).

#You have 18 unapplied migration(s). Your project may not work properly until you apply the migrations for app(s): admin, auth, contenttypes, sessions.
#Run 'python manage.py migrate' to apply them.
#May 22, 2021 - 06:05:03
#Django version 3.1.7, using settings 'mysite.settings'
#Starting development server at http://127.0.0.1:8000/
#Quit the server with CONTROL-C.
```

<p>(3) http://localhost:8000 접속 하기.</p>

<p>웹에 들어가 http://localhost:8000/ 주소를 입력해 접속하여 아래의 이미지가 나오면 성공이다.</p>

<figure class="alignLeft">
        <img alt="[Django] Django 개발 환경 구축(Mac, Anaconda, IntelliJ) — 이미지 4" decoding="async" loading="lazy" src="/tistory/33/4.png" width="600"/>
</figure>

<figure class="alignLeft">
        <img alt="[Django] Django 개발 환경 구축(Mac, Anaconda, IntelliJ) — 이미지 5" decoding="async" height="358" loading="lazy" src="/tistory/33/5.png" width="600"/>
</figure>
