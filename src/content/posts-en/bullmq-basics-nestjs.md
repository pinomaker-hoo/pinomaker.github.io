---
title: "When Should You Use BullMQ? Common Use Cases in NestJS"
description: "We chose BullMQ because we wanted a message queue on the Redis we already had. This post covers the basics, how to use it in NestJS, and common use cases such as email, webhooks, delayed jobs, and batches."
pubDate: "2026-12-30T18:00:00+09:00"
category: "B.E/Nest JS"
---

When our service needed a message queue, we chose BullMQ. The reason was simple: we wanted a queue that ran on the Redis we already had, without adding a separate resource for it.

This post covers what BullMQ is, how to use it in NestJS, and what kinds of work it suits.

## What is BullMQ?

BullMQ is a job queue library for Node.js that uses Redis for storage. You put work that does not have to finish right away into a queue, and it gets picked up and processed in the background.

```text
Queue.add()  ──▶  Redis  ──▶  Worker
  add a job       store it      process it
```

There are three basic concepts:

| Concept | Role |
| --- | --- |
| Queue | Where jobs are added |
| Job | A single piece of work, with a name and data |
| Worker | Takes jobs from the queue and runs them |

## Why we chose BullMQ

RabbitMQ, Kafka, and AWS SQS are also options for a message queue. But a new resource adds more than cost. It is one more thing to deploy, monitor, and fix when it breaks.

What we needed was modest: run work such as sending email and batch processing in the background, and retry it on failure. We already used Redis as a cache, so adding a library was enough to get started. It also helped that NestJS has an official package, `@nestjs/bullmq`.

If services written in several languages need to exchange messages, or you need to keep a large volume of events and read them again later, a dedicated system such as RabbitMQ or Kafka is worth considering instead.

## Using it in NestJS

Install the packages:

```bash
npm install @nestjs/bullmq bullmq
```

Register the Redis connection and the queue:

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

To add a job, inject the queue and call `add()`:

```typescript
@Injectable()
export class MailService {
  constructor(@InjectQueue('mail') private readonly mailQueue: Queue) {}

  async sendWelcomeMail(userId: number) {
    await this.mailQueue.add('welcome', { userId });
  }
}
```

To process jobs, extend `WorkerHost` and implement `process()`:

```typescript
@Processor('mail')
export class MailConsumer extends WorkerHost {
  async process(job: Job<{ userId: number }>) {
    // Look up the user by job.data.userId and send the email
  }
}
```

Job data is stored as JSON. If you put a whole entity in, its methods are gone when you take it out, so it is better to pass only the values you need, such as an ID.

## Common use cases

### 1. Sending email, text messages, and push notifications

This is the most common use. If a sign-up API waits for an email to be sent, the response slows down, and a mail server outage can make the sign-up fail. Instead, the API adds a job and responds right away, leaving delivery to a worker.

External services can fail temporarily, so retry options are useful here:

```typescript
await this.mailQueue.add('welcome', { userId }, {
  attempts: 3,
  backoff: { type: 'exponential', delay: 2000 },
});
```

This runs the job up to three times including the first attempt, waiting two seconds and then four seconds between attempts.

### 2. Handling webhooks

Payment providers and other external services expect a quick response to their webhooks. If you respond too slowly, they may treat it as a failure and send it again. When a request arrives, verify its signature, add it to a queue, and return `200` right away. A worker does the actual processing.

```typescript
await this.webhookQueue.add('payment', { eventId }, { jobId: eventId });
```

With the event ID as the `jobId`, a duplicate is not added as long as a job with the same ID is still in the queue.

### 3. Running something later

For work such as "send a reminder in 30 minutes," use `delay`:

```typescript
await this.notificationQueue.add('reminder', { userId }, {
  delay: 30 * 60 * 1000,
});
```

A `setTimeout` is lost when the server restarts, but a BullMQ job stays in Redis and can still run afterward. The `delay` is a minimum wait rather than an exact time, so a job may run a little late if workers are busy.

### 4. Batch jobs

Queues also suit work such as nightly settlements or hourly status updates. BullMQ can schedule recurring jobs by itself:

```typescript
await this.reportQueue.upsertJobScheduler(
  'daily-report',
  { pattern: '0 0 3 * * *', tz: 'Asia/Seoul' },
  { name: 'create-report' },
);
```

In our case, cron from `@nestjs/schedule` adds jobs at the scheduled time and BullMQ workers process them. This keeps when to run separate from what to run.

### 5. Splitting up large amounts of work

Sending a notice to 10,000 members all at once puts a heavy load on the server and database. You can control that load by creating one job per member and setting how many run at the same time.

```typescript
await this.noticeQueue.addBulk(
  userIds.map((userId) => ({ name: 'send', data: { userId } })),
);

@Processor('notice', { concurrency: 10 })
export class NoticeConsumer extends WorkerHost {
  // ...
}
```

`concurrency` is the number of jobs one worker processes at once. With two servers, up to 20 run together. Splitting the work also means that a failure for one member does not affect the rest.

## When you do not need it

- **The result is needed right away:** If the user is waiting for the result, as with a login or a simple lookup, just handle it in the API.
- **It is quick and failure does not matter:** A queue makes the flow harder to follow. If it brings no benefit, call the code directly.

## Things to watch out for

**A job can run twice.** The same job may run again after a retry or if a worker shuts down while processing it. For work that must not be duplicated, such as payments or awarding points, check whether it has already been done.

**Clean up finished jobs.** By default, completed and failed jobs stay in Redis indefinitely. Use `removeOnComplete` and `removeOnFail` to limit how many are kept or for how long.

**Check your Redis memory policy.** BullMQ's documentation says to set `maxmemory-policy` to `noeviction`. With other policies, job data may be evicted when memory runs low. This is especially important if you share Redis with a cache.

## Summary

BullMQ is a good fit for work that does not need an immediate response but does need to get done. Email, webhooks, delayed jobs, and batches are typical examples.

If you already use Redis and your service runs on Node.js, you can start without any new infrastructure. That is why we chose it.

## References

- [BullMQ documentation](https://docs.bullmq.io/)
- [NestJS: Queues](https://docs.nestjs.com/techniques/queues)
- [BullMQ: Going to production](https://docs.bullmq.io/guide/going-to-production)
