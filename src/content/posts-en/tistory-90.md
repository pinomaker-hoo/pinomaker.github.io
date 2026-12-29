---
title: "Understanding HTTP Headers, Part 1"
description: "HTTP Header contains all the additional information required for HTTP transmission."
pubDate: "2022-08-22T21:29:47+09:00"
category: "CS/Network"
tistoryId: 90
---

<p>HTTP Header contains all the additional information required for HTTP transmission.</p>

<p>ex) server information, cache information, message body size ...</p>

<p>The latest RFC7230 provides expressed data through the message text, which is called payload.</p>

<p>Expression means the data that is actually available in a request or response, and the expression header provides the type of data, compressed information, data length, etc. which is the information that can interpret expression data.</p>

<h3><b>Speech of header.</b></h3>

<p>Expression header is used for both answers and requests, and there are four below.</p>

<ul>
<li>Content-type: expression data format</li>
<li>Content-Encoding: Expression Data Compression Methods</li>
<li>Content-Language: the natural language of expression data</li>
<li>Content-Length: The length of the data</li>
</ul>

<h4><b>Content-Type</b></h4>

<p>Description of the format of data, indicate the type of media and text encoding.</p>

<p>ex) text/html; charset=utf-8, application/json, image/png...</p>

<h4><b>Content-Encoding</b></h4>

<p>It is used to compress data, compress the data from where it is transmitted, add the encoding header, and discompress the information from where it is reading the data.</p>

<p>ex) gzip, deflate, identity...</p>

<h4><b>Content-Language</b></h4>

<p>expressing the natural language of data.</p>

<p>ex) ko, en, en-us...</p>

<h4><b>Content-Length</b></h4>

<p>It indicates the length of the data, byte unit. You should not use Transfet-Encoding.</p>

<h3><b>Content Negotiation (Content Negotiation)</b></h3>

<p>The negotiating header is only used when requested, and the client can ask for the preferred expression.</p>

<ul>
<li>Accept: Customer's preferred media type transmission</li>
<li>Accept-Charset: Customer preferred text encoding</li>
<li>Accept-Encoding: Compressed encoding preferred by the client</li>
<li>Accept-Language: the preferred natural language by the client</li>
</ul>

<h4><b>First of all.</b></h4>

<p>1. With quality values, you can give priority. You can give the value of 0 to 1 and the bigger the number, the higher the priority ranges, if missed, it is indicated as 1.</p>

```javascript
Accept-Language : ko-KR, ko;q=0.9, en-US;q=0.8
```

<p>2. The specific thing has a priority, and the example below is the priority.</p>

<p><span>text/palin;format=flowed &gt;&gt; text/plain &gt;&gt; text/* &gt;&gt; */*</span></p>

```javascript
Accept : text/*, */*, text/plain, text/plain;format=flowed
```

<p>3. Based on specific things, the type of media.</p>

<h3><b>Transmission</b></h3>

<p>There are four types of transmission.</p>

<ul>
<li>Simple transmission: how to specify and transmit Content-Length</li>
<li>Compressed transmission: In the way you specify content-Encoding, compressed and transmitted, the data volume is significantly reduced.</li>
<li>Divided transmission: Transfer-Encoding is a way to divide and send data.</li>
<li>Range Transfer: The way I send and specify the range of data that I wish.</li>
</ul>

<h3><b>General information.</b></h3>

<p>There are five general information.<b></b></p>

<ul>
<li>From: User's email information, usually not well used, is used as request from the search engine.</li>
<li>Referer: the previous web page address, used in requests, the input path analysis becomes possible and frequently used.</li>
<li>User-Agent: contains and uses the application information, client information, statistical information, etc. for the user, and it is possible to identify the occurrence of disorders.</li>
<li>Server: Software information on the original server to process requests</li>
<li>Date: The date the message was created.</li>
</ul>

<h3><b>Special information.</b></h3>

<ul>
<li>Host: the requested host information (domain), required and used in request.</li>
<li>Location: the route of the page, </li>
<li>Allow: Admissible HTTP Methods</li>
<li>Retry-After: The time the user must wait until the next request</li>
</ul>
