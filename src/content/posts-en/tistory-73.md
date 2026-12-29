---
title: "Understanding HTTP"
description: "H yper T ext T ransfer P rotocol"
pubDate: "2022-08-10T10:33:52+09:00"
category: "CS/Network"
tistoryId: 73
---

<h3>HTTP</h3>

<p><b>H</b>yper<b>T</b>ext <b>T</b>ransfer <b>P</b>rotocol</p>

<h4>Specifications of HTTP</h4>

<ul>
<li>Clint server rescue.</li>
<li>Stateless Protocol, Unconnected</li>
<li>HTTP Message</li>
<li>Simplicity, Possibility of Expansion</li>
</ul>

<h4>The HTTP version</h4>

<ul>
<li>HTTP/1.1: TCP -&gt; mainly using the version</li>
<li>HTTP/2 : TCP</li>
<li>HTTP/3 : UDP</li>
</ul>

<h4>1. Client and Server Rescue</h4>

<p>The client and the server receive requests and answers.</p>

<p>The client sends requests and awaits answers, and the server creates results for requests and responds.</p>

<figure class="alignCenter">
        <img alt="[Http] Let’s learn about HTTP. — Image 1" decoding="async" height="211" loading="lazy" src="/tistory/73/1.png" width="500"/>
</figure>

<h4>2. Stateless Protocol (Stateless Protocol)</h4>

<p>Since the server does not preserve the client's status, the server is highly scalable, but the client needs to continually transmit additional data.</p>

<h4>3. Unconnected</h4>

<p>HTTP is a model that does not keep connections, which allows server resources to be used very efficiently.</p>

<p>But to have a TCP/IP connection, 3 Way HandShake time will be added and there is a limit that many resources will be downloaded together but HTTP continuous connection can be solved.</p>

<h4>4. HTTP Message</h4>

<p>HTTP is a message that consists of the starting line, request header, empty line, and text.</p>

<p>The starting line contains the request message [methode, request object, HTTP version], and the response message contains [version, state code, reason phrase].</p>

<p>The header contains all the additional information required for HTTP transmission.</p>

<p>Body contains the data required for requests and answers.</p>

<figure class="alignCenter">
        <img alt="[Http] Let’s learn about HTTP. — Image 2" decoding="async" height="311" loading="lazy" src="/tistory/73/2.png" width="500"/>
</figure>
