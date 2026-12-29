---
title: "Understanding NestJS Project Structure"
description: "When you create the NestJS Project, you will have the structure below."
pubDate: "2022-08-24T10:05:22+09:00"
category: "B.E/Nest JS"
tistoryId: 93
---

<p>When you create the NestJS Project, you will have the structure below.</p>

<figure class="alignCenter">
        <img alt="[NestJS] Let’s find out about the rescue. — Image 1" decoding="async" height="254" id="kEditorPhotosEditingImage-0" loading="lazy" src="/tistory/93/1.png" width="200"/>
</figure>

<figure class="alignCenter">
        <img alt="[NestJS] Let&#x27;s find out about the rescue. — Image 2" decoding="async" height="281" id="kEditorPhotosEditingImage-1" loading="lazy" src="/tistory/93/2.png" width="200"/>
</figure>

<h4><b>Main.ts</b></h4>

<p>Main.ts extracts AppModule and runs it to the port 3,000, and the function name can be changed, but the file name should not be changed.</p>

```typescript
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  await app.listen(3000)
}
bootstrap()
```

<h4><b>AppModule.ts</b></h4>

<p>In AppModule, we play the role of the Service, Controller, and the Additional Module that we create, which is the calling of everything.</p>

<p>The reason is that from Main.ts to extract AppModule and run on the port 3,000, all files must be imported by AppModule, and multiple modules can be created and separated and managed.</p>

```typescript
import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

<h4><b>Decorator</b></h4>

<p>@Module is called a decorator, and NestJS should be familiar with the use of a decorator.</p>

<p>Decorator can add function functions to the class, and you should think it is a function that works for the class,</p>

<p>The most popular decorators include @Injectable, @Get, @Post and @Controller.</p>

<h4><b>AppController.ts</b></h4>

<p>The controller works to import the URL and run the function.</p>

<p>You will be doing the same functions as the router of Express, @Post, @Get.. When the request comes in line with the method and URL, it executes a specific function.</p>

```typescript
import { Controller, Get } from '@nestjs/common'
import { AppService } from './app.service'

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello()
  }
}
```

<h4><b>AppService.ts</b></h4>

<p>NestJS develops controller and business logic, like JAVA Spring.</p>

<p>The Service implements our business logic, functions, and calls and uses the Service according to your request from the controller.</p>

```typescript
import { Injectable } from '@nestjs/common'

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!'
  }
}
```

<h4><b>NestJS rescue</b></h4>

<p>The structure of NestJS is the same as the image below.</p>

<p>The imported AppModule from Main.ts is the role of importing and running on a specific port, and the business logic-based Service is matched with URLs and methods by the Controller that works as a router. </p>

<p>You can also create different modules according to function, role and generate and manage each Controller and Service, which is when you import the created modules from AppModule.</p>

<figure class="alignCenter">
        <img alt="[NestJS] Let’s find out about the rescue. — Image 3" decoding="async" loading="lazy" src="/tistory/93/3.png"/>
</figure>
