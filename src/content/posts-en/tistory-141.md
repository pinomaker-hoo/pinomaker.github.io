---
title: "DNS and Amazon Route 53"
description: "DNS (Domain Name System) is an address where one of the important elements when communicating using a network is the address that specifies the target, through that address you can specify the destination objects, or you can also notify the starting point objects."
pubDate: "2023-03-11T17:42:15+09:00"
category: "DevOps/AWS"
tistoryId: 141
---

<h3><b>The DNS?</b></h3>

<p> DNS (Domain Name System) is an address that defines the target when communicating using a network. You can also identify the destination target via that address, and you can also notify the destination target. There are different address systems on the network, but they usually use IP address systems.</p>

<figure class="alignCenter">
        <img alt="[AWS] DNS and Route53 — Image 1" decoding="async" height="300" loading="lazy" src="/tistory/141/1.png" width="600"/>
</figure>

<p> Let us hear for example. When I have developed a website and distributed it to an operating server, how can other users visit the websites I have developed? If I inform you of the website address as IP address 216.3.128.12, which is possible to visit through my website address, it’s just DNS to resolve that users may experience inconvenience to visit.</p>

<p> Using the DNS <a href="http://www.naver.com이나">by www.naver.com</a> <a href="http://www.google.com와">with www.google.com</a> Mapping the domain and IP addresses so that ordinary users can use the domain to visit the website.</p>

<h4><b>The DNS server.</b></h4>

<p>For the execution of services through DNS, a DNS server is required; DNS servers are classified in DNS interpreters and root name servers, TLD name servers, and authorized name servers.</p>

<figure class="alignCenter">
        <img alt="[AWS] DNS and Route53 — Image 2" decoding="async" height="382" loading="lazy" src="/tistory/141/2.png" width="500"/>
</figure>

<p><b>1. The DNS.</b></p>

<p> It serves as a mediator of the client and the name server, transmits DNS requests to the name server and transmits DNS answers to the client.</p>

<p><b>2. The root name server.</b></p>

<p> Returns the appropriate TLD Name Server information for DNS requests arising from DNS interpretation to the top name server of the DNS server.</p>

<p><b>3. TLD Name Server</b></p>

<p> .com, such as .net, retains all domain name information contained in the area as a top-level domain name server and returns the TLD Name Server authorized for DNS requests.</p>

<p><b>4. Authorized servers.</b></p>

<p> When the DNS interpreter receives an answer from a TLD name server, the verifier sends that response to the authorized name server, and generally the authorized name server is the last step to verify the IP address for the domain address requested.</p>

<h4><b>DNS Recode</b></h4>

<p> A series of characters used to set up for a domain is called DNS Recode, and there are different types as below.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>Name</td>
<td>and be</td>
<td>Name</td>
<td>and be</td>
</tr>
<tr>
<td>A</td>
<td>Maping IPv4 addresses</td>
<td>NS</td>
<td>Domain Name Server Identification</td>
</tr>
<tr>
<td>AAAA</td>
<td>Maping IPv6 addresses</td>
<td>SOAA</td>
<td>Domain area indication.</td>
</tr>
<tr>
<td>CNAME</td>
<td>Name of the domain name.</td>
<td>SRV</td>
<td>Identify the domain service.</td>
</tr>
<tr>
<td>MX</td>
<td>Email server.</td>
<td>TXT</td>
<td>The text map.</td>
</tr>
</tbody>
</table></div>

<figure class="alignCenter">
        <img alt="[AWS] DNS and Route53 — Image 3" decoding="async" loading="lazy" src="/tistory/141/3.png"/>
</figure>

<h4><b>Route53</b></h4>

<p> Route53 is a managed DNS service provided by AWS, which allows users to create host areas for the domain address purchased and purchased through Route53, build a name server and create records to process responses to DNS requests.</p>

<p> In Route53, you specify the record policy when creating records, and this routing policy refers to how you respond to DNS requests.</p>

<p><b>The Dean Rowling.</b></p>

<p>You can specify a specific one resource for the domain, and the values for the record can enter several but only one of them responds randomly.</p>

<p><b>Weight based routing.</b></p>

<p>Identify a number of resources for the domain, routing on the proportion to the value, and weight value is assigned by [objective weight/total weight sum] to set between 0 and 255.</p>

<p><b>Time of routing.</b></p>

<p>AWS region has resources and routes to the region that provides the best delay time. This means that Route53 will send the shortest delay to the target after identifying the delay time with the neighboring region and the region with resources on the user's location.</p>

<p><b>Disruptive measures.</b></p>

<p>To use if you want to configure active, passive disorder measures, specify the active among record values and rotating to the target and through periodic state verification the active resource is unable to communicate, change the passive object to the active target and rotating to that path.</p>

<p>Except for the above four things, there are geographical position routing and geographical nearby routing, multi-value response routing.</p>
