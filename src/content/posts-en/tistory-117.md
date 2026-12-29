---
title: "Installing and Configuring MySQL on macOS with Homebrew"
description: "This post goes under the pretext that Homebrew is installed on Mac."
pubDate: "2022-10-11T23:28:26+09:00"
category: "Database/MySQL"
tistoryId: 117
---

<blockquote>Blog reference: https://shanepark.tistory.com/41</blockquote>

<p>This post goes under the pretext that Homebrew is installed on Mac.</p>

<p><a href="https://brew.sh/index_ko" rel="noopener" target="_blank">Homebrew</a> — The Missing Package Manager for macOS (or Linux).</p>

<h3><b>1. The MySQL</b></h3>

<p>Open the terminal and install MySQL through homebrew with the command below.</p>

```bash
brew install mysql
```

<figure class="alignCenter">
        <img alt="[MySQL] MySQL install, settings - Mac With Homebrew — image 1" decoding="async" loading="lazy" src="/tistory/117/1.png"/>
</figure>

<p>If the installation is completed without any problem, through the command below, check if MySQL is installed and version.</p>

```bash
mysql -V
```

<figure class="alignCenter">
        <img alt="[MySQL] MySQL install, settings - Mac With Homebrew — image 2" decoding="async" loading="lazy" src="/tistory/117/2.png"/>
</figure>

<p>And when you enter the command to run MySQL, it comes as below.</p>

```bash
mysql.server start
```

<figure class="alignCenter">
        <img alt="[MySQL] MySQL install, settings - Mac With Homebrew — image 3" decoding="async" loading="lazy" src="/tistory/117/3.png"/>
</figure>

<h3><b>2. Set up MySQL.</b></h3>

<p>If you’ve installed MySQL in a stable way, you need to set up the initial settings.</p>

<p>Let’s start with the command below.</p>

```bash
mysql_secure_installation
```

<h4><b>[Contact the password]</b></h4>

<p>The above phrase is a question about the password complexity remaining, and the writer chose No. Whoever wants a complex password, choose Yes.</p>

<figure class="alignCenter">
        <img alt="[MySQL] MySQL install, settings - Mac With Homebrew — image 4" decoding="async" loading="lazy" src="/tistory/117/4.png"/>
</figure>

<p>Enter the password you want.</p>

<figure class="alignCenter">
        <img alt="[MySQL] MySQL install, settings - Mac With Homebrew — image 5" decoding="async" loading="lazy" src="/tistory/117/5.png"/>
</figure>

<h4><b>[Anonymous to the User]</b></h4>

<p>and the exit.</p>

<p>MySQL is a default setting to create anonymous users, but if you want to remove, let’s press Yes (writer has chosen Yes.)</p>

<figure class="alignCenter">
        <img alt="[MySQL] MySQL Installation, Settings - Mac With Homebrew — Image 6" decoding="async" loading="lazy" src="/tistory/117/6.png"/>
</figure>

<h4><b>[Root external access setup]</b></h4>

<p>And to make it impossible for root access from the outside with the setting whether it is only accessible to root in localhost or whether it is also possible from the outside, you must press Y.</p>

<figure class="alignCenter">
        <img alt="[MySQL] MySQL install, settings - Mac With Homebrew — image 7" decoding="async" loading="lazy" src="/tistory/117/7.png"/>
</figure>

<h4><b>[Test database can be deleted]</b></h4>

<p>Whether you’re going to delete the Test Database or not, if you enter Yes, you will delete all of the test database.</p>

<figure class="alignCenter">
        <img alt="[MySQL] MySQL install, settings - Mac With Homebrew — image 8" decoding="async" loading="lazy" src="/tistory/117/8.png"/>
</figure>

<h4><b>[Settings to use]</b></h4>

<p>Lastly, the question is whether to recharge the privilege table, when recharge you enter Y for the set content to be applied immediately.</p>

<figure class="alignCenter">
        <img alt="[MySQL] MySQL install, settings - Mac With Homebrew — image 9" decoding="async" loading="lazy" src="/tistory/117/9.png"/>
</figure>

<h3><b>3. Access to MySQL.</b></h3>

```bash
mysql -u root -p
```

<figure class="alignCenter">
        <img alt="[MySQL] MySQL install, settings - Mac With Homebrew — image 10" decoding="async" loading="lazy" src="/tistory/117/10.png"/>
</figure>
