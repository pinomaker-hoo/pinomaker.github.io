---
title: "What Is Node.js?"
description: "The software platform used for the development of scalable network applications (especially Server Side), uses Javascript to have high processing performance through log blocking I/O and single-strand event loop."
pubDate: "2022-11-14T13:29:59+09:00"
category: "B.E/Node JS"
tistoryId: 120
---

<figure class="alignCenter">
        <img alt="[Node.js] Node.js? — Image 1" decoding="async" loading="lazy" src="/tistory/120/1.jpg"/>
</figure>

<h3><b>Node.js</b></h3>

<p>The software platform used for the development of scalable network applications (especially Server Side), uses Javascript to have high processing performance through log blocking I/O and single-strand event loop.</p>

<p>It includes a built-in HTTP server library, which allows operations from the web server to be possible without separate software such as Apache, making it possible for more control in the server’s behavior. </p>

<p>Node.JS was in 2009. <span>by Ryan Dahl <span><span> </span>Inangural JSConf EU conference announced that JavaScript until the birth of Node.js was a language used only in Frontend. It was used as a use to deal with dynamic pages in web services that were simply HTML and CSS, mainly inserted and used as &lt;script&gt; tags but the code inserted in the browser is exposed and vulnerable to security, so it has been used many but only script language.</span></span></p>

<p><span><span>But the appearance of Node.js has made it possible to build servers using Javascrip, which has become a great advantage that the same language can be used in Frontend and Backend, improved productivity if the same developers develop with FullStack, and communications are good even if Frontend and Backend are separated. In 2008, Google launched Chrome and built the Javascript Engine V8 into Chrome, which improved the speed of JavaScript.</span></span></p>

<figure class="alignCenter">
        <img alt="[Node.js] Node.js? — Image 2" decoding="async" loading="lazy" src="/tistory/120/2.png"/>
</figure>

<h3><b>NPM</b></h3>

<p>Node Package Manager, the Node.js package management system</p>

<p>Node.js uses NPM to enroll the Node.js-based library that anyone has created to publish it to others, and if you want private, you can pay for it and register privately. The number of packages registered in NPM is currently 1.9 million by March 2022. The majority of the source code is being published on GitHub, GitHub has acquired NPM and GitHub is owned by MicroSoft, so in fact NPM is led by MicroSoft.</p>

<h3><b>One single shredd event-based mode.</b></h3>

<p>Node.JS works in an event-based non-blocking I/O mode driven by a single shredd. When a task request comes in one time, the method of creating and allocating scratches to process each task is multi-scratch method, so processing multiple tasks at the same time has a fast advantage of work processing speed but it takes a lot of effort to manage shared resources and often does not get out of the rock with incorrect synchronization. It is also important to consume memory every time the shredder increases, so memory management is also important.</p>

<p>But Node.js is to process the task in one shredd as a non-motion, in fact in the application it is a single shredd but in the background it is to make the shredd pool to process the task, the developer can create easy codes so that Liibuv5 included in Node.js does not directly manage the shredd pool and will play its role.</p>

<h3><b>Advantages of Node.js</b></h3>

<p>Node.js is a single-shared event-based non-motion method that does not put a large burden on the server’s resources, which is suitable for the development of large-scale network applications. However, if there is a problem in one shredd when using only one shredd, there is the risk of a total error.</p>

<p>Node.js has a disadvantage that the performance is down compared to the processing speed of compiler language, but the performance of the server continues to develop and the performance of the V8 engine continues to improve so there is no color in the development as a server and implementation of complex functions in an unmotionary way, the addictiveness falls down or callback falls into hell, promise and async/await are introduced with almost a problem Disappeared .</p>
