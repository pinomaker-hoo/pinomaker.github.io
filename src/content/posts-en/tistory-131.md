---
title: "Apache and Tomcat: How They Differ"
description: "If you have experience in server development, such as PHP, JSP, or who has statically distributed a website, you may have heard or used about Apache and Tomcat."
pubDate: "2023-01-04T00:46:05+09:00"
category: "DevOps/Server"
tistoryId: 131
---

<p>If you have experience in server development, such as PHP, JSP, or who has statically distributed a website, you may have heard or used about Apache and Tomcat.</p>

<p>When doing things like building a server to distribute Front and Server, I think you need to know more about Apache and Tomcat, so I’m going to study and post the clear content.</p>

<h3><b>1. Apache</b></h3>

<figure class="alignCenter">
        <img alt="About Apache and Tomcat and the Difference — Image 1" decoding="async" loading="lazy" src="/tistory/131/1.png"/>
</figure>

<p> Apache, which we often speak, means the Apache Software Foundation, not software, ASF, and what is created by that foundation is the Apache Http Server that we use and talk about a lot.</p>

<p> Apache Http Server is a Web Server, and Web Server, unlike WAS, is a statistic processing server, which responds to static Resource such as HTML, Css, and Image according to the client's request.</p>

<p> That is, Apache Server means a Web Server that deals with the HTTP requests requested by the client, and it seems that Tomcat that deals with dynamic resources appears because it can only deals with static resources such as HTML, CSS.</p>

<p> Apache Server is one of the most used web servers in the world today, and has a variety of features and it’s easy to build for many users, but only Apache itself is very heavy, Slowloris vulnerabilities have been found with Squid, big sites mainly use Nginx, lls.</p>

<h3><b>2. Tomcat</b></h3>

<figure class="alignCenter">
        <img alt="About Apache and Tomcat and the Difference — Image 2" decoding="async" height="266" loading="lazy" src="/tistory/131/2.png" width="400"/>
</figure>

<p>  Tomcat is an ASF Application Server, running a Java subblock and creating a Web Page containing JSP code. The difference between Apache and WAS is that it is possible to interact with DB connections and other programs.</p>

<p> Tomcat is a WAS server that can process Dynamic Resource requests that pass to the server. It means that you read the Dynamic Page, run the program and configure it into HTML to return it to Apache.</p>

<p> Tomcat can be used independently with the internal Web server, but it is also available with other Web servers such as Apache or llS, and to run Tomcat you need a JRE 1.1 or higher Java Run Time environment.</p>

<h3><b>3. and clean.</b></h3>

<p>Apache is a Web Server for the processing of static requests, and Tomcat is a WAS for the processing of dynamic requests, which was launched in the same ASF. The reason for Apahce Tomcat is that we use Web Server and WAS together most of the time, and both are often used together.</p>
