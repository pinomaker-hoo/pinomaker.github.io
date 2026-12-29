---
title: "Building a Custom Router Decorator with Express"
description: "Create a custom router decorator and use it to register routes in an Express application."
pubDate: "2024-05-13T04:47:15+09:00"
category: "B.E/Node JS"
tistoryId: 161
---

<blockquote>Reference: https://javascript.plainenglish.io/how-to-write-simple-router-decorators-for-expressjs-with-typescript-3b8340b4d453</blockquote>

<p><a href="https://javascript.plainenglish.io/how-to-write-simple-router-decorators-for-expressjs-with-typescript-3b8340b4d453" rel="noopener" target="_blank">How to Create Express Router Decorators with TypeScript</a> — Make Express server routers cleaner with TypeScript decorators</p>

<h3><b>00. Before entering</b></h3>

<p>I’ve been talking about it in other articles, but the writer has learned backend in NodeJS -&gt; Spring Boot -&gt; NestJS order and is now familiar with configuring services into the Controller - Service - Repository - Domain layer structure.</p>

<p>When I’m mainly configured to Node, I choose NestJS but sometimes I use Express and I use Routing Controller to process routing and TypeDI to process DI.</p>

<p>But the recent article is interesting and I try to fix it. Implement the Routing Decorator without using external library. The post is close to following the post above.</p>

<h3><b>01. Set up the project.</b></h3>

<p>Go to project settings quickly using Express + Typescript.</p>

```typescript
pnpm init
pnpm install -D typescript ts-node @types/express reflect-metadata nodemon tsconfig-paths
pnpm install express
npx tsc -init
```

<p>In the example, it is a tsconfig.json file that emitsDecoratorMetadata, experimentalDecorator must be set to true.true must be set to decorators.</p>

```bash
{
  "compilerOptions": {
    "target": "ES2018",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true,
    "rootDir": "./src",
    "outDir": "./dist",
    "forceConsistentCasingInFileNames": true
  }
}
```

<p>Then implement app.ts and server.ts in the src folder to run.</p>

```typescript
// ** src/app.ts

import "reflect-metadata";

// ** Module Imports
import express from "express";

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
  }

  /**
   * Express를 시작한다.
   * @param port 포트
   */
  public async createExpressServer(port: number): Promise<void> {
    try {
      this.app.listen(port, "0.0.0.0", () => {
        console.log(`Server is running on PORT : ${port} on ENV`);
      });
    } catch (error) {
      console.error("Server start failed");
      console.error(error);
    }
  }
}
```

```typescript
// ** src/server.ts

import { App } from "./app";

try {
  const app = new App();
  const port = 3000;

  app.createExpressServer(port);
} catch (error) {
  console.error(error);
}
```

<p>The writer configures nodemon.json as below to think of killing the server using nodemon.</p>

```typescript
{
  "watch": ["./src"],
  "ext": "ts",
  "ignore": ["./test/*"],
  "exec": "ts-node -r tsconfig-paths/register --transpile-only src/server.ts"
}
```

<p>Now, when you click the command below on the terminal, the server will be running.</p>

```typescript
pnpm nodemon
```

<figure class="alignCenter">
        <img alt="Use Express to create a Custom Router Decorator. — Image 1" decoding="async" loading="lazy" src="/tistory/161/1.png"/>
</figure>

<h3><b>02. The Decorator.</b></h3>

<p>Let’s try the Decorator. Start with the Metadata Key.</p>

```typescript
// ** /src/decorator/metadata.key.ts

export enum MetadataKeys {
  BASE_PATH = "base_path",
  ROUTERS = "routers",
}
```

<p>Then we create the @Controller Decorator that uses the metadata.</p>

```typescript
// ** /src/decorator/controller.decorator.ts

import { MetadataKeys } from "./metadata.keys";

const Controller = (basePath: string): ClassDecorator => {
  return (target) => {
    Reflect.defineMetadata(MetadataKeys.BASE_PATH, basePath, target);
  };
};
export default Controller;
```

<p>Now, let’s create a router decorator. The writer created five methods of GET, POST, PUT, DELETE and PATCH that are frequently used.</p>

```typescript
// ** /src/decorator/handlers.decorator.ts

import { MetadataKeys } from "./metadata.keys";

export enum Methods {
  GET = "get",
  POST = "post",
  PUT = "put",
  DELETE = "delete",
  PATCH = "patch",
}
export interface IRouter {
  method: Methods;
  path: string;
  handlerName: string | symbol;
}
const methodDecoratorFactory = (method: Methods) => {
  return (path: string): MethodDecorator => {
    return (target, propertyKey) => {
      const controllerClass = target.constructor;
      const routers: IRouter[] = Reflect.hasMetadata(
        MetadataKeys.ROUTERS,
        controllerClass
      )
        ? Reflect.getMetadata(MetadataKeys.ROUTERS, controllerClass)
        : [];
      routers.push({
        method,
        path,
        handlerName: propertyKey,
      });
      Reflect.defineMetadata(MetadataKeys.ROUTERS, routers, controllerClass);
    };
  };
};

export const Get = methodDecoratorFactory(Methods.GET);
export const Post = methodDecoratorFactory(Methods.POST);
export const Put = methodDecoratorFactory(Methods.PUT);
export const Delete = methodDecoratorFactory(Methods.DELETE);
export const Patch = methodDecoratorFactory(Methods.PATCH);
```

<p>03. Use the Decorator.</p>

<p>Now, make the UserController and try using Decorator simply.</p>

```typescript
// ** /src/user.controller.ts

import { Request, Response } from "express";
import Controller from "./decorator/controller.decorator";
import { Get } from "./decorator/handlers.decorator";

@Controller("/user")
export default class UserController {
  @Get("/")
  public getUser(req: Request, res: Response) {
    res.status(200).json({ message: "GET /user" });
  }
}
```

<p>This is the only thing I wish the code would return, but we need to configure the router using the Controller we have created and then go through the process of registration in the router after obtaining the desired information based on the Decorator used by turning the Controller used in server.ts again.</p>

<p>I first created the controller files to manage in one place.</p>

```typescript
// /src/decorator/controller.ts

// ** Controller Imports

import UserController from "../user.controller";

export const controllers = [UserController];
```

<p>And you can register at server.ts when Express is running.</p>

```typescript
// ** src/app.ts

import "reflect-metadata";

// ** Module Imports
import express, { Handler } from "express";
import { controllers } from "./decorator/controller";
import { MetadataKeys } from "./decorator/metadata.keys";
import { IRouter } from "./decorator/handlers.decorator";

export class App {
  public app: express.Application;

  constructor() {
    this.app = express();
    this.setMiddlewares();
    this.registerRouters();
  }

  /**
   * 미들웨어를 세팅한다.
   */
  private setMiddlewares(): void {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: false }));
  }

  /**
   * Router를 등록한다.
   */
  private registerRouters() {
    const info: Array<{ api: string; handler: string }> = [];

    controllers.forEach((controllerClass) => {
      const controllerInstance: { [handleName: string]: Handler } =
        new controllerClass() as any;

      const basePath: string = Reflect.getMetadata(
        MetadataKeys.BASE_PATH,
        controllerClass
      );
      const routers: IRouter[] = Reflect.getMetadata(
        MetadataKeys.ROUTERS,
        controllerClass
      );

      const exRouter = express.Router();

      routers.forEach(({ method, path, handlerName }) => {
        exRouter[method](
          path,
          controllerInstance[String(handlerName)].bind(controllerInstance)
        );

        info.push({
          api: `${method.toLocaleUpperCase()} ${basePath + path}`,
          handler: `${controllerClass.name}.${String(handlerName)}`,
        });
      });

      this.app.use("/api" + basePath, exRouter);
    });
  }

  /**
   * Express를 시작한다.
   * @param port 포트
   */
  public async createExpressServer(port: number): Promise<void> {
    try {
      this.app.listen(port, "0.0.0.0", () => {
        console.log(`Server is running on PORT : ${port} on ENV`);
      });
    } catch (error) {
      console.error("Server start failed");
      console.error(error);
    }
  }
}
```

<p>Now it will be well driven.</p>

<figure class="alignLeft">
        <img alt="Use Express to create a Custom Router Decorator. — Image 2" decoding="async" loading="lazy" src="/tistory/161/2.png"/>
</figure>

<h3><b>03. to finish.</b><b></b></h3>

<p>I’ve always used a given library or Decorator so that I didn’t think we would try to implement the Route Decorator directly, and it seems good for you to find a good text and know more about one layer but it’s still enough to understand.</p>

<p>First, we want to implement Custom DI separately and try to modify the injection of the Controller as possible.</p>
