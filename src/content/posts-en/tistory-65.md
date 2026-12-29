---
title: "Internet Communication: IP, TCP and UDP, Ports, and DNS"
description: "TCP package information: department port, arrival port, transfer control, order, verification information."
pubDate: "2022-07-19T23:50:24+09:00"
category: "CS/Network"
tistoryId: 65
tags: ["IP", "PORT", "DNS", "tcp", "udp"]
---

<h4>IP (<span>I</span>nternet <span>P</span>Rotocol -&gt; Internet Protocol</h4>

<ul>
<li>Transfer of data to the IP address.</li>
<li>Transfer of data to the communications unit called Packet.</li>
<li>Configuration of the package: Start IP address, Arrival IP address, data</li>
</ul>

<p>The IP.</p>

<ul>
<li>Connectionless: A packet is sent even if its destination is unavailable.</li>
<li>Unreliability: In the middle, the package may not be lost or arrive in order.</li>
<li>Program Difference: If there are two or more programs that communicate from the server used on the same IP address, it is not different.</li>
</ul>

<hr/>

<h4>TCP (<span>T</span>ransmission <span>C</span>ontrol <span>P</span>Rotocol -&gt; Transfer Control Protocol</h4>

<ul>
<li>TCP 3 way handshake: Data transmission after connection</li>
<li>Data Transfer Guarantee: Check if the package is missing</li>
<li>Order Guarantee: Possible for delivery according to the order of the package</li>
<li>Protocols that can be trusted.</li>
<li>Most of the TCPs are used.</li>
</ul>

<p>TCP package information: department port, arrival port, transfer control, order, verification information. </p>

<p>TCP 3 way handshake -&gt; Connection direction</p>

<p><span>SYN: Access request ACK: Request acceptance</span></p>

<ol>
<li>Client sends SYN to the server.</li>
<li>The server sends SYN + ACK to the client.</li>
<li>Client sends ACK to the server.</li>
<li>Transfer of data.</li>
</ol>

<p><span>Not a physical connection.</span></p>

<hr/>

<h4>UDP (<span>U</span>ser <span>D</span>atagram <span>P</span>rotocol) -&gt; User Data Graph Protocol</h4>

<ul>
<li>It is almost unfunctional, so it is similar to the white shell.</li>
<li>It adds only the port and checks.</li>
<li>Data transmission and order is not guaranteed, but it is simple and fast.</li>
</ul>

<hr/>

<h4>PORT -&gt; Differentiate processes within the same IP address</h4>

<ul>
<li>0 to 65535: Possible assignment</li>
<li>0 to 1023: As a well-known port, it is best not to use.</li>
<li>FTP : 20, 21</li>
<li>TELNET : 23</li>
<li>HTTP : 80</li>
<li>HTTPS : 443</li>
</ul>

<hr/>

<h4>DNS (<span>D</span>omain <span>N</span>ame <span>S</span>ystem) -&gt; Domain Name System</h4>

<ul>
<li>IP addresses may be changed, and it is difficult to remember.</li>
<li>The same role as the telephone number.</li>
<li>Convert the domain name to IP address</li>
</ul>

<p>DNS Server</p>

<ol>
<li>Request to DNS server.</li>
<li>DNS server responds to IP address.</li>
<li>Access to the IP address.</li>
</ol>
