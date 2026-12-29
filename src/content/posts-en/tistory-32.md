---
title: "Getting Started with GitHub"
description: "After accessing the site, install the GIT."
pubDate: "2022-05-07T12:09:46+09:00"
category: "CS/Git"
tistoryId: 32
---

<blockquote>The course goes on with the assumption that you have created a GitHub account.</blockquote>

<h4>01. Git to install.</h4>

<p>After accessing the site, install the GIT.</p>

<p><a href="https://git-scm.com/" rel="noopener" target="_blank">Git</a></p>

<p>For MAC users, use the command below.</p>

```bash
//homebrew가 있을 경우
brew install git

//homebrew가 없을 경우
sudo port install git
```

<p>Windows users use the terminal to install a new terminal program called Git BASH when they have installed Git.</p>

<figure class="alignLeft">
        <img alt="[GitHub] GitHub to use — Image 1" decoding="async" height="160" loading="lazy" src="/tistory/32/1.jpg" width="300"/>
</figure>

<h4>02. Create a GitHub repository.</h4>

<p>Create a new repository after logging in to GitHub.</p>

<p><a href="https://github.com/" rel="noopener" target="_blank">GitHub: Where the world builds software</a> — GitHub is where over 83 million developers shape the future of software, together. Contribute to the open source community, manage your Git repositories, review code like a pro, track bugs and feat...</p>

<p>Click the New Repository button on top right.</p>

<figure class="alignLeft">
        <img alt="[GitHub] GitHub to use — Image 2" decoding="async" loading="lazy" src="/tistory/32/2.png" width="400"/>
</figure>

<p>(2) Create the Repository name and then click on Create button.</p>

<figure class="alignLeft">
        <img alt="[GitHub] GitHub to use — Image 3" decoding="async" height="167" loading="lazy" src="/tistory/32/3.png" width="600"/>
</figure>

<p>(3) Copy the address to the screen below when accessing the generated Repository.</p>

<blockquote>Address by: https://github.com/pino-hoo/Test.git</blockquote>

<figure class="alignLeft">
        <img alt="[GitHub] GitHub to use — Image 4" decoding="async" height="88" loading="lazy" src="/tistory/32/4.png" width="650"/>
</figure>

<h4>03. Git account to save on your computer using the terminal</h4>

<blockquote>It is a task that can be done only once on the computer.</blockquote>

<p>Below pino-hoo and inhoo23@naver.com sections are changed to your user name and email.</p>

```bash
//Git 가입 유저 네임
git config --gloabal user.name "pino-hoo"

//Git 가입 이메일
git config --global user.email "inhoo23@naver.com"
```

<h4>04. Set up the Git folder.</h4>

<blockquote>This task is the first setup task in one flame project folder.</blockquote>

<p>I have created the index.html file in the TEST folder below, and I want to upload it to the Repository that I just created.</p>

<figure class="alignLeft">
        <img alt="[GitHub] GitHub to use — Image 5" decoding="async" loading="lazy" src="/tistory/32/5.png" width="500"/>
</figure>

<p>Open the terminal on that route (or open the terminal in VSCODE)</p>

<figure class="alignLeft">
        <img alt="[GitHub] GitHub to use — Image 6" decoding="async" height="298" loading="lazy" src="/tistory/32/6.png" width="500"/>
</figure>

<p>(1) With the git init command, work that folder with the git use folder.</p>

```bash
git init
```

<p>(2) And connect the generated Repository with the corresponding folder. (Copy the repository address)</p>

```bash
//git Repository 추가하기 이 때의 origin은 변수로 이름 변경 가능
git remote add origin https://github.com/pino-hoo/Test.git

//연결 확인
git remote -v
```

<figure class="alignCenter">
        <img alt="[GitHub] GitHub to use — image 7" decoding="async" loading="lazy" src="/tistory/32/7.png"/>
</figure>

<h4>05. Upgrade to GitHub.</h4>

<blockquote>The default setup is here, and now you will use the git command to upload the file.</blockquote>

<p>You can use the command below, and the accurate description of Git will be done at the next time.</p>

```bash
//Staging Area에 업로드
git add .

//Local Repository에 업로드
git commit -m "TEST"

//최종적으로 Repository에 업로드하는 명령어, 이 때 origin은 변수명(생성한) Master는 브랜치명이다.
git push origin master
```

<figure class="alignCenter">
        <img alt="[GitHub] GitHub to use — Image 8" decoding="async" loading="lazy" src="/tistory/32/8.png"/>
</figure>

<p>Once you have finished the process, you will enter the GitHub-generated repository as below.</p>

<figure class="alignCenter">
        <img alt="[GitHub] GitHub to use — image 9" decoding="async" loading="lazy" src="/tistory/32/9.png"/>
</figure>
