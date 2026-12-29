---
title: "Finding Your Current Directory in the Linux Terminal"
description: "When using Visual Studio Code or using various terminals, such as Git Bash, people who are not familiar with the terminals will make a lot of mistakes in route settings."
pubDate: "2022-05-09T11:13:44+09:00"
category: "DevOps/OS"
tistoryId: 36
---

<p>When using Visual Studio Code or using various terminals, such as Git Bash, people who are not familiar with the terminals will make a lot of mistakes in route settings.</p>

<p>When using the terminal, each command line has the current terminal route written.</p>

<blockquote>The path used in this example: /documents</blockquote>

<figure class="alignLeft">
        <img alt="[Linux] Check the terminal route. — Image 1" decoding="async" height="306" loading="lazy" src="/tistory/36/1.png" width="500"/>
</figure>

<p>The Visual Studio Code.</p>

<blockquote>Posts by: /documents/project</blockquote>

<figure class="alignLeft">
        <img alt="[Linux] Check the terminal route. — Image 2" decoding="async" height="300" loading="lazy" src="/tistory/36/2.png" width="500"/>
</figure>

<h4>create-react-app test</h4>

<p>If you are creating a react project through the create-react-app, there would be a folder called test on your current path.</p>

<p>But your terminal path is not a generated test folder, but still documents/project.</p>

<p>Therefore, you use the terminal command to set the route or open the test folder generated through the folder heater and take the terminal path.</p>

<figure class="alignLeft">
        <img alt="" decoding="async" height="300" loading="lazy" src="/tistory/36/3.png" width="500"/>
    <figcaption>The route is document/project.</figcaption>
</figure>

<figure class="alignLeft">
        <img alt="" decoding="async" loading="lazy" src="/tistory/36/4.png" width="500"/>
    <figcaption>When selecting the test folder to open the folder, the terminal path is documents/project/test</figcaption>
</figure>
