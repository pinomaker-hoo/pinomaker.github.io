---
title: "What Changed in NestJS v10"
description: "NestJS released v10 this year. I only found out later. When I first learned the framework, it was just moving from v8 to v9, so it does seem to evolve quickly."
pubDate: "2023-10-11T21:20:42+09:00"
category: "B.E/Nest JS"
tistoryId: 149
---

<figure class="alignCenter">
        <img alt="Changes in NestJS V10 — Image 1" decoding="async" loading="lazy" src="/tistory/149/1.png"/>
</figure>

<p>This year, NestJS announced the V10. I got to know a little late, but when the first time I studied was when I just passed V8 to V9, it seems certain that the update is a fast framework.</p>

<p>The biggest content announced by NestJS V10 includes SWC, Redis Wardcard subscription CacheModule separation, and support cease at node 12 below.</p>

<p>Today, we want to simplify the characteristics of NestJS V10 simply.</p>

<h3><b>1. SWC</b></h3>

<p>SWC, Speedy Web Compiler is an expandable Rust-based platform available for both compilation and binding. If you think it is the substitutes of Babel, it’s easy to understand.</p>

<p>Using Nest Cli and SWC together, you can easily increase the development process speed. SWC has a 20 times faster speed than Typescript compiler.</p>

<figure class="alignCenter">
        <img alt="Variable points in NestJS V10 — Image 2" decoding="async" loading="lazy" src="/tistory/149/2.png"/>
</figure>

<h3><b>2. Redis</b></h3>

<p>In V10, we added support for Redis Wildcard subscriptions. This feature allows you to subscribe all messages that match a specific pattern.<b></b></p>

```typescript
import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.REDIS,
      options: {
        host: 'localhost',
        port: 6379,
        wildcards: true, // ** 해당 옵션
      },
    },
  );
  await app.listen();
}
bootstrap();
```

<p>and redis <span>To say to use psubscribe and pmessage, here if you activate the wild card from the subscription g<span>You can use the lob-style patterns.</span></span></p>

<p>I can say hello, hallo and so on.</p>

<h3><b>3. CacheModule modules</b></h3>

<p>The CacheModule. <span>@nestjs/common</span> It was offered in the package but is now separated and independent packaging. <span>@nestjs/cache-manager</span>It is possible to use. This decision was made to avoid unnecessary dependence.</p>

<h3><b>4. Node.js v12 support is stopped</b></h3>

<figure class="alignCenter">
        <img alt="Changes in NestJS V10 — Image 3" decoding="async" loading="lazy" src="/tistory/149/3.png"/>
</figure>

<p>Since Node.js v12 ended on April 22, NestJS 10 will no longer support node v12, and also must use NestJS 16 or higher. Now the official packages of NestJS are compiled as ES2021.</p>
