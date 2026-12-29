---
title: "The NestJS Request Lifecycle"
description: "Follow a request through the NestJS lifecycle, from middleware to the response."
pubDate: "2024-05-16T22:39:29+09:00"
category: "B.E/Nest JS"
tistoryId: 162
---

<blockquote>Reference data: https://docs.NestJS.com/faq/request-lifecycle</blockquote>

<h3><b>00. Before entering</b></h3>

<p>This post is from Nestlé. <b>Request</b>accepted. <b>Response</b> How to do it until it goes, <b>NestJS Request Lifecycle</b>A clear text about it.</p>

<p>Only the official documents were presented on this part.</p>

<h3><b>01. NestJS Lifecycle</b></h3>

<p>The image below is a simulation of the life cycle of NestJS. When HTTP Request enters, it will pass through the Middleware, Guard, Interceptor, Pipes, Controller, and Interceptor to be Response.</p>

<p>The unusual thing here is the Filter part, and unlike other frameworks, the Filter in NestJS will be used for the purpose of processing Exception. I will deal with the part.</p>

<figure class="alignCenter">
        <img alt="NestJS Request Lifecycle — Image 1" decoding="async" loading="lazy" src="/tistory/162/1.png"/>
</figure>

<h3><b>02. Midleware</b><b></b></h3>

<p><a href="https://docs.nestjs.com/middleware" rel="noopener" target="_blank">Documentation | NestJS - A progressive Node.js framework</a> — Nest is a framework for building efficient, scalable Node.js server-side applications. It uses progressive JavaScript, is built with TypeScript and combines elements of OOP (Object Oriented Programming), FP (Functional Programming), and FRP (Functional Rea</p>

<p>NestJS’s Middleware is the same as Express’s Middleware. You can access the Request and Response objects, call next() to move to the following function and call the following midware function in the stack.</p>

<p>Middleware will run the Module Middleware after running from what is declared. Express is performed in order.</p>

<h3><b>03. Guard</b></h3>

<p><b><a href="https://docs.nestjs.com/guards" rel="noopener noreferrer" target="_blank">https://docs.nestjs.com/guards</a></b></p>

<p><a href="https://docs.nestjs.com/guards" rel="noopener" target="_blank">Documentation | NestJS - A progressive Node.js framework</a> — Nest is a framework for building efficient, scalable Node.js server-side applications. It uses progressive JavaScript, is built with TypeScript and combines elements of OOP (Object Oriented Programming), FP (Functional Programming), and FRP (Functional Rea</p>

<p>Guard is a class that deals with one responsibility. Depending on the specific conditions existing in Runtime, it determines whether a request will be processed by the Router. For example, you can create AccessGuard, RoleGuard, etc. to process authentication or authentication.</p>

<p>Usually, in Express, the processing of authentications is processed by Middleware but NestJS uses Guard for several reasons. I will deal with it on my own. </p>

<p>The Guard starts with the Global Guard and runs in the controller guard, Routing Guard order.</p>

<h3><b>04. Interceptor</b></h3>

<p><a href="https://docs.nestjs.com/interceptors" rel="noopener" target="_blank">Documentation | NestJS - A progressive Node.js framework</a> — Nest is a framework for building efficient, scalable Node.js server-side applications. It uses progressive JavaScript, is built with TypeScript and combines elements of OOP (Object Oriented Programming), FP (Functional Programming), and FRP (Functional Rea</p>

<p>NestJS’s Interceptor is a feature inspired by AOP, and you can take ExcutionContext, CallHandler as a factor to handle various logic.</p>

<p>The interceptor allows logic below.</p>

<ul>
<li>Additional logic binding before/after the method run</li>
<li>Convert returned results from the function.</li>
<li>Conversion of exceptions occurring in the function</li>
<li>Extension of the basic function.</li>
<li>Complete functioning under certain conditions.</li>
</ul>

<h3><b>05. Pipes</b><b></b></h3>

<p><a href="https://docs.nestjs.com/pipes" rel="noopener" target="_blank">Documentation | NestJS - A progressive Node.js framework</a> — Nest is a framework for building efficient, scalable Node.js server-side applications. It uses progressive JavaScript, is built with TypeScript and combines elements of OOP (Object Oriented Programming), FP (Functional Programming), and FRP (Functional Rea</p>

<p><b>NestJS's Pipe can implement two things. </b></p>

<ul>
<li>Convert: Convert input data to the desired format (number -&gt; string or string -&gt; number..)</li>
<li>Validity verification: evaluates and transmits input data only if valid, otherwise there is an exception.</li>
</ul>

<h3><b>06. Filter</b><b></b></h3>

<p><a href="https://docs.nestjs.com/exception-filters" rel="noopener" target="_blank">Documentation | NestJS - A progressive Node.js framework</a> — Nest is a framework for building efficient, scalable Node.js server-side applications. It uses progressive JavaScript, is built with TypeScript and combines elements of OOP (Object Oriented Programming), FP (Functional Programming), and FRP (Functional Rea</p>

<p>NestJS’s Filter does not prioritize the overall settings, that is, it progresses in the Routing Filter -&gt; Controller Filter -&gt; Global Filter order, and exceptions can not be transmitted from the filter to the filter because they detect exceptions in the Routing Filter can be detected by the Controller or Global. No is.</p>

<h3><b>07. to finish.</b></h3>

<p>Today I’ve made a simple review of NestJS’s Request Lifecycle, and I think it would be best to fix one by one for each element in that LifeCycle.</p>
