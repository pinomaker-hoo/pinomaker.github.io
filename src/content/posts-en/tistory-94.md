---
title: "Building a Phone Book API with NestJS, Part 1"
description: "Use NestJS to develop the phone number API."
pubDate: "2022-08-24T10:51:27+09:00"
category: "B.E/Nest JS"
tistoryId: 94
---

<p>Use NestJS to develop the phone number API.</p>

<p>You will be able to create a phone number section, list searches, single searches, and modify, delete, image, and JWT will be completed as soon as time comes.</p>

<h3><b>Create entity</b></h3>

<p>Create the entity first.</p>

<p>Entity is one object, and the number of the project.</p>

<p><b>[phonebook.entity.ts]</b></p>

```typescript
export class Phonebook {
  idx: number
  name: string
  phone: string
}
```

<h3><b>The service generated.</b></h3>

<p>You can easily create the Service by command below.</p>

```typescript
nest g s
```

<p>List views, single views, generate that is the business logic to process Service.</p>

<p>Not yet having a DB connection, creating and developing a virtual storage layout.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>Functional</td>
<td>The name of the officer.</td>
<td>and be</td>
</tr>
<tr>
<td>List of searches</td>
<td>getAllList</td>
<td>Returns the list of all telephone numbers.</td>
</tr>
<tr>
<td>The Single Meeting</td>
<td>getOne</td>
<td>The IDX receives and returns one of the IDX phone numbers.</td>
</tr>
<tr>
<td>Number of phone generated.</td>
<td>save</td>
<td>Name, phone and save in the temporary storage.</td>
</tr>
</tbody>
</table></div>

<p><b>[phonebook.service.ts]</b></p>

```typescript
import { Injectable } from '@nestjs/common'
import { Phonebook } from './phonebook.entity'

@Injectable()
export class PhonebookService {
  // 임시 저장소
  private phonebookList: Phonebook[] = []
  
  // 목록 조회
  async getAllList(): Promise<Phonebook[]> {
    return this.phonebookList
  }

  // 단일 조회
  async getOne(idx: number): Promise<Phonebook> {
    return this.phonebookList.find((item) => item.idx === idx)
  }

  // 전화번호 생성
  async save(name: string, phone: string) {
    this.phonebookList.push({
      idx: this.phonebookList.length + 1,
      name: name,
      phone: phone,
    })
  }
}
```

<h3><b>Create controller.</b></h3>

<p>You can easily create a controller with the command below.</p>

```bash
nest g co
```

<p>Add a list view, single view, and controller for generation.</p>

<p>You can use @Param to process URL parameters, and you can use @Body to extract requested Body messages.</p>

<p><b>[phonebook.controller.ts]</b></p>

```typescript
import { Body, Controller, Get, Param, Post } from '@nestjs/common'
import { PhonebookService } from './phonebook.service'

@Controller('phonebook')
export class PhonebookController {
  // 생성자를 사용해, phoneService 생성
  constructor(private readonly phonebookService: PhonebookService) {}
  
  @Get()
  async getAllList() {
    return this.phonebookService.getAllList()
  }

  @Get('/:id')
  async getOne(@Param('id') idx: string) {
    return this.phonebookService.getOne(parseInt(idx))
  }

  @Post()
  async save(@Body() name: string, phone: string) {
    return this.phonebookService.save(name, phone)
  }
}
```

<h3><b>POSTMAN TEST</b></h3>

<p><b>1. Number of phone generated.</b></p>

<figure class="alignLeft">
        <img alt="[NestJS] Phone Number API Development (1) — Image 1" decoding="async" loading="lazy" src="/tistory/94/1.png" width="400"/>
</figure>

<p><b>2. List of searches</b></p>

<figure class="alignLeft">
        <img alt="[NestJS] Phone Number API Development (1) — Image 2" decoding="async" height="683" loading="lazy" src="/tistory/94/2.png" width="400"/>
</figure>

<p><b>3. The Single Meeting</b></p>

<figure class="alignLeft">
        <img alt="[NestJS] Phone Number API Development (1) — Image 3" decoding="async" loading="lazy" src="/tistory/94/3.png" width="400"/>
</figure>
