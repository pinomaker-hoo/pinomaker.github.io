---
title: "Building a To-Do CRUD App with Spring, Part 1: Spring Boot Setup"
description: "It is intended to use the stake below."
pubDate: "2023-02-11T00:05:01+09:00"
category: "B.E/Spring"
tistoryId: 139
---

<p>It is intended to use the stake below.</p>

<ul>
<li>Spring boot</li>
<li>Spring Security + JWT</li>
<li>JPA</li>
</ul>

<h3><b>1. The Spring Boot</b></h3>

<p>First go to the site below to create Spring Boot Project.</p>

<p><a href="https://start.spring.io/" rel="noopener" target="_blank">https://start.spring.io/</a></p>

<figure class="alignCenter">
        <img alt="[Spring] Implement Todo Crud using Spring(1) - Spring boot settings — Image 1" decoding="async" loading="lazy" src="/tistory/139/1.png"/>
</figure>

<p>When you go to the site above, a site for creating Spring boot project will come out, set up and set up according to the settings below or if you have something to do yourself after modifying, click on the GENERATE button, the compressed folder will be downloaded, and let’s open that folder intelligently.</p>

<ul>
<li>Project (Package Module) : Gradle</li>
<li>Language : Java</li>
<li>Spring boot Version: 2.7.8 (the SNAPSHOT version is not still a stabilized version.)</li>
<li>Packaging (Build File Type) : Jar</li>
<li>JDK : 11</li>
<li>Dependencies: Spring Web, Lombok (the rest is added later)</li>
</ul>

<figure class="alignCenter">
        <img alt="[Spring] Implement Todo Crud using Spring(1) - Spring boot settings — Image 2" decoding="async" loading="lazy" src="/tistory/139/2.png"/>
</figure>

<p>If this comes out, you’ve been successful in creating Spring boot Project, and let’s simply create a Common Package and create a Common Controller and test it.</p>

<figure class="alignCenter">
        <img alt="[Spring] Implement Todo Crud using Spring(1) - Spring boot settings — Image 3" decoding="async" loading="lazy" src="/tistory/139/3.png"/>
</figure>

```java
package com.example.todos.common.controllrer;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CommonController {
    @GetMapping()
    public String test(){
        return "Hello World!";
    }
}
```

<p>Now that you are using Spring boot, you can see a lot of the graphics of @ depending on this <span>It is called annotation. To be used to register in Spring been or provide a variety of convenient features, such as URL Mapping, let’s first learn about @RestController and @GetMapping.</span></p>

<h3><b><span>2. Spring <span>Annotation</span></span></b></h3>

<h4><b><span><span>(1) @Controller? @RestController?</span></span></b></h4>

<figure class="alignCenter">
        <img alt="[Spring] Implement Todo Crud using Spring(1) - Spring boot settings — Image 4" decoding="async" height="281" loading="lazy" src="/tistory/139/4.webp" width="500"/>
</figure>

<p><span><span> If you’ve been the first to Spring, some have seen @Controller and some have seen @RestController. @Controller uses Spring as a MVC pattern to return View, while @RestController serves as returning data in Json format. We’re going to build on the API Server without configuring View, and we’re going to use @RestController only.</span></span></p>

<ul>
<li>@Controller: The role of returning View for MVC patterns</li>
<li>@RestController: The role of returning data in Json format</li>
</ul>

<h4><b>(2) @RequestMapping, @GetMapping</b></h4>

<p> To understand Mapping, you need a simple understanding of the server first! What is a API server? Simply thinking is a program that returns the desired data according to the client's request. But there may be several requests for one program, the Client should have a program that will process the request where he sends and how he sends when he sends a request to the server.</p>

<p> This means where to send the URL, how to send HTTP Method. The server must Mapping the program that is created according to what the URL and Method are entering when the request comes, using such things as @RequestMapping that Mapping the URL and @GetMapping that Mapping the Http Method and URL, @PostMapping.</p>

<p>Let’s try to write one example.</p>

```java
package com.example.todos.common.controllrer;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CommonController {
    // @RequestMapping은 매개변수에 URL과 Http Method를 인자로 받는다.
    @RequestMapping(value = "/test", method = RequestMethod.GET)
    public String test(){
        return "Hello World!";
    }

    // @GetMapping은 URL를 인자로 받아 /test2에 접근하는 Get 요청을 test2와 Mapping 한다. 
    @GetMapping(value = "/test2")
    public String test2(){
        return "Hello World!";
    }
}
```

<p>If you see the above code, @RequestMapping and @GetMapping play the same role I’m mainly on the side of using good addictive @GetMapping but @RequestMapping is used separately because it can Mapping the whole URL to Controller as below.</p>

```java
package com.example.todos.common.controllrer;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/common") // CommonController의 모든 Method는 /common아래에서 Mapping이 된다.
public class CommonController {
    @RequestMapping(value = "/test", method = RequestMethod.GET)
    public String test(){
        return "Hello World!";
    }

    @GetMapping(value = "/test2")
    public String test2(){
        return "Hello World!";
    }
}
```

<p>Now let’s run Spring boot and try the API using Postman. When you run the Spring boot, you can send a request as below to receive the 8080 Port as default, and you will be able to make sure that the response is good.</p>

<figure class="alignCenter">
        <img alt="[Spring] Implement Todo Crud using Spring(1) - Spring boot settings — Image 5" decoding="async" loading="lazy" src="/tistory/139/5.png"/>
</figure>
