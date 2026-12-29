---
title: "Building a Phone Book API with NestJS, Part 2: DTOs, Pipes, and Modules"
description: "We’ve developed the API using Controller and Service, this time let’s learn about DTO, PIPE and Module."
pubDate: "2022-08-24T11:25:48+09:00"
category: "B.E/Nest JS"
tistoryId: 95
---

<p>We’ve developed the API using Controller and Service, this time let’s learn about DTO, PIPE and Module.</p>

<h3><b>DTO</b></h3>

<figure class="alignCenter">
        <img alt="[NestJS] Phone Number API Development(2) - DTO, PIPE, Module — Image 1" decoding="async" loading="lazy" src="/tistory/95/1.png"/>
</figure>

<p>Data Trasfer Object is a data object that has no logic to exchange data between layers.</p>

<p>When moving the layer from Client (Brower) to Controller, to Service, DTO is used.</p>

<p>Let’s try to create a DTO that is used for layer-interchange movement when creating a phone number.</p>

<p><b>[/src/phonebook/dto/phonebook.req.dto]</b></p>

```typescript
export class CreatePhoneBookDTO{
    name : string
    phone : string
}
```

<p>The way to create DTO is simple. Create the fields needed to move between layers.</p>

<p>After it is created, the DTO will be applied to each Controller and Service.</p>

```typescript
... Controller

@Post()
async save(@Body() req: CreatePhoneBookDTO) {
  return this.phonebookService.save(req)
}

... Service

async save(req: CreatePhoneBookDTO) {
    this.phonebookList.push({
      idx: this.phonebookList.length + 1,
      ...req,
    })
}
```

<h3><b>PIPE</b></h3>

<p><b>Pipe is a class of @Injectable Decorator, which can be used when doing exceptional processing.</b></p>

<figure class="alignCenter">
        <img alt="" decoding="async" height="304" loading="lazy" src="/tistory/95/2.png" width="500"/>
    <figcaption>Source: John Ahn's NestJS Following Course</figcaption>
</figure>

<p>When a request comes from the client, the data on the data of the request is processed, and if there are problems, the pipes cannot pass, and they are transferred to the Handler that deals with the error.</p>

<p>by Pipe <span>Data Transfromation</span>and <span>Data Validation</span>There is this.</p>

<p><b>Data Transfromatin</b>Convert the input data to the form you want. For example, you can convert the value translated into a letter to a number.</p>

<p><b>Data Validation</b>It checks validity, evaluates and validates the data entered, transmits the data to an unchanged state, and causes exceptions if the data is not valid.</p>

<p>Install two modules.</p>

```bash
npm install class-validator class-transformer
```

<p>And when you use app.useGlobalPipes in Main.ts to set up the pipes and add the desired validity check decorer to the DTO to the field, the settings will end.</p>

<p><b>[main.ts]</b></p>

```typescript
import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.useGlobalPipes(new ValidationPipe())
  await app.listen(3000)
}
bootstrap()
```

<p><b>[phonebook.req.dto.ts]</b></p>

```typescript
import { IsString } from 'class-validator'

export class CreatePhoneBookDTO {
  @IsString()
  name: string

  @IsString()
  phone: string
}
```

<h3><b>Module</b></h3>

<p>Currently, all the Services and Controller are imported into AppModule, but you can manage the Controller and Service in multiple modules as a function unit.</p>

<p>We create phonebookModule and manage the relevant Service and Controller.</p>

<p>Create a Mona module.</p>

```bash
nest g mo
```

<p>In a file we generate, let’s import the Service and Module we worked.</p>

<p>The controller is the controller, the service is imported to the provider, and the modules we have created are now imported to the AppModule.</p>

<p><b>[phonebook.module.ts] -&gt; modified before</b></p>

```typescript
import { Module } from '@nestjs/common';

@Module({})
export class PhonebookModule {}
```

<p><b>[phonebook.module.ts] -&gt; after modification</b></p>

```typescript
import { Module } from '@nestjs/common'
import { PhonebookController } from './phonebook.controller'
import { PhonebookService } from './phonebook.service'

@Module({
  controllers: [PhonebookController],
  providers: [PhonebookService],
})
export class PhonebookModule {}
```

<p>PhonebookModule has already been imported, but it is important to note that let’s delete the PhonebookService and PhonebookController in the existing AppModule.</p>

<p>That's because it's imported to PhonebookModule, and if applied as a duplicate, there's an error.</p>

<p><b>[AppModule.ts]</b></p>

```typescript
import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { PhonebookModule } from './phonebook/phonebook.module'

@Module({
  imports: [PhonebookModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```
