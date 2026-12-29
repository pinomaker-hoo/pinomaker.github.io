---
title: "[AWS] Cloud와 AWS란 무엇인가?"
description: "Cloud는 인터넷을 통해서 언제 어디서든지 원하는 때는 원하는 만큼의 컴퓨터 스토리지, 네트워크와 같은 Computer Resourece를 손쉽게 사용할 수 있게 하는 서비스를 의미한다."
pubDate: "2023-01-03T23:33:20+09:00"
category: "DevOps/AWS"
tistoryId: 130
---

<blockquote>참고 사이트 : https://watermelon-sugar.tistory.com/25</blockquote>

<figure class="alignCenter">
        <img alt="[AWS] Cloud와 AWS란 무엇인가? — 이미지 1" decoding="async" loading="lazy" src="/tistory/130/1.png"/>
</figure>

<h3><b>1. Cloud란 무엇인가?</b></h3>

<p> Cloud는 인터넷을 통해서 언제 어디서든지 원하는 때는 원하는 만큼의 컴퓨터 스토리지, 네트워크와 같은 Computer Resourece를 손쉽게 사용할 수 있게 하는 서비스를 의미한다.</p>

<h3><b>2. AWS Cloud란?</b></h3>

<p> AWS는 Amazon에서 운영하는 Amazon Web Service로 전 세계적으로 분포한 데이터 센터에서 다양한 서비스를 제공하는 클라우드 플랫폼이며, AWS Global Network를 통해 대용량 서비스 처리가 가능하고 이중화된 네트워크 연결로 안정적인 서비스를 제공한다.</p>

<p> 현재 AWS는 24개의 리전과 77개의 가용 영역, 216개의 엣지 POP를 운영하고 있으며 각각의 리전은 이중화된 케아블로 암호화 되어 전달되고 있다고 한다.</p>

<p> AWS 클라우드 서비스를 기준으로 클라우드의 종류를 4가지로 구분이 가능하다.</p>

<h4><b>(1) IaaS (Infrastructure as a Service)</b></h4>

<p> 가장 기본적인 Computer Resource인 서버, 네트워크, 스토리지 자원을 클라우드 사업자인 AWS가 제공학고 운영 관리를 해주며, 사용자는 가상 서버에 필요한 프로그램을 설치하여 사용 및 운영 관리를 한다.</p>

<p>Iaas : EC2(컴퓨팅), VPC(네트워크), EBS(스토리지)</p>

<h4><b>(2) PaaS (Platform as a Service)</b></h4>

<p> AWS가 Computer Resource 뿐만 아니라 Ubuntu. Linux와 같은 운영 체제와 개발에 필요한 미들웨어, 런타임을 제공하기에, 사용자는 AWS가 제공하는 미들웨어와 런타임 환경에서 개발에 집중 할 수 있다.</p>

<p>PaaS : AWS Elastic Beanstalk</p>

<h4><b>(3) Serverless 플랫폼</b></h4>

<p>어플리케이션 개발에 필요한 대부분은 AWS가 제공하고 운영 관리를 하기에 사용자는 코드를 짜는 개발에만 집중해서 사용할 수 있다.</p>

<p>Serverless Platform ; Lambda(컴퓨팅), API Gateway(API 프록시)</p>

<h4><b>(4) Saas (Software as a Service)</b></h4>

<p>AWS는 Saas 서비스 개발을 원할하게 할 수 있는 Resource를 제공 및 지원을 하며, SaaS 서비스 제공사는 AWS의 Resource와 지원을 퇘로 서비스를 개발 및 제공하여 사용자에게 서비스한다.</p>

<h3><b>3. Cloud 구현 모델</b></h3>

<h4><b>(1) Public Cloud</b></h4>

<p>일반적으로 클라우드 서비스 제공 업체인 AWS가 운영 관리하며, 사용자는 해당 클라우드의 Resource를 사용하는 모델이다.</p>

<figure class="alignCenter">
        <img alt="[AWS] Cloud와 AWS란 무엇인가? — 이미지 2" decoding="async" loading="lazy" src="/tistory/130/2.jpg"/>
</figure>

<h4><b>(2) Private Cloud</b></h4>

<p>사용자가 자신의 On-premises(기업 데이터 센터)내에 클라우드 플랫폼을 구축하여 직접 사용하는 모델이다.</p>

<figure class="alignCenter">
        <img alt="[AWS] Cloud와 AWS란 무엇인가? — 이미지 3" decoding="async" loading="lazy" src="/tistory/130/3.jpg"/>
</figure>

<h4><b>(3) Hybrid Cloud</b></h4>

<p>Public Cloud와 On-premises 모두에 서비스하는 모델이다.</p>

<figure class="alignCenter">
        <img alt="[AWS] Cloud와 AWS란 무엇인가? — 이미지 4" decoding="async" loading="lazy" src="/tistory/130/4.png"/>
</figure>
