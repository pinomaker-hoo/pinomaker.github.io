---
title: "Understanding Serverless Computing"
description: "Serverless is a word that I have been working as a developer recently.I know what about this concept but when someone else asked me what is Serverless?I didn't know enough to answer clearly.Serverless starring from SWYG..."
pubDate: "2023-04-21T00:27:46+09:00"
category: "DevOps/Server"
tistoryId: 142
---

<figure class="alignCenter">
        <img alt="" decoding="async" loading="lazy" src="/tistory/142/1.png"/>
    <figcaption>Source: www.techmagic.co/blog/how-serverless-deployment-works-best-practices-principles-examples/</figcaption>
</figure>

<h3><b>1. The serverless?</b></h3>

<p> Serverless is a word that I have been working as a developer recently. I know what about this concept, but what else is serverless for me? When I asked, I didn’t know the clear answer. I have participated in a serverless study at SWYG.</p>

<p> Serverless simply means “no server”. Does this mean that there is no server we develop? It is not. It is not necessary to manage a server, so it is called Serverless.</p>

<p> The job that server developers do is not simply to create an API using Spring boot or Node.js, etc. To know how to provide the client with the necessary API and manage the environment that distributes it at the same time, more resources enter this process than you think. This is the concept that serverless doesn’t need to be managed.</p>

<h3><b>2. BaaS? FaaS?</b></h3>

<p><b> There are two main methods of serving. Backend as a service is the short term of Baas and Function as a service.</b></p>

<ul>
<li><b>Baas (Backend as a Service) : Firebase...</b></li>
<li><b>Faas (Function as a Service) : Aws Lamda...</b></li>
</ul>

<h4><b>(1) Baas</b></h4>

<p> <b>Backend as a Service</b>In short, Baas is a service that is generally developed in the way it provides backend as a service and is focused on clients such as applications or web fronts. Developers can process business logic without developing and building separate servers but simply using the features of certification, DB, etc. provided by Baas.</p>

<p> Applications using BaaS are generally developed with a client-centered application such as SPA, Android. Customer service uses external services such as the certification, DB, user management, etc. provided by Baas to process most business logic.</p>

<h4><b>(2) Faas</b></h4>

<p> <b>Function as a Service</b>In short, Faas is a model running on the basis of an event, the logic created by the developer is well divided into functions units and uploaded to servers not directly managed by the user, these functions are determined conditions, cycle requests, etc. and trigger, so that the server runs itself.</p>

<p> Baas has stateless characteristics and, unlike Baas, it provides more control permits to developers who create customized applications and it has the same characteristic that only costs as much as they are called.</p>

<h3><b>3. The Serverless.</b></h3>

<h4><b>Benefits of Serverless</b></h4>

<p> Serverless can increase the productivity of developers and reduce operating costs. As mentioned above, building and operating an operating server directly than you think is a lot of resources being consumed, reducing the burden on it, and developers can spend more time on the application.</p>

<p> Using a common operating server means that you have to continue running and managing it for 24 hours, and the serverless model is available at a low cost to pay for cloud-based computer resources only as much as necessary.</p>

<p> Developers who want to simply create a service can easily create a service using Serverless in front, not building back ends and fronts each.</p>

<h4><b><span>The disadvantages of Serverless</span></b></h4>

<p><span> Servery looks good to hear, but still many companies are building and operating the servers directly, and mainly because servery is good to make a small project simple, it’s a big disadvantage that they don’t run their own servers and do not control logic.</span></p>

<p><span>The service provider may restrict the interoperability of components and affect the user system’s flexibility and customization. In the Baas environment, developers will rely on a service without code control permits.</span></p>

<figure class="alignCenter">
        <img alt="" decoding="async" loading="lazy" src="/tistory/142/2.png"/>
    <figcaption>Firebase use</figcaption>
</figure>

<h3><b><span>4. Possibility of Firebase</span></b></h3>

<p><span>The most representative service of Baas among Serverless is Firebase. I have been thinking about how to use Firebase.</span></p>

<figure class="alignCenter">
        <img alt="Let’s find out about Serverless! — Image 3" decoding="async" height="338" loading="lazy" src="/tistory/142/3.jpg" width="600"/>
</figure>

<h4><b><span>(1) Authentication, user authentication</span></b></h4>

<p><span> Firebase offers integrated service for user authentication. What should I do to create a social login using Oauth? On the back end or front side, Firebase provides this in the fact that it has to process Oauth authentications for each service and get Token to use it to obtain user information and that it has to develop each service.</span></p>

<p><span> Not only is Google, Facebook, Twitter that you frequently use, but it is also possible to verify and customize through emails and telephone numbers. It can be used to easily process user authentication and reduce development costs.</span></p>

<figure class="alignCenter">
        <img alt="Let’s find out about Serverless! — Image 4" decoding="async" loading="lazy" src="/tistory/142/4.png"/>
</figure>

<h4><b><span>Firebase Cloud Messaging, push notification</span></b></h4>

<p><span> Using the app, you can see the alarm coming out on your phone. I like the Instagram alarm, the CacaoTok message alarm. Firebase provides Firebase Cloud Messaging, FCM service. </span></p>

<p> The service allows us to send push alarms to the mobile phone of users who are using the application, and supports SDK and Sample Code for various platforms. You can use FCM to easily implement push alarms for mobile applications.</p>

<figure class="alignCenter">
        <img alt="Let’s find out about Serverless! — Image 5" decoding="async" height="342" loading="lazy" src="/tistory/142/5.png" width="600"/>
</figure>

<h4><b>(3) Cloud Firestore, NoSQL</b></h4>

<p> Firebase also supports NoSQL’s database services. If you’re going to get to Firebase, you’d usually have been the first time you’ve got to get to a database. Usually, it is a service that developers who develop applications use when they simply want to store data.</p>

<p> It is mainly used in applications, it can also be sufficiently used on the Web and it is also simple and easy to use in React etc. The official documents are well provided so that web front developers can easily build and use a database without building separate servers.</p>
