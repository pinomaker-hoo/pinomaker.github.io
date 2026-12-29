---
title: "The Singleton Pattern in Spring"
description: "Spring was created to support enterprise online service technology, and most spring applications are web."
pubDate: "2022-08-29T23:34:25+09:00"
category: "B.E/Spring"
tistoryId: 106
---

<blockquote>This is the story of Kim Jong-un’s Spring Core Course.</blockquote>

<p>Spring was created to support enterprise online service technology, and most spring applications are web.</p>

<p>The web mainly causes requests from multiple clients at the same time, and when requests come, it generates objects every time the customer traffic is 100 per second, causing a serious memory loss that generates 100 objects per second.</p>

<p>This is called a single-ton pattern to create one object to solve that problem, and to design it to share, to make efficient development.</p>

<figure class="alignCenter">
        <img alt="[Spring] Singleton Pattern — Image 1" decoding="async" height="246" loading="lazy" src="/tistory/106/1.png" width="500"/>
</figure>

<h3><b>The Single Tone Pattern</b></h3>

<p>The single-ton pattern is a design pattern that ensures that only one instance of the class is generated.</p>

<p>This should prevent two or more object instances from generating, and use a private generator to prevent new keywords from being used randomly from outside.</p>

<p>Singleton has the advantage of preventing memory loss, but there are many disadvantages.</p>

<ul>
<li>There are many codes that implement single-ton patterns.</li>
<li>Depending relationship, the client is dependent on specific class and breaches DIP.</li>
<li>When the client is dependent on a specific class, it is likely to violate the OCP principle.</li>
<li>Difficult to test.</li>
<li>It is difficult to change or initiate internal properties.</li>
<li>It is difficult to create a child class as a private generator.</li>
<li>Flexibility is falling.</li>
<li>It is also called antipatron.</li>
</ul>

<h3><b>The single container</b></h3>

<p>Spring containers solve the problem of the single-ton patterns, managing the object instances as a single-ton, playing the role of a single-ton container. This means that the ability to generate and manage singletons is called Singleton Registry.</p>

<p>Thanks to the spring container, it can solve all the disadvantages of the Singleton patterns while keeping the objects in a single tone to prevent memory loss, not having to enter the dirty code for the Singleton patterns, and freely use the Singleton from DIP, OCP, Test, Privite Generator etc.</p>

<figure class="alignCenter">
        <img alt="[Spring] Singleton Pattern — Image 2" decoding="async" loading="lazy" src="/tistory/106/2.png"/>
</figure>

<h3><b>The Single Tone Mode.</b></h3>

<p>The single-ton method requires several clients to share one object instance, not to be designed as statefull, but to be designed as stateless.</p>

<p>You should not have any fields that depend on a specific client, and you should not be able to modify the fields by the client.</p>

<p>It should be possible to read only in advance, and use the local variables, parameters, etc. instead of the fields.</p>

<p>If you design statefull, the single-ton sharing of one object, the field value of the object can be strangely modified and cause a big error.</p>
