---
title: "Understanding window.location"
description: "There was a problem in the part about History when I recently watched my work at the company. There was a problem that we had to go without leaving records in the process of moving from the browser, not using window.location.href for this, but with window.locat..."
pubDate: "2023-11-05T15:30:50+09:00"
category: "F.E/JavaScript"
tistoryId: 154
tags: ["History", "JavaScript", "window.location"]
---

<h3><b>0. Before entering</b></h3>

<p> Recently, I saw the work in the company and had a question about part of History. In the process of moving from the browser there was a problem that should go without leaving records, not to move using window.location.href for this but to solve it using window.location.replace but it seems necessary to fix the object.</p>

<figure class="alignCenter">
        <img alt="Find out about the location of window — image 1" decoding="async" loading="lazy" src="/tistory/154/1.png"/>
</figure>

<h3><b>1. Location of the object</b></h3>

<p>window.location teaches the Location object. We can use Location Objects to obtain or change the URL information on the current web page. Location objects are composed of the properties and methods of instances that can receive information about data.</p>

<p>Location is a property for reading only, but when you assign the address string, there is also the ability to move to that address.</p>

<h3><b>2. Properties of Location</b></h3>

<p><b>Today we will host the domain below.</b><b></b></p>

<blockquote>HTTP://localhost:8080/hello?name=Madonna</blockquote>

<h4><b>(1) window.location.protocol</b></h4>

<p>Looking at browsers. <a href="https://google.com과">with https://google.com</a> It is common to use the same domain, but here https: Part is the type of protocol. Usually, the web uses Https protocol.</p>

<p>window.location.protocol means the current browser protocol.</p>

```javascript
console.log(window.location.protocol) // http:
```

<h4><b>(2) window.location.host</b></h4>

<p>Using window.location.host, you can find out what the current browser host is.</p>

```javascript
console.log(window.location.host) // localhost:8080
```

<h4><b>(3) window.location.hostname</b></h4>

<p>It means a string that contains the URL domain.</p>

```javascript
console.log(window.location.hostname) // localhost
```

<h4><b>(4) window.location.pathname</b></h4>

<p>It is a string that enters URL routes except the host and query parameters.</p>

```javascript
console.log(window.location.pathname) // /hello
```

<h4><b>(5) window.location.search</b></h4>

<p>It is a string that can identify the query parameters.</p>

```javascript
console.log(window.location.search) // ?name=123
```

<p>In addition, there are the properties of origin, hash and so on, but it only fixes the important things in a matter.</p>

<h3><b>(3) Methods of the Location object</b></h3>

<h4><b>(1) window.location.reload()</b></h4>

<p>Recharge the current URL with a new button.</p>

<h4><b>(2) window.location.replace()</b></h4>

<p>To move from the current route to the path transmitted to the parameters, you can’t move to the existing page even by pressing back because history is not left.</p>

<h4><b>(3) window.location.toString()</b></h4>

<p>Returns the full URL string.</p>

<h4><b>(4) window.location.href</b></h4>

<p>window.location.href is not a method but a property, but it can change the current path by infusing values to that property. window.location.replace() and the other is to leave histotry.</p>

```javascript
window.location.href = "https://google.com"
```
