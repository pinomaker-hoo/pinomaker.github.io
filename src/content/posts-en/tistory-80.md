---
title: "Spring: IoC, Dependency Injection, and Containers"
description: "The basic program is that the client implementation object has created and connected the server implementation object it needs itself, which means that the implementation object has controlled the control flow of the program."
pubDate: "2022-08-14T02:47:33+09:00"
category: "B.E/Spring"
tistoryId: 80
---

<blockquote>This post is Kim Jong-un's Spring Core Principles - The Basic Course Rules.<br/>Source and Sauce.<br/><a href="https://www.inflearn.com/course/%EC%8A%A4%ED%94%84%EB%A7%81-%ED%95%B5%EC%8B%AC-%EC%9B%90%EB%A6%AC-%EA%B8%B0%EB%B3%B8%ED%8E%B8">https://www.inflearn.com/course/%EC%8A%A4%ED%94%84%EB%A7%81-%ED%95%B5%EC%8B%AC-%EC%9B%90%EB%A6%AC-%EA%B8%B0%EB%B3%B8%ED%8E%B8</a></blockquote>

<h3><b>Inversion of Control (Inversion of Control)</b></h3>

<p>The basic program created and connected the client implementation objects that they need themselves to server implementation objects. This means that the implementation object has controlled the program’s control flow.</p>

<p>But if there is AppConfig, the implementation objects are responsible only for running their own logic and all control flows are taken by AppConfig.</p>

<p>AppConfig is determining what implementation to which role it will be connected, managing the control flow of the program directly and not externally. <span>IoC</span> It is called control.</p>

<h3><b>Dependency Injection (Dependency Injection)</b></h3>

<p>The implementation chain class (object) depends on the role (interface), and it is unknown which implementation will be used.</p>

<p>The dependence relationship must be considered by distinguishing the statistic class dependence relationship from the dynamic object dependence relationship that is determined at the time of execution.</p>

<p>A static class-dependence relationship can be easily judged by the import of the class, and can be analyzed without running an application.</p>

<p>The co-operative object dependence relationship is a dependence relationship linked with the reference of the actual object instances generated at the time of execution of the application. </p>

<h3><b>IoC container, DI container</b></h3>

<p>AppConfig, such as creating and managing objects while connecting dependence relationships, is called IoC containers, DI containers.</p>
