---
title: "Understanding Template Engines"
description: "Software that combines specified template forms and data to extract HTML documents"
pubDate: "2022-11-14T01:22:19+09:00"
category: "CS/Web"
tistoryId: 119
---

<blockquote>Reference site: https://velog.io/@hi_potato/Template-Engine-Template-Engine<b></b></blockquote>

<h3><b>Template Engine</b></h3>

<p>Software that combines specified template forms and data to extract HTML documents</p>

<p><b>Web Template Engine</b>It has the ability to separate View (Html) and Data Logic (DB), and the template engine is divided into server-side template engine and client-side template engine.</p>

<h3><b>Server Side Template Engine</b></h3>

<p>To place data imported from the server or from the DB or API in a predefined template and perform the role of transmitting HTML and to the client, the part statically used in the HTML code is created as a template and only the dynamically generated part (data) can act in the way that the template is placed in a specific location.</p>

<figure class="alignCenter">
        <img alt="Template Engine — Image 1" decoding="async" loading="lazy" src="/tistory/119/1.png"/>
</figure>

<p>If you see the principle of action, first when the Client receives a request, the data imported from the DB or API is placed in the predefined Template and then drawn HTML from the server and then transferred to the Client.</p>

<p>The important thing here is that the data is rendered from the Server and transferred to the Client in HTML format.</p>

<h3><b>Client Side Template Engine</b></h3>

<p>You can create codes in the HTML format, play a role that dynamically draw DOMs and is responsible for the process of receiving data and dynamically drawing DOM objects.</p>

<figure class="alignCenter">
        <img alt="Template Engine — Image 2" decoding="async" loading="lazy" src="/tistory/119/2.png"/>
</figure>

<p>That is, to make a common frame in the client pre-template, to import the necessary data from the server, to place the data in the template and to draw dynamically into the DOM object, where the important thing is that the data from the server is received and the rendering made in HTML is done in the client.</p>

<p>The template engine has the same advantages as below.</p>

<h4><b>You can reduce many codes. </b></h4>

<p>Most template engines use simple grammatics compared to the traditional HTML.</p>

<h4><b>Reuse is high.</b></h4>

<p>The data on the same design page can be changed.</p>

<h4><b>Enough for maintenance.</b></h4>

<p>Create one template and render multiple pages.</p>
