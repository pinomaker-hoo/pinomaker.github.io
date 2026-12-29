---
title: "Load Balancing with AWS ELB"
description: "Let’s think that there is an environment in which the user accesses the services through a single server in VPC. If it is a single server, it cannot provide normal service to the user if there are problems with that server."
pubDate: "2023-02-07T01:08:56+09:00"
category: "DevOps/AWS"
tistoryId: 138
tags: ["☆"]
---

<h3><b>1. The Requirements of ELB</b></h3>

<p> Let’s think that there is an environment in which users access the services through a single server in VPC. If it is a single server, the normal service cannot be provided to the user if there are problems with that server. </p>

<p> If you see the image below, we have built only one server, and if that server is disrupted, there will be a fatal problem that cannot use the service.</p>

<figure class="alignCenter">
    <span>
        <span>I can't call outer diagrams.</span>
    </span>
    <figcaption>Single server.</figcaption>
</figure>

<p> Even if there is a disruption on one server as above, it is necessary to provide continuous services with a high availability configuration that ensures the continuity of the service. </p>

<figure class="alignCenter">
    <span>
        <span>I can't call outer diagrams.</span>
    </span>
    <figcaption>Sustainable server configuration.</figcaption>
</figure>

<p> If you see the above picture, it is possible to configure a number of servers to provide services, even if instance AAA is disrupted, BBB or CCC can receive services in existence. However, in the event that there is a problem that the target of the service must be specified from the user’s point of view, to solve this problem, when using Load Balancer, load-distributed technology, Load Balancer serves as an access to identifying the status of the server and distributing data.</p>

<h3><b>2. ELB, Eastic Load Balancing</b></h3>

<figure class="alignCenter">
    <span>
        <span>I can't call outer diagrams.</span>
    </span>
    <figcaption>Elb to be</figcaption>
</figure>

<p> ELB is a load balancing technology offered by AWS. The load balancer performs the role of a single access to constantly verifying the status of the EC2 instances, as shown above, and distributing data and transmitting it.</p>

<p> As ELB plays the role of distributing and transmitting data to a normal multiple server, the user is targeted by the load balancer, not the target of the server, and the load balancer processes the load distribution to a normal server.</p>

<p>Load Balance consists of a Listener and Target Group that defines the object they serve.</p>

<h4><b>Listener</b></h4>

<p> Learners are a process to verify the connection yots using protocols and ports, and generate rules to specify the protocols and ports that they want to serve in the load balancer.</p>

<h4><b>Target Group</b></h4>

<p> Use more than one object to put down the burden. It performs Health Check to verify the state through a process of periodic verification of objects belonging to the Target Group and provides data only to objects in normal condition.</p>

<h3><b>3. Type of ELB</b></h3>

<p>ELB defines the port information for Application Load Balancer, TCP, UDP protocols that provide distributed processing for Web Applications such as HTTP or HTTPS, Network Load Balancer which provides network-based distributed processing and VPC's former version EC2-Classic. There are three types of load balancer, the previous generation of load balancer that provides processing.</p>

<h4><b>ALB, Application Load Balancer</b></h4>

<p> ALB is the Load Balancer of Application Level specialized in HTTP and HTTPS. The speed may be slower compared to other load balancers, but you can routing HTTP(S) with detailed and diverse policies. You can create a variety of rules, such as URL-based routing, host-based routing, HTTP header-based routing, and so on, you can perform work like Forward, Re-Direction, specified HTTP response, or call the Lambda function to process requests.</p>

<h4><b>NLB, Network Load Balancer</b></h4>

<p> NLB is the Load Balancer of the OSI 4 layer level that can carry out load balancing against TCP, UDP and TLS protocols. It is characterized by fast processing speed, it can hold a fixed IP or robust IP, and connects to VPC Endpoint services to configure Private Link.</p>

<p> ELB has a public address, there are two types of communication that routes requests through the Internet to the EC2 Instance registered in the load balancer, or there are two kinds of communication that routes to the computer resources such as the EC2 Instance registered by access to the VPC for the load balancer because it only has a private address.</p>

<p> ELB can distribute the introduced traffic to multiple objects to maintain high availability, periodically verify the state through keepalive for the target group and apply security groups to apply safety options, load balancing on fourth and seventh layers is possible and ELB performance monitoring in real time.</p>
