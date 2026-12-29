---
title: "AWS VPC Resources: Subnets, Gateways, ACLs, and Security Groups"
description: "Find out what VPC has."
pubDate: "2023-01-29T15:08:20+09:00"
category: "DevOps/AWS"
tistoryId: 136
---

<p>Find out what VPC has.</p>

<h3><b>1. The Subnet (Subnet)</b></h3>

<p>The general concept of the subnet can be defined as a partially divided network area, and in the VPC of the cloud environment, the subnet can also be used to separate and divide the network.</p>

<p>The IP band of the subnet must belong to the IP band of the VPC, and the subnet must depend on one available area. As AWS has a pre-reserved address in the IP band that can be allocated to the subnet, such reserved addresses cannot be allocated to AWS Resource.</p>

<h4><b>Private Subnet and Public Subnet</b></h4>

<p>The subnet can be divided into Publici Subnet and Private Subnet, the Public Subnet is a public network that can communicate directly with external Internet spaces because it is the concept of certified network, while the Private Subnet is a closed network that cannot communicate directly with external Internet spaces as a private network concept.</p>

<figure class="alignCenter">
        <img alt="" decoding="async" height="467" loading="lazy" src="/tistory/136/1.png" width="875"/>
    <figcaption>Public Subnet and Private Subnet</figcaption>
</figure>

<h3><b>2. Virtual router and routing table.</b></h3>

<p> When the VPC is created, a virtual router will automatically be created. This virtual router has a router table, so it can be rooted to the destination network and communicate.</p>

<figure class="alignCenter">
        <img alt="" decoding="async" height="260" loading="lazy" src="/tistory/136/2.png" width="500"/>
    <figcaption>The router.</figcaption>
</figure>

<p> If you refer to the above image, a VPC of the 10.0.0.0/16 band will automatically generate a virtual router. The virtual router first has a default routing table, and only the routing routes for the local network are captured. Here the local network is the VPC’s own band and the subnet generated within the VPC is made possible to communicate by the local network of the routing table.</p>

<p>You can also map the subnet routing tables, you can use the default tables, but you can create and map new routing tables to have a individual routing table per subnet.</p>

<h3><b>3. Internet Gateway</b></h3>

<p>The Internet Gateway is a logical connection between VPC and the Internet. The VPC is a gateway to the Internet, and this internet gateway can only be connected one per VPC. </p>

<p>The object that can communicate through the Internet Gateway to the external internet area is the public subnet resources using Public IP. These Public Subnets must set the target out of the external Internet area on their routing table as an internet gateway.</p>

<p>The image below shows that instances within the Public Subnet are becoming a gateway to communicate with external Internet areas and through it they are becoming communication. The Internet Gateway supports connectivity in both directions, and from the external Internet area to Public Subnet is possible a normal communication with Public IP.</p>

<figure class="alignCenter">
        <img alt="[AWS] Resource for VPC - subnet, gateway, acl, security group — image 3" decoding="async" height="380" loading="lazy" src="/tistory/136/3.png" width="644"/>
</figure>

<h3><b>4. NAT Gateway</b></h3>

<p>NAT Gateway also serves as a gateway to connect with external Internet spaces like the Internet Gateway, but NAT is a technology that converts the network address to the IP address, Network Address Translation. </p>

<p>The Internet space is the public network area where communications are made through Public IP, and Private IP cannot cross to the internet area this NAT gateway converts Private IP into Public IP to help communicate.</p>

<p>That means that the Internet Gateway connects the Internet area of Public Subnet and works in both directions, unlike NAT Gateway converts Private IP of Private Subnet instances into Public IP to connect with the Internet area, and operates only in the direction where it is possible to communicate from outside to outside and not accessible from outside.</p>

<h3><b>5. Access Control List (ACL) and Access Control List</b></h3>

<p>VPC is able to use security technology that can filter objects at instance level and subnet level, security technology at instance level is called the Security Group, and security technology at subnet level is called ACL.</p>

<p>These security technologies may also be filtering to set permission rules and rejection rules for inbound and outbound data so that only the desired data can be accepted.</p>
