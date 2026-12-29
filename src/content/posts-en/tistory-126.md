---
title: "Cookies, Sessions, and Caching"
description: "Today we will study Cache, Cookie and Session."
pubDate: "2022-11-18T17:35:18+09:00"
category: "CS/Web"
tistoryId: 126
---

<blockquote>Reference source: https://mangkyu.tistory.com/69</blockquote>

<p>Today we will study Cache, Cookie and Session.</p>

<p>Why do you use Cache, Cookie and Session? HTTP is the same as Stateless Protocol and Connectionless Protocol.</p>

<h4><b>Stateless Protocol</b></h4>

<p>As a server processing method that does not have the status information of the Client, it does not retain the previous data in the second communication even if it has given and received data from the first communication with the Client.</p>

<h4><b>Connectionless Protocol</b></h4>

<p>When a client has requested to the server, sending the corresponding response to that request and then interrupting connection.</p>

<p>But in fact, there are many cases where data is needed. If the data is not retained, there are no previous data when you move the page or ask for it because it occurs when you log in again or request information again.</p>

<p>Therefore, it is easy to use the Cookie and Session in order to cope with Stateful's needs, the difference between the two is the location of storage of state information, the cookie is stored in the Client (user browser) and the Session is stored in the Server.</p>

<h3><b>Cookies and cookies</b></h3>

<p>It is a text data file that is stored in the user's browser and is included in the HTTP Header when it comes.</p>

<p>The cookie contains names, values, expiration period, route information and consists of Key and Value, and it is low-security for anyone who uses the computer of that user to easily verify the values entered in the cookie.</p>

<figure class="alignCenter">
        <img alt="Cookie, Session, Cache — Image 1" decoding="async" height="290" loading="lazy" src="/tistory/126/1.png" width="600"/>
</figure>

<h4><b>Cookie principle.</b></h4>

<p>Since there are no cookies in the first communication, the Client often receives cookies once sending requests to the Server, mainly through login requests. The server identifies that there is no cookie in the Request Header sent by the Client, and responds to the cookie stored in communication status (User information, manipulation status, etc.).</p>

<p>Then the Client created and retained the cookies contained in the received response, and from the next communication to sending requests to the server, I mainly used JsonWebToken in the cookie to verify whether Login is.</p>

<p>A cookie can store a total of 300 cookies in the Client, with more than 20 cookies per Domain being deleted from less used and one cookie can save 4KB.</p>

<p>Cookies are mainly used in automatic logging and visitor list storage, not viewing pop-ups, previous scrolling, etc.</p>

<h3><b>Session and session.</b></h3>

<p>Session is a cookie-based, user information file not stored in the browser to be managed on the server.</p>

<p>In the server, it is better secure than cookie to put information about users on the server, giving a Session ID to distinguish the client, keeping the web browser in the status of authentication until he connects to the server and closes the browser, but the more users are, the more companions are to occupy the memory of the server. You may be a server, and you can also be a server.</p>

<p>If there is no fixed time response, it is possible to set the information not to be retained, and this is the Session ID for the only server that gives the Client the identity when the Client sends a request.</p>

<figure class="alignCenter">
        <img alt="Cookie, Session, Cache — Image 2" decoding="async" loading="lazy" src="/tistory/126/2.png"/>
</figure>

<h4><b>Session principle.</b></h4>

<p>When the Client connects to the Server, when Session ID is issued, the Client uses a cookie for the Session ID. After that, when you ask the Server, the Session ID contains a cookie to the Request Header and the Server receives the Session ID to import the Client information in the Session, process requests and respond.</p>

<p>Session is mainly used when performing important security tasks, such as login.</p>

<h3><b>The Cache, Cache</b></h3>

<p>It refers to the temporary place that pre-copies the data or values you often use, and if you look at the layer structure of storage space below, cache can see that storage space is small and expensive instead of providing fast performance.</p>

<figure class="alignCenter">
        <img alt="Cookie, Session, Cache — Image 3" decoding="async" height="338" loading="lazy" src="/tistory/126/3.png" width="600"/>
</figure>

<p><span>Cache is<span> </span></span><span>Temporary place to pre-copy the data or values you frequently use</span><span>to indicate. As you can see in the storage layer structure below, Cache<span> </span></span><span>Storage space is small and expensive instead of providing fast performance.</span><span>to do. </span></p>

<p><span><span>Cache is</span> It is used as a temporary storage of resource files, and does not pass the server to load from the user's PC when accessing the same web page.</span></p>

<p><span>Previously used data is highly likely to be reused, so that such data (Image, Video, Audio, CSS, JS...) can be stored in a rapidly accessible storage and help improve the page loading speed.</span></p>

<p>If the memory that the CPU wants to refer is in the cache, <span>Cache Hit</span>In other words, if the memory does not exist in the cache. <span>Cache Miss</span>I say.</p>
