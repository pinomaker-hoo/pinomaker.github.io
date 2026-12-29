---
title: "Building a To-Do CRUD App with Spring, Part 2: JPA and Database Setup"
description: "In this post, let’s try to set JPA and MySQL."
pubDate: "2023-02-13T00:42:53+09:00"
category: "B.E/Spring"
tistoryId: 140
---

<blockquote>Please check the gathering below and read the text.</blockquote>

<p><a href="https://pinomaker.com/139" rel="noopener" target="_blank">[Spring] Implement Todo Crud using Spring(1) - Spring boot setup</a> - The gashes are going to be implemented using the stack below. Spring boot Spring Security + JWT JPA 1. Spring Boot Create first to access the site below to create Spring Boot Project. HTTPS://start.spring.io/ above</p>

<p>In this post, let’s try to set JPA and MySQL.</p>

```bash
runtimeOnly 'com.mysql:mysql-connector-j' // MySQL Driver
implementation 'org.springframework.boot:spring-boot-starter-data-jpa' // Spring Data JPA
```

<p>First add adding dependence on Spring Data Jpa and MySQL Driver in build.gradle. When it is added, like the image below, the logos of Gradle appear at the top right, pressing that button to install the necessary dependence.</p>

<figure class="alignCenter">
        <img alt="[Spring] Implement Todo Crud using Spring(2) - Jpa settings and DB connections — Image 1" decoding="async" loading="lazy" src="/tistory/140/1.png"/>
</figure>

<p>Once the installation has been completed, now I have to enter information for DB connection in resource/application.properties before that I am changing from .properties extension to .yml extension for addictiveness. (LINK below to the link)</p>

<p><a href="https://goddaehee.tistory.com/213" rel="noopener" target="_blank" title="YML 참고 자료">https://goddaehee.tistory.com/213 </a></p>

<p><a href="https://goddaehee.tistory.com/213" rel="noopener" target="_blank">[Springboot (11)] Apply SpringBoot YAML (properties vs yaml)</a> — [Springboot (11)] Apply SpringBoot YAML (properties vs yaml) Hello. The Goddess. This post is [Spring Boot Properties instead of YAML]. : ) 1. is YAML? YAML (YML Ain't Markup Language)</p>

<figure class="alignCenter">
        <img alt="[Spring] Implement Todo Crud using Spring(2) - Jpa settings and DB connections — Image 2" decoding="async" loading="lazy" src="/tistory/140/2.png"/>
</figure>

```bash
spring:
  datasource:
    driver-class-name: com.mysql.cj.jdbc.Driver # DB Driver
    url: jdbc:mysql://123.123.123.123:3306/db_name # DB URL
    username: admin # DB Username
    password: 1234 # DB User Password
  jpa:
    show-sql: true
    hibernate:
      ddl-auto: update
      use-new-id-generator-mappings: false
    properties:
      hibernate:
        format_sql: true
```

<p>If you enter the default settings for connecting to JPA and MySQL DB as above, it’s over!</p>
