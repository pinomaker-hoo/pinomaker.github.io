---
title: "Web Servers and Web Application Servers"
description: "Before learning about Web Server and WAS, let’s learn about Static Pages and Dynamic Pages."
pubDate: "2023-01-01T20:46:07+09:00"
category: "DevOps/Server"
tistoryId: 129
tags: ["cs", "apache", "web", "server", "WAS", "Programming", "Development", "Tomcat", "webserver"]
---

<blockquote>The data.<br/>https://gmlwjd9405.github.io/2018/10/27/webserver-vs-was.html<br/>https://melonicedlatte.com/web/2019/06/23/210300.html</blockquote>

<p>Before learning about Web Server and WAS, let’s learn about Static Pages and Dynamic Pages.</p>

<h3><b>1. Static Pages, Dynamic Pages</b></h3>

<figure class="alignCenter">
        <img alt="Learn about Web Server and WAS! — Image 1" decoding="async" loading="lazy" src="/tistory/129/1.png"/>
</figure>

<h4><b>Static pages (static pages)</b></h4>

<p> The static page means a non-changing page, the content within it depends on time or whether you are logged in, such as YouTube, Facebook, Instagram’s main page, etc. does not fluctuate and does not change like corporate introduction.</p>

<p> When requested, the Web Server receives the file path and name to return static files such as HTML that match them, which must always return the same page.</p>

<p> The statistical page means files stored on your computer, such as Image, HTML, Css and Javascript.</p>

<h4><b>Dynamic Pages (Dynamic Pages)</b></h4>

<p> A dynamic page means a static page that changes the opposite. To show different content depending on who has logged in, such as YouTube, the main window of Facebook or time-by-time, which is to return the Contents that correspond to him depending on the person receiving the request.</p>

<p> This is the result created through a program running by Web Server.</p>

<h3><b>2. Web Server, WAS</b></h3>

<figure class="alignCenter">
        <img alt="Learn about Web Server and WAS! — Image 2" decoding="async" loading="lazy" src="/tistory/129/2.png"/>
</figure>

<h4><b>(1) Web Server</b></h4>

<p> Web Server is divided into software and hardware. Hardware means a computer where Web Server is installed, and software means a computer program that receives HTTP request from the client, i.e. the web browser to provide static content, Html, Css, Image, etc.</p>

<p> Web Server is based on the HTTP protocol to be responsible for the ability to respond to the services by receiving the client’s request, and according to the request, it will select and perform two functions properly.</p>

<p> The first is providing static content that will provide direct resources without passing WAS, and the second is providing Dynamic Content, sending the customer's requests to WAS, and communicating the results processed by WAS to the client.</p>

<p> Web server includes Apache Server, Nginx and LLs.</p>

<figure class="alignCenter">
        <img alt="Learn about Web Server and WAS! — Image 3" decoding="async" height="218" loading="lazy" src="/tistory/129/3.png" width="700"/>
</figure>

<h4><b>(2) Container</b></h4>

<p> Container is a software module that processes Dynamic Data and generates it into Static Page. When a user logs in and enters the My Page menu, the information that will appear, such as name, email, and contacts, will change depending on who you are. When the user's request comes, the Web Server can only send static elements to the client, and because the parts that must be processed dynamically cannot be processed, Container will process these parts instead.<span> It is a module that creates and sends static files to the Web Server.</span></p>

<p><span> From the client side, using the developer tool to look at the files, it is convenient to see that all the source codes made with php and ejs files are transmitted into HTML, which processes the parts in that file to be dynamically processed, and if you think it has been transmitted to the client after making a static file. </span></p>

<p><span> Therefore, the code part processed with PHP, JS, etc. cannot be seen in the client, and Java-based servers use a lot of sublites.</span></p>

<figure class="alignCenter">
        <img alt="Learn about Web Server and WAS! — Image 4" decoding="async" height="449" loading="lazy" src="/tistory/129/4.jpg" width="600"/>
</figure>

<h4><b>(3) WAS, Web Application Server</b></h4>

<p> WAS is a short term of Web Application Server, which is created to provide dynamic content that requires various logical processing such as Database searches. The HTTP protocol can be seen as a middleware (software engine) that performs applications to computers or devices, and it is also called Web Container (web container), Servlet Container (sublet container).</p>

<p> A server that deals with dynamic requests from a web server, which is seen as a server attached to Web Server and Container, WAS is the driving environment that can run JSP, EJS, PHP, and Servlet.</p>

<p> WAS was created for the purpose of structurally separating and processing Web Server functions, and is mainly performed as a DB server in distributed environments that treat functions such as distributed transactions, security, messaging, and scratch processing.</p>

<p> Currently, the Web Server with WAS has no big difference in performance in processing static content, and the main features of WAS are as below.</p>

<ul>
<li>Providing the program running environment and DB access functionality</li>
<li>Multiple transaction management functions.</li>
<li>Business logic to work.</li>
</ul>

<p> WAS includes Tomcat, JBoss and Jeus.</p>

<h3><b>3. Why to Difference Web Server and WAS</b></h3>

<h4><b>Why a Web Server is needed</b></h4>

<p>If you think about the process of sending static content to a client, such as image files, JPEG-like static files are not going together when HTML is sent to the client, but first sending HTML and then sending the image file when the client requires the image that needs to fit it back to the server.</p>

<p>Using a Web Server, you can send the Static File quickly without going to Application Server, which in Web Server distributes functions to process only static content, reducing the server’s burden.</p>

<h4><b>Why WAS is needed</b></h4>

<p>The Web Page we see is Css, Image and static content, of course, the Danymic Content that varies according to the request all exists, must provide appropriate content in accordance with the user's request. If you only use the Web Server, it is almost voluntarily impossible to make the service and pre-create all the result values for the user's desired request. </p>

<p>Thus, through WAS, the data that corresponds to the request can be imported from the Database and logically then created and provided results and resource efficiently used.</p>

<h4><b>Why should both Web Server and WAS be used</b></h4>

<p> Web Server can only process static content and WAS can also process dynamic content. So the idea that WAS can not perform all functions is not right to separate the functions and prevent the server's load.</p>

<p> WAS is overwhelming to process DB searches or various logic, simple static content is efficient to be delivered by a Web Server quickly to the client, WAS is also a server for providing dynamic content in default, and if the Static Content request is processed by WAS, it will be processed by static FIle. As a result of increasing load, delay in Dynamic Content processing and slow speed, the user experience cannot be satisfied.</p>

<p> You can also physically separate Web Server and WAS to improve security using Web Server for encryption processing for SSL, or connect multiple WASs. </p>

<p> The Web Server can be used for Load Balancing, it will also be beneficial to the processing of Fail Over and Fail Back, and in cases such as large-scale web services, it can easily respond to the disruption overcoming the obstacles to operate 24 hours without interruption from the Web Server and WAS, which means that the Web Server has made a mistake. If the WAS is restarted after it is not used, the user will not feel any mistakes.</p>

<p> PHP and Java Application can be used together to provide multiple web services, and it is efficient if access-access IP management, session management, etc. is done on the Web Server.</p>

<p> Finally, we use both Web Server and WAS properly to reduce the burden on the server and provide services through efficient resource management.</p>
