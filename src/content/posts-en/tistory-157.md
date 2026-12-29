---
title: "Handling NestJS Events with @nestjs/event-emitter"
description: "NestJS, like the features of Events in Spring boot, provides the ability to publish and subscribe events using @NestJS/event-emiiter."
pubDate: "2024-04-11T17:52:49+09:00"
category: "B.E/Nest JS"
tistoryId: 157
---

<p>NestJS, like the features of Events in Spring boot, provides the ability to publish and subscribe events using @NestJS/event-emiiter.</p>

<p>The advantage is that using these functions, you can separate and develop several functions from logic.</p>

<p>Today we want to fix the ability to publish and subscribe events on NestJS!</p>

<h3><b>00. Before entering the project.</b></h3>

<p>Create a new project for the post. If you use the command below, the package manager will be asked to choose npm, yarn, and pnpm.</p>

```bash
npx nest new [project name]
```

<p>When the project is created, it will be successful when it comes down.</p>

<figure class="alignLeft">
        <img alt="NestJS Event Processing (@NestJS/event-emitter) — Image 1" decoding="async" loading="lazy" src="/tistory/157/1.png"/>
</figure>

<h3><b>01. Set up the event-emitter</b></h3>

<p>First, install @NestJS/event-emiiter.</p>

```bash
pnpm install @nestjs/event-emiiter
```

<p>After installing, it is ready to import the modules into AppModule.</p>

```typescript
// ** Nest Imports
import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';

// ** Custom Module Imports
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [EventEmitterModule.forRoot()],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

<p>We don’t have any options for now, but we can actually give you a variety of options. There is a feature that can process the message name with wildcard.</p>

```typescript
EventEmitterModule.forRoot({
  // set this to `true` to use wildcards
  wildcard: false,
  // the delimiter used to segment namespaces
  delimiter: '.',
  // set this to `true` if you want to emit the newListener event
  newListener: false,
  // set this to `true` if you want to emit the removeListener event
  removeListener: false,
  // the maximum amount of listeners that can be assigned to an event
  maxListeners: 10,
  // show event name in memory leak message when more than maximum amount of listeners is assigned
  verboseMemoryLeak: false,
  // disable throwing uncaughtException if an error event is emitted and it has no listeners
  ignoreErrors: false,
})
```

<h3>02. Event Listener</h3>

<p>Now you will create the Class, AppListener, which subscribes to Event. Before creating, first create the EventDto data that the event gives and receives.</p>

```typescript
export class EventDto {
  message: string;
}
```

<p>And then let us declare AppListener as below to allow you to subscribe to the Event.</p>

<p>If you see the code below in detail, you can use the @OnEvent() method to see the name of app.event is subscribing to an event with and receive EventDto as data about it. </p>

<p>In fact, @OnEvent doesn’t matter where Provider or Controller runs, but I prefer to make it different from the Class Event Listener that subscribes to the Event.</p>

```typescript
// ** Nest Imports
import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { EventDto } from './event.dto';

@Injectable()
export class AppListener {
  constructor() {}

  @OnEvent('app.event')
  handleEvent(event: EventDto) {
    console.log(event);
  }
}
```

<p>Now let’s register the created EventListener as the Provider of AppModule.</p>

```typescript
// ** Nest Imports
import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';

// ** Custom Module Imports
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppListener } from './app.listener';

@Module({
  imports: [EventEmitterModule.forRoot({})],
  controllers: [AppController],
  providers: [AppService, AppListener],
})
export class AppModule {}
```

<h3><b> 03. Event Release</b></h3>

<p>Remove the existing getHello method in AppService and create a new method to release Event.</p>

<p>First, use the generator to DI EventEmitter2. You can use the emit method of this class to publish an Event.</p>

<p>EventEmiiter2’s emit method uses the message key to receive from @OnEvent to issue the event. This is the app.event that you have previously created in the handleEvent of AppListen.</p>

<p>And you can also use the Dto to send data from handleEvent method.</p>

```typescript
// ** Nest Imports
import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class AppService {
  constructor(private readonly eventEmitter: EventEmitter2) {}

  /**
   * Message를 받아서 Event를 발행합니다.
   * @param message
   */
  public publishEvent(message: string): void {
    this.eventEmitter.emit('app.event', {
      message,
    });
  }
}
```

<h3><b>04. Testing</b></h3>

<p>Now, if the Get request comes from AppController, write the code to call the publishEvent method in AppService and call the API.</p>

```typescript
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    this.appService.publishEvent('Hello world');

    return 'Hello World!';
  }
}
```

<p>When you test the API, you can see that console is well recorded with the code of console.log (event) in handleEvent.</p>

<figure class="alignCenter">
        <img alt="NestJS Event Processing (@NestJS/event-emitter) — Image 2" decoding="async" loading="lazy" src="/tistory/157/2.png"/>
</figure>

<h3><b>05. Finished by</b></h3>

<p>Today we’ve learned about NestJS’s Event Release, subscription features. If you use this function, I think it’s better to separate interests in the method.</p>

<p>The writer was ongoing a MSA-based project, using all request_log and the necessary record data to publish and use an event in Log Server using Rabbit MQ, which was then used with NestJS’s Event feature to separate interests.</p>
