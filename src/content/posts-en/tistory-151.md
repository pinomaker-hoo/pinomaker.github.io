---
title: "Building a Server with Express, routing-controllers, and TypeDI: Routing Controllers"
description: "If you use NodeJS + Express to build backend, you can usually see a lot of layer structures that are based on Func and router and controller. but also in Express you can configure the controller like Spring boot or NestJS to make it possible."
pubDate: "2023-10-12T00:16:55+09:00"
category: "B.E/Node JS"
tistoryId: 151
---

<figure class="alignCenter">
        <img alt="Express + routing-controllers + typedi (1) - Routing Controller — Image 1" decoding="async" height="354" loading="lazy" src="/tistory/151/1.jpg" width="500"/>
</figure>

<h3><b>0. Before entering.</b></h3>

<p>Using NodeJS + Express to build backend, you can generally see a lot of layer structures that are based on Func and router and controller. But in Express, there will be a lot of developers who want to configure controller like Spring boot or NestJS to form the controller-service-repository layer structure.</p>

<p>By configuring the Class-based Express to Controller, Service and Repository, there is a advantage that comparative Spring boot or NestJS developers can easily access it. This time, we will use routing-controllers and typedi to implement the line with Express.</p>

<h4><b>(1) Routing Controllers</b></h4>

<p>Routing Controller is a library that helps to create controller to process HTTP Request in Express.js or koa.js. The method of use is not different from NestJS, the Controller in Spring boot.</p>

<p><a href="https://www.npmjs.com/package/routing-controllers" rel="noopener" target="_blank">routing-controllers</a> — Create structured, declarative and beautifully organized class-based controllers with heavy decorators usage for Express / Koa using TypeScript.. Latest version: 0.10.4, last published: 5 months ago. Start using routing-controllers in your project by runni</p>

<h4><b>(2) Typedi</b></h4>

<p>Tpyedi is a package for JS, TS dependency injections. It can be used to help injection dependency with containers like Spring Container.</p>

<p><a href="https://www.npmjs.com/package/typedi" rel="noopener" target="_blank">typedi</a> — Dependency injection for TypeScript.. Latest version: 0.10.0, last published: 3 years ago. Start using typedi in your project by running `npm i typedi`. There are 667 other projects in the npm registry using typedi.</p>

<h3><b>1. Create the project.</b></h3>

<p>First, use the yarn to create a Node.js project. This section does not provide detailed explanations. It will be based on Typescript.</p>

```bash
yarn init -y
```

<p>Then install the necessary package first.</p>

```typescript
yarn add express

yarn add -D @types/express typescript @types/express @types/node nodemon ts-node
```

<p>And then you can quickly create to tsconfig.json. </p>

```bash
npx tsc --init
```

```bash
# tsconfig.json

{
  "compileOnSave": false,
  "compilerOptions": {
    "target": "es2017",
    "lib": ["es2017", "esnext.asynciterable"],
    "typeRoots": ["node_modules/@types"],
    "allowSyntheticDefaultImports": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "forceConsistentCasingInFileNames": true,
    "moduleResolution": "node",
    "module": "commonjs",
    "pretty": true,
    "sourceMap": true,
    "declaration": true,
    "outDir": "dist",
    "allowJs": true,
    "noEmit": false,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "importHelpers": true,
    "baseUrl": "src"
  },
  "include": ["src/**/*.ts", "src/**/*.json", ".env"],
  "exclude": ["node_modules", "src/http", "src/logs", "src/tests"]
}
```

<p>Then create a src in the root directory and set up server.ts and app.ts each below.</p>

```bash
├── src
│   ├── app.ts
│   └── server.ts
│       └── BaseTime.Entity.ts
├── tsconfig.json
├── package.json
```

```typescript
// ** app.ts

// ** Module Imports
import express from "express";

export class App {
  public app: express.Application;

  constructor() {
    this.app = express();
  }

  /**
   * Express를 시작한다.
   * @param port 포트
   */
  public async createExpressServer(port: number): Promise<void> {
    this.app.listen(port, () => {
      console.log(`Server is running on PORT : ${port}`);
    });
  }
}
```

```typescript
// ** Server.ts

import { App } from "./app";

try {
  const app = new App();
  const port = 3000;

  app.createExpressServer(port);
} catch (error) {
  console.error(error);
}
```

<p>If you’ve configured this, now let’s create and run the nodemon.json settings for running and the script to run on packange.json.</p>

<p>Create the nodemon.json file in the root directory first and then write as below.</p>

```typescript
// ** nodemon.json
{
  "watch": ["./src"],
  "ext": "ts",
  "ignore": ["./test/*"],
  "exec": "ts-node --transpile-only src/server.ts"
}
```

<p>After that, if you add the running script to package.json as below, you can run it.</p>

```typescript
  "scripts": {
    "build": "tsc",
    "dev": "nodemon"
  },
```

<p>Now, by entering the dev command entered in the script, you can check that the server is activated.</p>

```bash
yarn dev
```

<figure class="alignCenter">
        <img alt="Express + routing-controllers + typedi (1) - Routing Controller — Image 2" decoding="async" loading="lazy" src="/tistory/151/2.png"/>
</figure>

<h3><b>2. Routing Controller</b></h3>

<p>Before doing DI, first start with the Routing Controller settings to catch Http Request as a Controller. Install the package first.</p>

```typescript
yarn add routing-controllers class-transformer class-validator cors reflect-metadata

yarn add -D tslib @types/cors
```

<p>Now let’s create the utils and controller folder within src and try to create routingConfig.ts and app.controller.ts each in it.</p>

```typescript
├── app.ts
├── controller
│   └── app.controller.ts
├── server.ts
└── utils
    └── routingConfig.ts
```

<p>First, set up the Routing Controller settings in the routingConfig file.</p>

```typescript
// ** src/utils/routingConfig.ts

export const routingControllerOptions = {
  cors: true,
  routePrefix: "/", // ** Base url
  controllers: [`${__dirname}/../controller/*{.ts,.js}`], // ** Controller Sacn
  middlewares: [`${__dirname}/../middleware/*{.ts,.js}`], // ** Middleware Scan
  defaultErrorHandler: false,
};
```

<p>And set up app.controller.ts as below.</p>

```typescript
// ** Module Imports
import { JsonController } from "routing-controllers";

@JsonController()
export default class AppController {
  constructor() {}
}
```

<p>Now, you need to set up the settings for the Routing Controller in app.ts. In addition to the settings for Routing Controller, we have added basic middleware.</p>

```typescript
import "reflect-metadata";

// ** Module Imports
import express from "express";
import { useExpressServer } from "routing-controllers";
import { routingControllerOptions } from "./utils/routingConfig";
import cors from "cors";

export class App {
  public app: express.Application;

  constructor() {
    this.app = express();
    this.setMiddlewares();
  }

  /**
   * 미들웨어를 세팅한다.
   */
  private setMiddlewares(): void {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: false }));
    this.app.use(cors());
  }

  /**
   * Express를 시작한다.
   * @param port 포트
   */
  public async createExpressServer(port: number): Promise<void> {
    useExpressServer(this.app, routingControllerOptions); // ** Routing Controller Config
    this.app.listen(port, () => {
      console.log(`Server is running on PORT : ${port}`);
    });
  }
}
```

<p>Now go back to app.controller and try routing processing again.</p>

```typescript
// ** Module Imports
import { Get, JsonController } from "routing-controllers";

@JsonController()
export default class AppController {
  constructor() {}

  @Get("/") // ** Get : "/" 으로 들어온 요청 잡음
  public hello() {
    return "Hello world";
  }
}
```

<p>Now the setup for Routing Controller is over. Now, when you enter localhost:3000, you can see that it is exposed.</p>

<figure class="alignCenter">
        <img alt="Express + routing-controllers + typedi (1) - Routing Controller — Image 3" decoding="async" loading="lazy" src="/tistory/151/3.png"/>
</figure>

<p>It was long and long, but when you see the current code, it doesn’t look different from the Controller that routes in Spring boot or NestJS. Go to the official document and see more information about different methods.</p>
