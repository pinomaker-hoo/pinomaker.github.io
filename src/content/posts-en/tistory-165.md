---
title: "Server-Sent Events with NestJS and React"
description: "Stream server-sent events from a NestJS server to a React application."
pubDate: "2025-03-08T23:02:50+09:00"
category: "B.E/Nest JS"
tistoryId: 165
---

<h3><b>Background</b></h3>

<p>Our web service sent notifications to users. We originally fetched them with HTTP GET requests. The business team asked for real-time updates, but WebSockets seemed unnecessary and we had limited resources, so we started by polling the API every five seconds.</p>

<p>As the service grew, polling generated too many API requests. We introduced server-sent events to reduce that load.</p>

<h3><b>SSE</b></h3>

<p>Server-sent events (SSE) let a server push events to a client over HTTP. SSE only sends data in one direction, so it fit this notification feature and let us replace polling without introducing WebSockets.</p>

<p>The client opens the connection with an HTTP GET request. The server can send events until the connection closes.</p>

<figure class="alignCenter">
        <img alt="NestJS - SSE (Server-Sent Events) with React — Image 1" decoding="async" loading="lazy" src="/tistory/165/1.png"/>
</figure>

<h3><b>Implementing SSE in NestJS</b></h3>

<p>The official NestJS documentation explains how to implement SSE.<span></span></p>

<p><a href="https://docs.nestjs.com/techniques/server-sent-events" rel="noopener" target="_blank">Documentation | NestJS - A progressive Node.js framework</a> — Nest is a framework for building efficient, scalable Node.js server-side applications. It uses progressive JavaScript, is built with TypeScript and combines elements of OOP (Object Oriented Programming), FP (Functional Programming), and FRP (Functional Rea</p>

<p>First, set up the Controller to create a connection.</p>

```typescript
import { Sse, MessageEvent, Controller } from "@nestjs/common";
import { interval, map, Observable } from "rxjs";

@Controller({ version: "1", path: "/app" })
export class AppController {
  @Sse("sse")
  sse(): Observable<MessageEvent> {
    return interval(1000).pipe(map((_) => ({ data: { hello: "world" } })));
  }
}
```

<p>According to the document, the type of return must be Observable. And using Postman to send GET requests to the endpoint, you can make a link as below and check that data is returning once in a second.</p>

```typescript
{
  "hello": "world"
}
```

<figure class="alignCenter">
        <img alt="NestJS - SSE (Server-Sent Events) with React — Image 2" decoding="async" loading="lazy" src="/tistory/165/2.png"/>
</figure>

<p>If you want to send Message to users within the business logic, use EventEmitter2. In the SSE API, from Event is used to process sending messages.</p>

```typescript
export class AppService {
  constructor(private readonly eventEmitter: EventEmitter2) {}
  public async push(event: { message: string; userId: number }): Promise<void> {
    this.eventEmitter.emit("sse.push", event);
  }
}

@Controller({ version: "1", path: "/app" })
export class AppController {
  @Sse("sse")
  sse(): Observable<MessageEvent> {
    return fromEvent(this.eventEmitter, "ses.push").pipe(map((_data) => _data));
  }
}
```

<p>If you want to send it only to a specific user, you can receive the user identification value in the Request and process it as below.</p>

```typescript
@Controller({ version: "1", path: "/app" })
export class AppController {
  @Sse("sse/:userId")
  sse(@Param("userId") userId: number): Observable<MessageEvent> {
    return fromEvent(this.eventEmitter, "sse").pipe(
      map((_data) => {
        if (_data.userId == userId) {
          return _data;
        }
      })
    );
  }
}
```

<blockquote>The data.<br/>https://docs.nestjs.com/techniques/server-sent-events<br/><br/>https://medium.com/@leejm.dev/nestjs-%EB%A1%9C-sse-%EC%97%B0%EA%B2%B0%ED%95%98%EA%B8%B0-feat-%EC%97%AC%EB%9F%AC%EA%B0%9C%EC%9D%98-%EB%B8%8C%EB%9D%BC%EC%9A%B0%EC%A0%80-b25ac46e26cf</blockquote>
