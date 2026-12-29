---
title: "Encrypting Requests and Responses with nest-encrypt-cycle"
description: "Use nest-encrypt-cycle to encrypt request and response data in a NestJS application."
pubDate: "2025-05-23T21:40:14+09:00"
category: "B.E/Nest JS"
tistoryId: 166
---

<h4><b>0. Introduction</b></h4>

<p>On the Web, you can open the browser’s network tab on Request and Response for API to check information. Therefore, the values for request and the values for response should ensure that data is not exposed to outside through encryption processing.</p>

<p>I built and published a NestJS library for this and will show how to use it.</p>

<p><a href="https://www.npmjs.com/package/nest-encrypt-cycle" rel="noopener" target="_blank">nest-encrypt-cycle</a> — A NestJS interceptor that encrypts/decrypts request and response bodies. Latest version: 1.1.1, last published: a day ago. Start using nest-encrypt-cycle in your project by running `npm i nest-encrypt-cycle`. There are no other projects in the npm registry</p>

<h4><b>1. Install the package</b></h4>

<p>Install nest-encrypt-cycle in your project.</p>

```typescript
pnpm add nest-encrypt-cycle
```

<h4><b>02. Import to app.module.ts </b></h4>

<p>Import EncryptModule in app.module.ts and configure the encryption key and the list of routes to exclude.</p>

```typescript
// ** Nest Imports
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

// ** Module Imports
import { EncryptModule } from 'nest-encrypt-cycle';
import { WHITE_LIST } from './global/constants/whitelist';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [`.env.${process.env.NODE_ENV}`],
    }),
    // EncryptModule Import 처리
    EncryptModule.register({
      // 암호화에 사용할 키 등록
      key: process.env.AES_HASH_KEY || '1234123412341234',
      // 암호화를 하지 않을 api 등록
      whiteList: [...WHITE_LIST],
    })
  ],
  controllers: [],
  exports: [],
  providers: [],
})
@Module({
  imports: [],
})
export class AppModule {}
```

<p>The type of whiteList is the same as below and you can put it in if you do not need encryption, such as Health Check.</p>

```typescript
export interface EncryptOptions {
    key: string;
    whiteList: {
        method: string;
        pathname: string;
    }[];
}


export const WHITE_LIST : EncryptOptions[] = [
  {
    pathname: '/api/v1/health',
    method: 'GET',
  }
];
```

<p>Also, it is necessary to put the is-encrypted in the request header not unconditionally encrypting processing to work. In F.E, if you put encryption and encryption processing in request, response as below, you can encrypt for request, response to operate a secure service.</p>

<figure class="alignCenter">
        <img alt="Crypto processing using nest-encrypt-cycle — image 1" decoding="async" loading="lazy" src="/tistory/166/1.png"/>
</figure>
