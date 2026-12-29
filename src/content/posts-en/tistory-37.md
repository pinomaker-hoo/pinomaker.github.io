---
title: "Common Linux Terminal Commands"
description: "The 'cd' command is used when you want to move the directory (file path)."
pubDate: "2022-05-09T11:20:14+09:00"
category: "DevOps/OS"
tistoryId: 37
---

<h4>cd </h4>

<p>The 'cd' command is used when you want to move the directory (file path).</p>

<p>It can be used either on a path or never on a path.</p>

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

<p>The command 'ls' can check the list of all files that exist in the current directory.</p>

<figure class="alignLeft">
        <img alt="[Linux] Common Terminal Command — Image 1" decoding="async" loading="lazy" src="/tistory/37/1.png" width="500"/>
</figure>

<h4>mkdir</h4>

<p>The 'mkdir' command generates a folder on the current route.</p>

```bash
#test 폴더 생성
mkdir test

#test 폴더로 이동
cd test
```

<h4>touch</h4>

<p>The 'touch' command can generate files from the current route.</p>

```bash
#hello 파일 생성
touch hello

#index.js 파일 생성
touch index.js
```
