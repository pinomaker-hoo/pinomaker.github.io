---
title: "[Nest JS] 전화번호부 API 개발하기(1)"
description: "Nest JS를 이용해서 전화번호 API를 개발하자."
pubDate: "2022-08-24T10:51:27+09:00"
category: "B.E/Nest JS"
tistoryId: 94
---

<p>Nest JS를 이용해서 전화번호 API를 개발하자.</p>

<p>전화번호부를 생성하거나, 목록 조회, 단일 조회를 할 수 있고, 수정, 삭제, 이미지, JWT까지 시간이 되면 작성할 예정이다.</p>

<h3><b>Entity 생성</b></h3>

<p>먼저 Entity를 생성하자.</p>

<p>Entity는 하나의 객체라고 생각하면 되고, 해당 프로젝트에선 전화번호라고 생각하자.</p>

<p><b>[phonebook.entity.ts]</b></p>

```typescript
export class Phonebook {
  idx: number
  name: string
  phone: string
}
```

<h3><b>Service 생성</b></h3>

<p>아래의 명령어로 쉽게 Service를 생성할 수 있다.</p>

```typescript
nest g s
```

<p>목록 조회, 단일 조회, 생성 즉 비즈니스 로직을 처리할 Service를 생성하자.</p>

<p>아직 DB 연결을 하지 않기에, 가상 저장소인 배열을 만들어서 개발한다.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>기능</td>
<td>함수 이름</td>
<td>내용</td>
</tr>
<tr>
<td>목록 조회</td>
<td>getAllList</td>
<td>모든 전화번호부 목록을 반환한다.</td>
</tr>
<tr>
<td>단일 조회</td>
<td>getOne</td>
<td>idx를 받아 해당 idx의 전화번호 하나를 반환한다.</td>
</tr>
<tr>
<td>전화번호 생성</td>
<td>save</td>
<td>name, phone을 받아서 임시 저장소에 저장한다.</td>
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

<h3><b>Controleller 생성</b></h3>

<p>아래의 명령어로 쉽게 Controller를 생성 할 수 있다.</p>

```bash
nest g co
```

<p>목록 조회, 단일 조회, 생성을 위한 콘트롤러를 추가한다.</p>

<p>@Param을 이용해 URL 파라미터 처리를 할 수 있으며, @Body를 이용해 요청 Body 메세지를 추출할 수 있다.</p>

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

<p><b>1. 전화번호 생성</b></p>

<figure class="alignLeft">
        <img alt="[Nest JS] 전화번호부 API 개발하기(1) — 이미지 1" decoding="async" loading="lazy" src="/tistory/94/1.png" width="400"/>
</figure>

<p><b>2. 목록 조회</b></p>

<figure class="alignLeft">
        <img alt="[Nest JS] 전화번호부 API 개발하기(1) — 이미지 2" decoding="async" height="683" loading="lazy" src="/tistory/94/2.png" width="400"/>
</figure>

<p><b>3. 단일 조회</b></p>

<figure class="alignLeft">
        <img alt="[Nest JS] 전화번호부 API 개발하기(1) — 이미지 3" decoding="async" loading="lazy" src="/tistory/94/3.png" width="400"/>
</figure>
