---
title: "Object-Oriented Programming in Spring"
description: "Spring is the framework of the object-oriented language Java, a framework that saves the characteristics of the object-oriented language and helps you develop a good object-oriented program."
pubDate: "2022-08-14T02:24:12+09:00"
category: "B.E/Spring"
tistoryId: 78
---

<blockquote>This post is Kim Jong-un's Spring Core Principles - The Basic Course Rules.<br/>Source and Sauce.<br/>https://www.inflearn.com/course/%EC%8A%A4%ED%94%84%EB%A7%81-%ED%95%B5%EC%8B%AC-%EC%9B%90%EB%A6%AC-%EA%B8%B0%EB%B3%B8%ED%8E%B8</blockquote>

<p>Spring is the framework of the object-oriented language Java, a framework that saves the characteristics of the object-oriented language and helps you develop a good object-oriented program.</p>

<h3><b>Programming of objects?</b></h3>

<p>Instead of seeing programming as a list of commands, it is defined as a gathering of independent units of "objects", each object can give and receive messages and process data.</p>

<p>Object-oriented programming has the advantages of making the program flexible and makes it easy to change.</p>

<h4><b>Multiplicity</b></h4>

<p>The characteristic of object-oriented programming is to distinguish the world by role and implementation.</p>

<figure class="alignCenter">
        <img alt="[Spring] Object Oriented Programming? — Image 1" decoding="async" loading="lazy" src="/tistory/78/1.png"/>
</figure>

<p>When the role and implementation, like the above image, are distinguished, the world becomes simple, flexible, and change is also convenient.</p>

<p>For example, changing what the existing code is linked to the driver and the car role (the car is k3) to an avangard means changing the vehicle not the driver code only to an avangard.</p>

<p>In Java, the role is the interface, and implementation develops the interface as a class, object.</p>

<p>When designing an object, it clearly distinguishes the role and implementation, first gives the role (interface) and creates the implementation object.</p>

<p>That means that diversity is possible to flexibly change the client without changing, and the implementation function of the server.</p>

<p>Object orientation in Spring is very important for diversity, and IoC and DI make it easy to handle roles and implementations.</p>
