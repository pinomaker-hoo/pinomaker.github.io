---
title: "BullMQ는 언제 쓸까? NestJS에서의 기본 사용처 정리"
description: "이미 쓰고 있는 Redis로 메시지 큐를 구성하고 싶어 BullMQ를 선택했다. 기본 개념과 NestJS 사용법, 이메일 발송·웹훅·예약·배치 같은 대표적인 사용처를 정리한다."
pubDate: "2026-12-30T18:00:00+09:00"
category: "B.E/Nest JS"
---

회사 서비스에 메시지 큐가 필요해졌을 때 BullMQ를 선택했다. 이유는 단순하다. 큐를 위해 별도의 리소스를 추가하지 않고, 이미 쓰고 있는 Redis 위에서 메시지 큐를 쓰고 싶었다.

이 글에서는 BullMQ가 무엇인지, NestJS에서 어떻게 쓰는지, 어떤 작업에 쓰면 좋은지 정리한다.

## BullMQ란?

BullMQ는 Redis를 저장소로 쓰는 Node.js용 작업 큐 라이브러리다. 지금 당장 끝내지 않아도 되는 일을 큐에 넣어 두고, 뒤에서 하나씩 꺼내 처리하게 해 준다.

```text
Queue.add()  ──▶  Redis  ──▶  Worker
  작업 등록        작업 보관      작업 처리
```

기본 개념은 세 가지만 알면 된다.

| 개념 | 역할 |
| --- | --- |
| Queue | 작업을 등록하는 곳 |
| Job | 처리할 작업 하나. 이름과 데이터를 가진다 |
| Worker | 큐에서 작업을 꺼내 실행하는 곳 |

## 왜 BullMQ를 선택했나

메시지 큐로는 RabbitMQ, Kafka, AWS SQS 같은 선택지도 있다. 하지만 새로운 리소스를 추가하면 비용뿐 아니라 배포, 모니터링, 장애 대응까지 관리할 것이 늘어난다.

우리에게 필요한 것은 메일 발송이나 배치 같은 작업을 뒤에서 처리하고, 실패하면 다시 시도하는 정도였다. Redis는 이미 캐시로 쓰고 있었으므로 라이브러리만 추가하면 시작할 수 있었다. NestJS가 `@nestjs/bullmq` 패키지를 공식으로 제공하는 점도 편했다.

반대로 여러 언어로 만든 서비스가 메시지를 주고받거나, 대량의 이벤트를 오래 보관하고 다시 읽어야 한다면 RabbitMQ나 Kafka 같은 전용 시스템을 검토하는 편이 낫다.

## NestJS에서 사용하기

패키지를 설치한다.

```bash
npm install @nestjs/bullmq bullmq
```

Redis 연결 정보와 사용할 큐를 등록한다.

```typescript
@Module({
  imports: [
    BullModule.forRoot({
      connection: { host: 'localhost', port: 6379 },
    }),
    BullModule.registerQueue({ name: 'mail' }),
  ],
  providers: [MailService, MailConsumer],
})
export class MailModule {}
```

작업을 등록하는 쪽에서는 큐를 주입받아 `add()`를 호출한다.

```typescript
@Injectable()
export class MailService {
  constructor(@InjectQueue('mail') private readonly mailQueue: Queue) {}

  async sendWelcomeMail(userId: number) {
    await this.mailQueue.add('welcome', { userId });
  }
}
```

처리하는 쪽은 `WorkerHost`를 상속하고 `process()`를 구현한다.

```typescript
@Processor('mail')
export class MailConsumer extends WorkerHost {
  async process(job: Job<{ userId: number }>) {
    // job.data.userId로 사용자를 조회해 메일을 보낸다
  }
}
```

작업 데이터는 JSON으로 저장된다. 엔티티를 통째로 넣으면 꺼낼 때 메서드가 사라지므로 ID처럼 필요한 값만 넣는 것이 좋다.

## 대표적인 사용처

### 1. 이메일, 문자, 푸시 알림 발송

가장 흔한 사용처다. 회원가입 API가 메일 발송까지 기다리면 응답이 느려지고, 메일 서버의 장애가 회원가입 실패로 이어질 수 있다. API는 작업만 등록하고 바로 응답한 뒤, 발송은 워커에 맡긴다.

외부 서비스는 일시적으로 실패할 수 있으므로 재시도 옵션을 함께 쓰면 좋다.

```typescript
await this.mailQueue.add('welcome', { userId }, {
  attempts: 3,
  backoff: { type: 'exponential', delay: 2000 },
});
```

첫 실행을 포함해 최대 3번 시도하고, 재시도 간격은 2초, 4초로 늘어난다.

### 2. 웹훅 처리

결제사 같은 외부 서비스는 웹훅을 보내고 빠른 응답을 기대한다. 응답이 늦으면 실패로 보고 다시 보내기도 한다. 요청을 받으면 서명만 검증해 큐에 넣고 바로 `200`을 반환한 다음, 실제 처리는 워커에서 한다.

```typescript
await this.webhookQueue.add('payment', { eventId }, { jobId: eventId });
```

이벤트 ID를 `jobId`로 지정하면 같은 ID의 작업이 큐에 남아 있는 동안에는 중복으로 등록되지 않는다.

### 3. 일정 시간 뒤에 실행하기

"30분 뒤에 알림 보내기" 같은 작업에는 `delay`를 쓴다.

```typescript
await this.notificationQueue.add('reminder', { userId }, {
  delay: 30 * 60 * 1000,
});
```

`setTimeout`은 서버가 재시작되면 사라지지만, BullMQ의 작업은 Redis에 남아 있어 재시작한 뒤에도 실행할 수 있다. `delay`는 정확한 실행 시각이 아니라 최소 대기 시간이므로, 워커가 바쁘면 조금 늦어질 수 있다.

### 4. 배치 작업

매일 새벽에 정산하거나 매시간 상태를 갱신하는 작업에도 쓴다. BullMQ만으로도 반복 작업을 등록할 수 있다.

```typescript
await this.reportQueue.upsertJobScheduler(
  'daily-report',
  { pattern: '0 0 3 * * *', tz: 'Asia/Seoul' },
  { name: 'create-report' },
);
```

우리는 `@nestjs/schedule`의 크론이 정해진 시각에 작업을 등록하고, 처리는 BullMQ 워커가 맡는 방식을 쓴다. 언제 실행할지와 무엇을 실행할지를 나눌 수 있다.

### 5. 많은 작업을 나눠서 처리하기

회원 1만 명에게 공지를 보낼 때 한 번에 처리하면 서버와 DB에 부하가 몰린다. 회원별로 작업을 나누고 동시에 처리할 개수를 정하면 부하를 조절할 수 있다.

```typescript
await this.noticeQueue.addBulk(
  userIds.map((userId) => ({ name: 'send', data: { userId } })),
);

@Processor('notice', { concurrency: 10 })
export class NoticeConsumer extends WorkerHost {
  // ...
}
```

`concurrency`는 워커 하나가 동시에 처리하는 작업 수다. 서버가 2대면 최대 20개가 함께 실행된다. 작업을 나눠 두면 한 명에게 보내다 실패해도 나머지에는 영향이 없다.

## 쓰지 않아도 되는 경우

- **결과를 바로 응답해야 할 때:** 로그인이나 단순 조회처럼 사용자가 결과를 기다리는 일은 그냥 API에서 처리한다.
- **금방 끝나고 실패해도 괜찮을 때:** 큐를 거치면 흐름을 따라가기 어려워진다. 이득이 없다면 직접 호출하는 편이 낫다.

## 사용할 때 주의할 점

**작업은 두 번 실행될 수 있다.** 재시도하거나 워커가 처리 중에 종료되면 같은 작업이 다시 실행될 수 있다. 결제나 포인트 지급처럼 중복되면 안 되는 일은 이미 처리했는지 확인해야 한다.

**완료된 작업은 정리해야 한다.** 기본 설정에서는 완료되거나 실패한 작업이 Redis에 계속 남는다. `removeOnComplete`와 `removeOnFail`로 보관할 개수나 기간을 정한다.

**Redis 메모리 정책을 확인한다.** BullMQ는 `maxmemory-policy`를 `noeviction`으로 설정하라고 안내한다. 다른 정책에서는 메모리가 부족할 때 작업 데이터가 지워질 수 있다. 캐시와 같은 Redis를 쓴다면 특히 확인해야 한다.

## 정리

BullMQ는 "지금 응답할 필요는 없지만 반드시 처리해야 하는 일"에 잘 맞는다. 메일 발송, 웹훅, 예약 작업, 배치가 대표적이다.

이미 Redis를 쓰고 있고 서비스가 Node.js 기반이라면 새로운 인프라 없이 시작할 수 있다. 우리도 그 점 때문에 BullMQ를 선택했다.

## 참고 자료

- [BullMQ 공식 문서](https://docs.bullmq.io/)
- [NestJS: Queues](https://docs.nestjs.com/techniques/queues)
- [BullMQ: Going to production](https://docs.bullmq.io/guide/going-to-production)
