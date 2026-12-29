---
title: "Why You Should Not Call a Payment API Inside a Database Transaction"
description: "A database can roll back, but an approved payment cannot. With diagrams and code, this post covers moving external payments outside the transaction and handling them with attempt records, idempotency keys, and compensating refunds."
pubDate: "2026-12-30T19:40:00+09:00"
category: "B.E/Nest JS"
---

The first version of code that saves an order and takes a payment usually looks like this:

```typescript
@Transactional()
async order(dto: OrderDto) {
  const order = await this.orderRepository.save(Order.from(dto));
  await this.paymentGateway.charge(dto.amount); // external payment
  await this.paymentRepository.save(Payment.of(order));
}
```

It looks as if everything will be undone when any step fails. But the transaction only undoes changes in our own database. This post covers why that is a problem and what structure works better.

## What goes wrong?

Here is what happens when the last save in that code fails:

<figure>
<div class="table-scroll"><img style="min-width: 640px" width="800" height="476" loading="lazy" decoding="async" src="/images/payment-outside-db-transaction/problem.en.svg" alt="A transaction opens, the order is saved, and the payment is approved. Saving the payment then fails, so the database rolls back, but the approval at the provider remains." /></div>
<figcaption>Paying inside a transaction. The database rolls back, but the approval stays.</figcaption>
</figure>

### The customer paid, but there is no order

If `paymentRepository.save()` fails after the payment is approved, the order is rolled back too. The card approval is not. The customer has paid, and our system has no record of it.

What makes it worse is that we have no way of knowing. Every record was rolled back, so we may not find out until the customer contacts us.

### The database is held up while you wait

A payment provider can take seconds to respond, sometimes tens of seconds. All that time, the transaction holds a connection and row locks.

With a pool of 10 connections and payments that take 5 seconds, one server can handle only about 2 payments per second. Beyond that, even APIs unrelated to payments end up waiting for a connection. The provider got slow, and now our whole service is slow.

### A timeout is not a failure

Not getting a response does not mean the payment did not go through. There are three possibilities:

- The request never reached the provider.
- The provider is still processing it.
- It was approved, and only the response was lost.

Our server cannot tell these apart. If you treat it as a failure and charge again, the customer may pay twice.

## A better structure

The key is to call the payment API outside any transaction and leave a record before and after it.

<figure>
<div class="table-scroll"><img style="min-width: 640px" width="800" height="604" loading="lazy" decoding="async" src="/images/payment-outside-db-transaction/solution.en.svg" alt="PENDING is saved and committed, then the payment is requested with an idempotency key while no transaction is open. Once approved, the attempt changes to APPROVED and the order and payment are saved. If saving fails, the attempt changes to REFUNDING, the payment is refunded, and the attempt changes to REFUNDED." /></div>
<figcaption>Paying outside a transaction. The blue bars show when a transaction is open.</figcaption>
</figure>

Compared with the first diagram, the one long transaction has become several short ones. No transaction is open while we wait for the provider.

In code, it looks like this:

```typescript
async order(dto: OrderDto) {
  // Check stock, price, and permissions first, without writing to the DB
  const amount = await this.validateAndCalculate(dto);

  // 1. Save PENDING and commit
  const attempt = await this.attemptService.start(dto.orderId, amount);

  // 2-4. Charge with no transaction open, then store the result
  const status = await this.charge(attempt);
  await this.attemptService.applyResult(attempt, status);

  if (status === 'DECLINED') throw new PaymentDeclinedException();
  if (status === 'UNKNOWN') throw new PaymentPendingException();

  try {
    // 5. Save the order and payment in one transaction
    await this.saveOrder(dto, attempt);
  } catch (error) {
    // 6-9. If saving fails, refund and rethrow the original error
    await this.refundService.compensate(attempt);
    throw error;
  }
}
```

This is simplified to show the flow. Note that `order()` has no `@Transactional()`. Its callers must not have a transaction open either. If there is one around it, we are back to holding the database while waiting for the payment.

Now let's look at each part that makes this structure safe.

## 1. Record the payment attempt first

Before requesting the payment, commit a record that says "a payment is starting." If the server goes down partway through, there is still something to check. If this record cannot be saved, do not request the payment.

```sql
CREATE TABLE payment_attempt (
  id              BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_id        VARCHAR(36)  NOT NULL,
  attempt_no      INT          NOT NULL,
  idempotency_key VARCHAR(100) NOT NULL UNIQUE,
  amount          INT          NOT NULL,
  status          VARCHAR(20)  NOT NULL,
  updated_at      DATETIME(6)  NOT NULL
);
```

The status changes like this:

<figure>
<div class="table-scroll"><img style="min-width: 640px" width="800" height="428" loading="lazy" decoding="async" src="/images/payment-outside-db-transaction/states.en.svg" alt="PENDING becomes APPROVED when approved, DECLINED when declined, and UNKNOWN when there is no reply. UNKNOWN is retried with the same key, or settled as APPROVED or DECLINED by checking with the provider. APPROVED becomes RECORDED when saving succeeds, or REFUNDING and then REFUNDED when it fails." /></div>
<figcaption>How the status of a payment attempt changes</figcaption>
</figure>

| Status | Meaning | Next step |
| --- | --- | --- |
| `PENDING` | Requested, waiting for a result | Check with the provider if it stays too long |
| `UNKNOWN` | No result, for example after a timeout | Retry with the same key or check with the provider |
| `APPROVED` | Approved, order not yet saved | Save it or refund it |
| `REFUNDING` | Refund in progress | Have a person check if it stays too long |
| `DECLINED` | Not charged | Done |
| `RECORDED` | Order and payment have been saved | Done |
| `REFUNDED` | Refunded because saving failed | Done |

### If you do not know, say UNKNOWN

The most important status here is `UNKNOWN`. Use `DECLINED` only when the provider clearly said no, and record everything else as unknown.

```typescript
private async charge(attempt: PaymentAttempt) {
  try {
    const result = await this.paymentGateway.charge({
      amount: attempt.amount,
      idempotencyKey: attempt.idempotencyKey,
      timeout: 30_000,
    });
    return result.approved ? 'APPROVED' : 'DECLINED';
  } catch (error) {
    // Some SDKs also throw on a card decline, so tell them apart
    if (isCardDeclined(error)) return 'DECLINED';
    return 'UNKNOWN';
  }
}
```

It is best to set the timeout yourself. Some HTTP clients have a very long default, or none at all.

The message shown to the customer should differ too. If you say "Payment failed" for an `UNKNOWN`, the customer may pay again with another card. "We are checking your payment" is accurate.

## 2. Retry with the same idempotency key

An idempotency key tells the provider "this is the same request as before." With a provider that supports them, sending the same key again returns the first result instead of creating a new charge.

So what matters is when to keep the key and when to change it.

| Last attempt | When a new request comes in |
| --- | --- |
| None | Start with the key for attempt 1 |
| `UNKNOWN` | Retry with the **same key** |
| `DECLINED`, `REFUNDED` | Start the next attempt with a new key |
| `PENDING`, `APPROVED`, `REFUNDING` | Reject, already in progress |
| `RECORDED` | Reject, already paid |

```typescript
async start(orderId: string, amount: number) {
  const last = await this.attemptRepository.findLast(orderId);

  if (last?.status === 'UNKNOWN') {
    // A different amount is a different payment. Block it until we know the result
    if (last.amount !== amount) throw new PaymentInProgressException();

    // UNKNOWN → PENDING. Returns false if another request got there first
    const resumed = await this.transition(last.id, 'UNKNOWN', 'PENDING');
    if (!resumed) throw new PaymentInProgressException();
    return last;
  }

  if (last && !['DECLINED', 'REFUNDED'].includes(last.status)) {
    throw new PaymentInProgressException();
  }

  const attemptNo = (last?.attemptNo ?? 0) + 1;
  return this.attemptRepository.insert({
    orderId,
    attemptNo,
    amount,
    status: 'PENDING',
    idempotencyKey: `order:${orderId}:${attemptNo}`,
  });
}
```

Do not build the key from `Date.now()` or a UUID generated on every call. The key would change on each retry, and the provider would see a completely different payment.

### What if the customer clicks Pay twice?

When two requests arrive at the same time, both see "no previous attempt" and try to save the same key. The unique constraint on `idempotency_key` lets only one succeed. For the other, catch the unique violation and respond with "A payment is already in progress."

This only works if both requests have the same `orderId`. If the server creates a new order number for each request, the keys differ and duplicates get through. So issue the order number before the customer clicks Pay, for example when the checkout page is created.

### Check your provider's rules

Idempotency keys work differently from provider to provider. Stripe returns an error if you send the same key with a different amount, and in API v1 keys may be removed once they are at least 24 hours old. Reusing a removed key creates a new charge, so for an old `UNKNOWN`, look up the transaction instead of retrying.

If your provider does not support idempotency keys, send an order number you generated and look up the transaction by that number before retrying. A transaction that has just finished may take a while to show up. Do not trust "not found" right after a timeout; it is safer to check again a few minutes later.

## 3. Validate again when saving

Even if you checked stock and price before the payment, they can change in the few seconds you spend waiting. So check once more inside the transaction that saves the order.

```typescript
@Transactional()
async saveOrder(dto: OrderDto, attempt: PaymentAttempt) {
  const amount = await this.validateAndCalculate(dto);
  if (amount !== attempt.amount) throw new AmountChangedException();

  const order = await this.orderRepository.save(Order.from(dto));
  await this.paymentRepository.save(Payment.of(order, attempt));

  // Close the attempt in the same transaction
  const recorded = await this.transition(attempt.id, 'APPROVED', 'RECORDED');
  if (!recorded) throw new AttemptAlreadyHandledException();
}
```

There is a reason the change to `RECORDED` is in the same transaction. If the order was saved, the attempt is always `RECORDED`; if it was rolled back, the attempt is always still `APPROVED`. The status alone tells you whether a refund is needed.

Send order notifications and emails after this transaction commits. You do not want to announce an order that was rolled back.

## 4. If saving fails, refund

Undoing completed work with an opposite action is called compensation. Here, the refund is the compensation.

Be careful that refunds do not run twice either. The request that failed to save and the verification job described below may try to refund the same payment at the same time. A conditional `UPDATE` on the status lets only one side take it on:

```sql
UPDATE payment_attempt
SET status = 'REFUNDING', updated_at = NOW(6)
WHERE id = ? AND status = 'APPROVED';
```

Only the side that changed one row goes ahead with the refund. The `transition()` method used earlier changes the status this way too, and returns whether a row was changed.

```typescript
async compensate(attempt: PaymentAttempt) {
  const claimed = await this.transition(attempt.id, 'APPROVED', 'REFUNDING');
  if (!claimed) return; // already saved, or someone else is refunding it

  try {
    await this.paymentGateway.refund(attempt.idempotencyKey);
    await this.transition(attempt.id, 'REFUNDING', 'REFUNDED');
  } catch (error) {
    // Rethrowing here would hide the original error
    await this.alertService.manualCheck(attempt, error);
  }
}
```

If the refund fails, alert a person instead of repeating it automatically. Refund requests can time out as well, so the money may already have been returned even though the call looks like a failure.

## 5. Clean up what is left with a scheduled job

If the server goes down before the refund, the code above never runs. So you need a job that regularly finds old records and resolves them.

```typescript
@Cron('*/10 * * * *')
async verifyAttempts() {
  // Unfinished attempts that last changed more than 10 minutes ago
  const attempts = await this.attemptRepository.findStale(10);

  for (const attempt of attempts) {
    if (attempt.status === 'REFUNDING') {
      await this.alertService.manualCheck(attempt);
      continue;
    }

    if (attempt.status !== 'APPROVED') { // PENDING, UNKNOWN
      const found = await this.paymentGateway.find(attempt.idempotencyKey);
      if (found === 'UNKNOWN') continue; // check again on the next run

      const changed = await this.transition(attempt.id, attempt.status, found);
      if (!changed || found === 'DECLINED') continue;
    }

    await this.refundService.compensate(attempt);
  }
}
```

The 10-minute wait keeps the job away from payments that are still being processed. It must be comfortably longer than the payment timeout. Also, base it on when the record **last changed**, not when it was created. An attempt created an hour ago may have been retried just now.

There is also a reason to refund an approved payment found late, rather than go on to create the order. The customer has already seen a screen saying the order was not completed, and stock or prices may have changed since. A refund is simpler and more predictable.

If you also compare the provider's transaction list with your own payment records once a day, you can find differences the job missed.

## Is it safe to fail anywhere?

A good way to check the structure is to imagine the server going down, or an error occurring, at each step.

| Where it goes wrong | Status left behind | What happens |
| --- | --- | --- |
| Saving `PENDING` fails | None | The payment is never requested |
| Server goes down during the payment request | `PENDING` | The job checks with the provider |
| Payment times out but was approved | `UNKNOWN` | A retry with the same key saves the order; otherwise the job refunds it |
| Payment times out and was not charged | `UNKNOWN` | The job settles it as `DECLINED` |
| Saving the order fails after approval | `APPROVED` | Refunded right away |
| Server goes down after approval, before saving | `APPROVED` | The job refunds it |
| Refund fails, or server goes down during it | `REFUNDING` | A person checks |

In none of these rows do we end up with "the customer paid and there is no record." You can turn this table directly into test cases. With a fake payment provider, timeouts and failed saves are easy to reproduce.

## The downsides

This is not free.

- The extra table, statuses, and job make the code more complex.
- There is a short moment when the payment exists but the order does not.
- If stock runs out after the payment, the customer may see both a charge and a refund.

If the third happens often, you can reserve stock briefly before the payment. If your provider supports it, you can also authorize the card first and capture the money after the order is saved.

It is still far better than taking someone's money and having no record of it. At the very least, you can find the payments that went wrong and fix them.

## Summary

- A database transaction cannot undo an external payment.
- Call the payment API outside the transaction, and record the attempt before you call it.
- A timeout means "unknown," not "failed." Retry with the same idempotency key.
- If saving fails, refund. If even that did not happen, a scheduled job cleans it up.
- Change the status with a conditional `UPDATE` so that only one side acts on it.

If building all of this at once is too much, start by moving the payment outside the transaction and saving `PENDING` first. With just that record, you can find the problems.

The same principles apply to other external calls that are hard to undo, such as sending text messages or making a reservation.

## References

- [Stripe: Idempotent requests](https://docs.stripe.com/api/idempotent_requests)
- [Microsoft: Compensating Transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction)
