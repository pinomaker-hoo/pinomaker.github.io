---
title: "HTTP Status Codes"
description: "The client’s request processing status is divided into five functions in response."
pubDate: "2022-08-12T22:34:35+09:00"
category: "CS/Network"
tistoryId: 76
---

<h3>HTTP status code.</h3>

<p>The client’s request processing status is divided into five functions in response.</p>

<ul>
<li>1XX (Informational): the request is received and processed</li>
<li>2XX (Successful): Request Normal Processing</li>
<li>3XX (Redirection): Additional action is required to complete the request</li>
<li>4XX (Client ERROR): The client error, the wrong grammatics, etc. does not allow the server to perform the function.</li>
<li>5XX (Server ERROR): Server error, the server cannot process normal requests.</li>
</ul>

<h4>2XX (Successful)</h4>

<p>Successfully processing the client’s request.</p>

<ul>
<li>200: Request Success</li>
<li>201: The request is successful, new resources are created</li>
<li>202: The request was received, but not processed.</li>
<li>204: The server has successfully completed the request, but there are no data to send to the text.</li>
</ul>

<h4>3XX (Redirection)</h4>

<p>The user needs additional action to complete the request.</p>

<h4>4XX (Client  ERROR)</h4>

<p>Clayant errors</p>

<ul>
<li>400 (Bad Request): The client makes a wrong request, so the server cannot process the request.</li>
<li>401 (Unauthorized): The client needs a certification for that resource.</li>
<li>403 (Forbidden): The server understood the request but refused approval.</li>
<li>404 (Not Found): No request resource can be found.</li>
</ul>

<h4>5XX(Server ERROR)</h4>

<p>server errors</p>

<ul>
<li>500 (Internal Server ERR): Serve error, 500 errors occurring in case of failure</li>
<li>503 (Service Unavailable): Service Unavailable</li>
</ul>
