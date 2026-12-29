---
title: "[Nest JS] 전화번호부 API 개발하기(2) - DTO, PIPE, Module"
description: "전 게시글에서 Controller와 Service를 이용해서 API를 개발 했는 데, 이번에는 DTO, PIPE와 Module에 대해서 알아보자"
pubDate: "2022-08-24T11:25:48+09:00"
category: "B.E/Nest JS"
tistoryId: 95
---

<p>전 게시글에서 Controller와 Service를 이용해서 API를 개발 했는 데, 이번에는 DTO, PIPE와 Module에 대해서 알아보자</p>

<h3><b>DTO</b></h3>

<figure class="alignCenter">
        <img alt="[Nest JS] 전화번호부 API 개발하기(2) - DTO, PIPE, Module — 이미지 1" decoding="async" loading="lazy" src="/tistory/95/1.png"/>
</figure>

<p>Dto란 Data Trasfer Object의 약자로, 계층간 데이터를 교환하기 위해 사용하는 로직을 가지지 않는 데이터 객체다.</p>

<p>Client(Brower)에서 Controller로, Service로 계속 계층을 이동할 때는 DTO를 사용한다.</p>

<p>전화번호를 생성할 때 계층간 이동에 사용할 DTO를 생성해보자.</p>

<p><b>[/src/phonebook/dto/phonebook.req.dto]</b></p>

```typescript
export class CreatePhoneBookDTO{
    name : string
    phone : string
}
```

<p>DTO를 생성하는 방법은 간단하다. 계층 간 이동에 필요한 필드를 생성하면 된다.</p>

<p>생성한 후에는 DTO를 각 Controller와 Service에 적용시키면 끝이다.</p>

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

<p><b>파이프는 @Injectable 데코레이터가 달린 클래스이며, 예외처리를 할 때 사용 할 수 있다.</b></p>

<figure class="alignCenter">
        <img alt="" decoding="async" height="304" loading="lazy" src="/tistory/95/2.png" width="500"/>
    <figcaption>출처 : John Ahn님의 Nest JS 따라하기 강좌</figcaption>
</figure>

<p>클라이언트로부터 요청이 오면, 해당 요청의 데이터에 대한 데이터를 처리하며, 문제가 있을 경우, 해당 파이프를 통과하지 못 하고, error를 처리하는 Handler로 넘긴다.</p>

<p>PIPE에는 <span>Data Transfromation</span>과 <span>Data Validation</span>이 있다.</p>

<p><b>Data Transfromatin</b>은 입력 받은 데이터를 원하는 형식으로 변환시켜준다. 예를 들어, 문자로 넘어온 값을 숫자로 변환할 수 있다.</p>

<p><b>Data Validation</b>은 유효성을 체크하며, 입력 받은 데이터를 평가하여 유효하면, 데이터를 변경하지 않은 상태로 전달하고, 데이터가 유효하지 않은 경우 예외를 발생 시킨다.</p>

<p>일단 두가지 Module를 설치하자.</p>

```bash
npm install class-validator class-transformer
```

<p>그리고 Main.ts에 app.useGlobalPipes를 사용하여 파이프 설정을 하고 DTO에 원하는 유효성 검사 데코레이터를 필드에 추가하면 설정은 끝난다.</p>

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

<p>현재는 AppModule에 모든 Service와 Controller를 import 하지만, 기능 단위로 Controller와 Service를 여러개의 모듈로 관리할 수 있다.</p>

<p>우리는 phonebookModule를 생성하여, 해당하는 Service와 Controller를 관리해보자</p>

<p>먼자 module을  생성한다.</p>

```bash
nest g mo
```

<p>생성을 한 파일에 우리는 우리가 작업한 Service와 Module을 import 하자.</p>

<p>Controller는 controllers에 Service는 Provider에 import를 하면 되고, 우리가 생성한 모듈을 이제 AppModule에 import 하면 끝난다.</p>

<p><b>[phonebook.module.ts] -&gt; 수정 전</b></p>

```typescript
import { Module } from '@nestjs/common';

@Module({})
export class PhonebookModule {}
```

<p><b>[phonebook.module.ts] -&gt; 수정 후</b></p>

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

<p>PhonebookModule이 이미 import 되어있지만 주의할 점은, 기존의 AppModule에 있던 PhonebookService와 PhonebookController를 지워주자.</p>

<p>그 이유는 PhonebookModule에 import 되어있기에, 중복으로 적용되면 에러가 난다.</p>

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
