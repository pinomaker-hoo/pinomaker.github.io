---
title: "[Linux] 터미널 경로 확인하기."
description: "Visual Studio Code를 이용하거나, Git Bash 등 다양한 터미널을 사용 할 때 터미널에 익숙치 않은 사람들은 경로 설정에서 실수를 많이 하게 된다."
pubDate: "2022-05-09T11:13:44+09:00"
category: "DevOps/OS"
tistoryId: 36
---

<p>Visual Studio Code를 이용하거나, Git Bash 등 다양한 터미널을 사용 할 때 터미널에 익숙치 않은 사람들은 경로 설정에서 실수를 많이 하게 된다.</p>

<p>터미널을 사용하면 command line 마다 현재 터미널의 경로가 적혀있다.</p>

<blockquote>글쓴이의 경로 : /documents</blockquote>

<figure class="alignLeft">
        <img alt="[Linux] 터미널 경로 확인하기. — 이미지 1" decoding="async" height="306" loading="lazy" src="/tistory/36/1.png" width="500"/>
</figure>

<p>Visual Studio Code도 마찬가지다.</p>

<blockquote>글쓴이의 경로 : /documents/project</blockquote>

<figure class="alignLeft">
        <img alt="[Linux] 터미널 경로 확인하기. — 이미지 2" decoding="async" height="300" loading="lazy" src="/tistory/36/2.png" width="500"/>
</figure>

<h4>create-react-app test</h4>

<p>당신이 create-react-app을 통하여 react 프로젝트를 생성한다면, 현재 경로에 test라는 폴더가 생겼을 것이다.</p>

<p>하지만 당신의 터미널 경로는 생성된 test 폴더가 아니라, 여전히 documents/project다.</p>

<p>따라서 터미널 명령어를 사용하여 경로 설정을 해주거나, 폴더 열기를 통하여 생성한 test 폴더를 열어서 터미널 경로를 잡아준다.</p>

<figure class="alignLeft">
        <img alt="" decoding="async" height="300" loading="lazy" src="/tistory/36/3.png" width="500"/>
    <figcaption>생성 후 경로는 documents/project</figcaption>
</figure>

<figure class="alignLeft">
        <img alt="" decoding="async" loading="lazy" src="/tistory/36/4.png" width="500"/>
    <figcaption>폴더 열기로 test 폴더 선택 시, 터미널 경로는 documents/project/test</figcaption>
</figure>
