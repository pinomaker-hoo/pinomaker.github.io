---
title: "NestJS Swagger, Part 1: Setup"
description: "Swagger is a library that can easily document API. The advantage of using Swagger is that it can create and synchronize API documents at the code level, so it’s not difficult to manage the API in real time, and users who need to use the API will be able to use Swagg..."
pubDate: "2023-10-09T01:14:52+09:00"
category: "B.E/Nest JS"
tistoryId: 147
---

<p><a href="https://swagger.io/" rel="noopener" target="_blank">API Documentation &amp; Design Tools for Teams | Swagger</a> — Loved by all • Big &amp; Small Thousands of teams worldwide trust Swagger to deliver better products, faster.</p>

<figure class="alignCenter">
        <img alt="NestJS Swagger(1) - Swagger settings — Image 1" decoding="async" loading="lazy" src="/tistory/147/1.png"/>
</figure>

<p>Swagger is a library that can easily document API. The advantage of using Swagger is that it can create and synchronize API documents at the code level, so it is not difficult to manage the API in real time, and the advantage is that users who need to use the API are able to test it on Swagger.</p>

<p>Today we will learn about how to use Swagger on NestJS.</p>

<h3><b>0. Dependency Module</b></h3>

<p>First install addiction modules to use Swagger. Depending on express or fastify based, the dependence required varies. I will post express.</p>

```bash
# express nest
yarn add @nestjs/swagger swagger-ui-express

# fastify nest
yarn add @nestjs/swagger fastify-swagger
```

<h3><b>1. Swagger Configuration File</b></h3>

<p>First, create and write the Swagger settings file. I also used accessToken to set the settings for authentication processing, and I specified /api-docs as swagger access address.</p>

```typescript
// src/config/swaggerConfig.ts

// ** Nest Imoorts
import { INestApplication } from '@nestjs/common';

// ** Swagger Imports
import {
  SwaggerModule,
  DocumentBuilder,
  SwaggerCustomOptions,
} from '@nestjs/swagger';

const swaggerCustomOptions: SwaggerCustomOptions = {
  swaggerOptions: {
    persistAuthorization: true,
  },
};

const swaggerConfig = (app: INestApplication): void => {
  const options = new DocumentBuilder()
    .setTitle('DICE API') // title 설정
    .setDescription('api document of dice project') // description 설정
    .setVersion('1.0.0') // version 설정
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'Bearer',
        name: 'JWT',
        in: 'header',
      },
      'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('api-docs', app, document, swaggerCustomOptions);
};

export default swaggerConfig;
```

<h3><b>2. Apply Swagger</b></h3>

<p>Now, if you apply Swagger to src/main.ts as below, the Swagger settings are ended. Swagger is dangerous when exposed in Production, so I can freely use it to run Swagger only if the running environment is dev.</p>

```typescript
// src/main.ts

// ** Nest Imports
import { NestFactory } from '@nestjs/core';

// ** Custom Module Imports
import { AppModule } from './app.module';

// ** Swagger Config Imports
import swaggerConfig from './config/swaggerConfig';

// ** Express Imports
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  // ** Server Container 생성
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    bufferLogs: true,
    snapshot: true,
  });

  // ** Swagger Setting
  if (process.env.NODE_ENV === 'dev') {
    swaggerConfig(app); // 실행 환경이 dev일 경우에만 실행
  }

  // ** Server ON Handler
  await app.listen(process.env.SERVER_PORT);
}
bootstrap();
```
