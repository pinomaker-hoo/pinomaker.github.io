---
title: "Creating a Spring Container"
description: "ApplicationContext is called a spring container, an interface."
pubDate: "2022-08-22T21:58:58+09:00"
category: "B.E/Spring"
tistoryId: 91
---

<blockquote>This post is Kim Jong-un's Spring Core Principles - The Basic Course Rules.<br/>Source and Sauce.<br/>https://www.inflearn.com/course/%EC%8A%A4%ED%94%84%EB%A7%81-%ED%95%B5%EC%8B%AC-%EC%9B%90%EB%A6%AC-%EA%B8%B0%EB%B3%B8%ED%8E%B8</blockquote>

```java
ApplicationContext applicationContext = new AnnotationConfigApplicationContext(Appconfig.class)
```

<p><span>ApplicationContext</span>It is called a spring container, an interface.</p>

<p>Spring containers can create XML or anotation-based Java settings classes, but today they use a lot of anotations.</p>

<figure class="alignCenter">
        <img alt="[Spring] Spring container generation — image 1" decoding="async" loading="lazy" src="/tistory/91/1.png" width="500"/>
</figure>

<p>When creating a spring container, you need to specify the configuration information, and in such examples <span>AppConfig.class</span>It was established as information.</p>

<figure class="alignCenter">
        <img alt="[Spring] Spring container generation — image 2" decoding="async" loading="lazy" src="/tistory/91/2.png"/>
</figure>

<p>When generating a spring container, the Spring Vine is registered using class information transmitted to parameters.</p>

<p>The empty name uses the method name, but it can be given directly, and the important thing is that the empty name should always give a different name.</p>

<p>The spring container is referring to the setting information (AppConfig) and infuses the dependence relationship (DI).</p>

<p>Spring is a phase in which Vine generates and dependency relationships are infected, but when it is called Java code, the dependency relationships are also processed at once.</p>
