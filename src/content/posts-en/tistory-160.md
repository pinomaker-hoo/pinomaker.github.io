---
title: "Managing NestJS Transactions with typeorm-transactional"
description: "Use typeorm-transactional to manage database transactions across services in a NestJS application."
pubDate: "2024-05-13T04:04:42+09:00"
category: "B.E/Nest JS"
tistoryId: 160
---

<h3><b>00. Before entering</b></h3>

<p>The writer started back-end development with Node (Express), but it is continuously using Spring Boot for its activity, which can be followed afterwards and implemented as Spring Boot in Node.</p>

<p>Indeed, NestJS is the best but if you need to develop as a Spring boot, it’s not possible to use both sides, so when you use NestJS you are jealous of certain features of Spring boot, and when you use Spring boot you are often jealous of certain features of NestJS, among which the most Spring is using NestJS. The one that was jealous of the Boot was @Transactional Decorader. </p>

<p>As I thought it was so easy to manage transactions, I also brought it with a library that allows you to use similar features in TypeORM.</p>

<p><a href="https://www.npmjs.com/package/typeorm-transactional" rel="noopener" target="_blank">typeorm-transactional</a> — A Transactional Method Decorator for typeorm that uses cls-hooked to handle and propagate transactions between different repositories and service methods. Inpired by Spring Trasnactional Annotation and Sequelize CLS. Latest version: 0.5.0, last published:</p>

<h3><b>01. typeorm-transactional</b></h3>

<p>This library also offers a @Transactional decorer in TypeORM, which makes it easy to manage transactions. It seems to have been taken from the library below. In the below library, as it makes it easy to configure and manage the transactions with the Repository patterns, the writer has already configured Custom Repository, using that library.</p>

<p>Now we’re going on, the setting is simple and well explained.</p>

<p><a href="https://github.com/odavid/typeorm-transactional-cls-hooked" rel="noopener" target="_blank">GitHub - odavid/typeorm-transactional-cls-hooked: A Transactional Method Decorator for typeorm that uses cls-hooked to handle an</a> — A Transactional Method Decorator for typeorm that uses cls-hooked to handle and propagate transactions between different repositories and service methods. Inpired by Spring Trasnactional Annotation...</p>

<h3><b>02. to apply.</b></h3>

<blockquote>This post is ongoing with the assumption that it has already been NestJS, MySQL, and TypeORM settings. </blockquote>

<p>Let’s install the library first. </p>

```bash
pnpm install typeorm-transactional
```

<p>Then start with the initializeTransactionalContext method in main.ts.</p>

```typescript
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { AppModule } from './app.module';
import LoggerService from './global/util/logger/logger.service';

import { initializeTransactionalContext } from 'typeorm-transactional';

async function bootstrap() {
  initializeTransactionalContext(); // Initialize TypeORM transaction

  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    bufferLogs: true,
    snapshot: true,
  });

  const configService = app.get(ConfigService);

  app.setGlobalPrefix('api');

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.useLogger(app.get(LoggerService));

  app.enableCors();

  await app.listen(configService.get<number>('SERVER_PORT'));
}
bootstrap();
```

<p>And you need to change the settings in the Module that imports TypeOrmModule. The author is managed in AppModule. If you add the dataSourceFactory that part not the existing DB settings, all settings will be closed.</p>

```typescript
TypeOrmModule.forRootAsync({
  useFactory() {
    return {
      type: 'mysql',
      host: process.env.DB_HOST,
      port: +process.env.DB_PORT,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: ['dist/modules/**/*.entity.js'],
      synchronize: true,
      logging: true,
      logger: 'file',
      charset: 'utf8mb4_unicode_ci',
      timezone: '+09:00',
    };
  },
  async dataSourceFactory(option) {
    if (!option) throw new Error('Invalid options passed');

    return addTransactionalDataSource(new DataSource(option));
  },
})
```

<p>After setting up, you can now manage your transactions with the @Transactional Decorator, just as you do in Spring Boot JPA!</p>

```typescript
  @Transactional()
  public async saveUser(user : User){
    await this.userRepository.save(user);
  }
```
