---
title: "Understanding AWS VPC Endpoints"
description: "If you need to communicate with the AWS Public Service or other VPCs in a generated VPC, communication is usually done through the public network, an external Internet area."
pubDate: "2023-01-31T23:28:22+09:00"
category: "DevOps/AWS"
tistoryId: 137
---

<h3>VPC Endpoint (VPC EndPoint)</h3>

<p>If you need to communicate with the AWS Public Service or other VPCs in a generated VPC, communication is usually done through the public network, an external Internet area.</p>

<figure class="alignCenter">
        <img alt="" decoding="async" height="432" loading="lazy" src="/tistory/137/1.png" width="600"/>
    <figcaption>VPC and AWS Public Service</figcaption>
</figure>

<p> To access most of the services offered by AWS, public network communication is required. But if resource needs to be generated on a isolated Private Subnet to meet strong security requirements, such as financial services, it is of course impossible to communicate through the Public Network. </p>

<p> As a result, Private Subnet also provides the VPC endpoint feature, which is the ability to provide secure communications through AWS Public Service and Private Network.</p>

<p> VPC Endpoint is a Private Access feature that is directly accessible to AWS’s Public Service or direct-generated AWS Service, rather than access through external Internet interfaces.</p>

<p> That is, when we try to access S3 from the VPC that we created directly, it is possible to have a private connection within AWS through the endpoint function of the VPC, not the way to access external internet via Internet Gateway or NAT Gateway.</p>

<h4><b>VPC Endpoint Type</b></h4>

<p> VPC endpoints can be divided into five endpoints and endpoints according to the link target service. Endpoint connects to the AWS Public Service, and endpoint services connects to the service created by the user directly. Also, endpoints are divided into gateway endpoints and interface endpoints according to the type of link target service.</p>

<ul>
<li>Private connection to AWS Public Service<br/>
<ul>
<li>Gateway Endpoint: S3, Dynamo DB</li>
<li>Interface Endpoint: All AWS Public Service Except S3 and Dynamo DB</li>
</ul>
</li>
<li>Endpoint Service: Private connection to the service target specified by the user</li>
</ul>

<p>The representative feature of the endpoint is private communication through Private Link from public communications through external Internet spaces, and there are four additional features below.</p>

<ul>
<li>Security side enhancement: Not exposed to external spheres through private connection.</li>
<li>Service restrictions: Connecting target service is only possible in the same region.</li>
<li>VPC dependence: Only one VPC can be connected.</li>
<li>Authority Control: AWS IAM allows you to grant authorities for endpoints.</li>
</ul>
