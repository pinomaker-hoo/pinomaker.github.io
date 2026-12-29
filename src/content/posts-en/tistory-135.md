---
title: "AWS VPC Fundamentals: The OSI Model, IP Addresses, and Subnet Masks"
description: "VPC is a short term for Virtual Private Cloud, which provides logically unified sessions within AWS Cloud and is an independent virtual cloud network that allows users to run a variety of AWS resources across defined virtual networks."
pubDate: "2023-01-29T01:54:36+09:00"
category: "DevOps/AWS"
tistoryId: 135
---

<figure class="alignCenter">
        <img alt="[AWS] Learn about VPC - OSI 7 Layer, IP, Subnet Mask — Image 1" decoding="async" height="333" loading="lazy" src="/tistory/135/1.jpg" width="500"/>
</figure>

<h3><b>1. VPC</b></h3>

<p>VPC is <span>Virtual Private Cloud</span>AWS Cloud is an independent virtual cloud network that provides logically unified sessions to help users run a variety of AWS resources across defined virtual networks.</p>

<p>AWS Cloud Services is characterized by the ability to directly design network environments depending on users, and can generate and control IP bands, interfaces, subnet, routing tables, security groups, Internet gateways, etc. within VPCs.</p>

<p>VPC is cloud-based to generate, delete and provide convenience for setting and managing VPC resources. <span>Expansion</span>and provide security groups and network ACL to enable you to perform inbound, outbound filtration at instance level and subnet level to enhance security <span>Safety</span>And VPC's resources can be controlled as easily as the user wants, and using network indicators and monitoring tools to high for users. <span>Visibility</span>It is special to offer.</p>

<h3><b>2. OSI 7 layer model</b></h3>

<p>To learn about VPC, let’s go beyond to know the concept of OSI 7 layer models.</p>

<figure class="alignCenter">
        <img alt="[AWS] Learn about VPC - OSI 7 Layer, IP, Subnet Mask — Image 2" decoding="async" loading="lazy" src="/tistory/135/2.jpg"/>
</figure>

<p>The OSI 7 layer model plays the role of dividing the complex network operation processes developed by the International Standardization Organization into seven layers to help recognize and understand the network communication flow at a glance, and has a sub-relationship that uses the functions of the sub-layers per layer and provides functions to the upper layer.</p>

<p><b>1 Layer - Physical layer</b></p>

<p> Physical layer (physical layer) means the hardware transmission technology of a network, which is responsible for the connection, maintenance and disconnection of physical links.</p>

<p><b>2 Layer – Data Link</b></p>

<p> The Data Link layer is a function of managing the errors and flow of information transmitted from the Physical layer and performing data transmission, classifying the OSI 1 and OSI 2 layers into the Network Interface layer on TCP/IP protocol, which includes Ethernet, Wi-Fi, etc.</p>

<p><b>3 Layer - Network layer</b></p>

<p> The core of the network layer is to transmit data quickly and safely to the purpose, and it plays the role of finding the optimal path every time multiple nodes pass, and the OSI 3 layer is classified as a Internet layer on TCP/IP protocol, which includes IP, APR, ICMP and other protocols.</p>

<p><b>4 Layer - Transport Layer</b></p>

<p> The Transport Layer is the top-level layer that deals with the data communication between users of the end to the transmission layer, which guarantees the efficiency and validity of the data transmission. The OSI 4 layer is also classified as the Transport Layer in TCP/IP protocol, which includes protocols such as TCP, UDP and other.</p>

<p><b>5 Layer - Session layer</b></p>

<p> Session layer provides a way to manage the application process communication between users of the end, and means logical connection for data communication.<br/><br/></p>

<p><b>6 Layer - Presentation layer</b></p>

<p> Presentation layer is responsible for the function of expressing data in a form that can be understood between the transmitter/receiver on the format differences of data, and performs data encryption and compression etc.</p>

<p><br/><b>7 Layer - Application Layer </b></p>

<p> The Application layer is a layer that connects directly to the application process and allows real applications to use, OSI 5-7 layers are classified as the Application layer on TCP/IP protocol, which includes HTTP, SSH, FTTP, DHCP, etc.</p>

<h3><b>3. IP</b></h3>

<p>IP is the unique address that distinguishes network resources on the Internet as the short term of the Internet protocol. It can be distinguished by IPv4 and IPv6 depending on the version, and is equal to the third layer in OSI 7 Layer.</p>

<p>IPv4 and IPv6 are also marked in structural different forms, and the available numbers also show great differences. Since the past, IPv4 has been constantly raised with problems of availability and efficiency, and IPv6 shows progressive characteristics for that problem but still uses IPv4 frequently.</p>

<figure class="alignCenter">
        <img alt="[AWS] Learn about VPC - OSI 7 Layer, IP, Subnet Mask — Image 3" decoding="async" height="299" loading="lazy" src="/tistory/135/3.png" width="600"/>
</figure>

<h4><b>Public IP and Private IP</b></h4>

<p>IP is based on the use of network communication, and it can be distinguished between Public Network and Private Network, according to which there are IPs.</p>

<p>Public IP is an IP address provided by the ISP to identify the communication objects between the Internet, and that Public IP is the only address found on the internet around the world, but Private IP means internal IPs used in a independent network such as a common home or company. Private IP is assigned by the Private Network Administrator and finds the only address in an independent network. It is also impossible to communicate with the external Internet through Private IP. </p>

<p>The private band is fixed in three parts as below.</p>

<ul>
<li>Class A : 10.0.0.0 ~ 10.255.255.255</li>
<li>Class B : 172.16.0.0 ~ 172.31.255.255</li>
<li>Class C : 192.168.0.0 ~ 192.168.255.255</li>
</ul>

<h3><b>4. Subnet, Subnet Mask</b></h3>

<p>What is a subnet? It means a partial network. Not all networks are formed in a huge one network. The network is divided into a partial network through the subnet and connected to each other. </p>

<p>So how can subnet differentiate one another? This is the subnet mask. The subnet mask is the standard value that distinguishes the network ID and host ID in the IP address, the network ID is the area that identifies the subnet, and the host ID is the area that identifies the objects in the subnet. That is, the network IDs of the IP addresses belonging to the same subnet are all the same and separate by host ID. The subnet mask, like IPv4, is composed of 32-bit, with the area with a binary value 1 network ID and the area with 0 host ID.</p>
