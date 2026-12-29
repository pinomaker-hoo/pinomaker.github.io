---
title: "결제 API를 DB 트랜잭션 안에서 호출하면 안 되는 이유"
description: "DB는 롤백할 수 있지만 이미 승인된 결제는 롤백되지 않는다. 외부 결제를 트랜잭션 밖으로 빼고 시도 기록, 멱등키, 보상 환불로 다루는 방법을 그림과 코드로 정리한다."
pubDate: "2026-12-30T19:40:00+09:00"
category: "B.E/Nest JS"
---

주문을 저장하고 결제하는 코드를 처음 만들면 보통 이런 모양이 된다.

```typescript
@Transactional()
async order(dto: OrderDto) {
  const order = await this.orderRepository.save(Order.from(dto));
  await this.paymentGateway.charge(dto.amount); // 외부 결제
  await this.paymentRepository.save(Payment.of(order));
}
```

하나라도 실패하면 모두 되돌릴 수 있을 것 같다. 하지만 트랜잭션이 되돌리는 것은 우리 DB뿐이다. 이 글에서는 왜 문제가 되는지, 어떤 구조로 바꾸면 좋은지 정리한다.

## 무엇이 문제일까?

위 코드에서 마지막 저장이 실패하면 이런 일이 생긴다.

<figure>
<div class="table-scroll"><img style="min-width: 640px" width="800" height="476" loading="lazy" decoding="async" src="/images/payment-outside-db-transaction/problem.ko.svg" alt="트랜잭션을 열고 주문을 저장한 뒤 결제가 승인된다. 이어서 결제 내역 저장이 실패해 DB는 롤백되지만 결제사의 승인은 그대로 남는다." /></div>
<figcaption>트랜잭션 안에서 결제할 때. DB는 롤백되지만 승인은 남는다.</figcaption>
</figure>

### 돈은 빠졌는데 주문이 없다

결제가 승인된 뒤 `paymentRepository.save()`가 실패하면 주문까지 롤백된다. 하지만 카드 승인은 그대로다. 고객은 돈을 냈는데 우리 시스템에는 아무 기록도 없다.

더 곤란한 점은 우리가 이 사실을 알 방법이 없다는 것이다. 기록이 모두 롤백됐으니 고객이 문의하기 전까지는 모를 수 있다.

### 결제를 기다리는 동안 DB도 묶인다

결제사의 응답은 몇 초, 길게는 수십 초가 걸릴 수 있다. 그동안 트랜잭션은 커넥션과 행 잠금을 쥐고 있다.

커넥션 풀이 10개이고 결제에 5초가 걸린다면, 서버 한 대가 처리할 수 있는 결제는 초당 2건 정도다. 그보다 많이 들어오면 결제와 상관없는 API까지 커넥션을 기다리게 된다. 결제사가 느려졌을 뿐인데 우리 서비스 전체가 느려지는 것이다.

### 타임아웃은 실패가 아니다

응답을 못 받았다고 해서 결제가 안 된 것은 아니다. 가능한 경우는 세 가지다.

- 요청이 결제사에 도착하지 않았다.
- 결제사가 아직 처리하고 있다.
- 승인됐는데 응답만 받지 못했다.

우리 서버에서는 이 셋을 구분할 수 없다. 실패로 여기고 다시 결제하면 두 번 청구될 수 있다.

## 바꾼 구조

핵심은 결제를 트랜잭션 밖에서 호출하고, 그 앞뒤로 기록을 남기는 것이다.

<figure>
<div class="table-scroll"><img style="min-width: 640px" width="800" height="604" loading="lazy" decoding="async" src="/images/payment-outside-db-transaction/solution.ko.svg" alt="PENDING을 저장하고 커밋한 뒤, 열린 트랜잭션 없이 멱등키와 함께 결제를 요청한다. 승인되면 APPROVED로 바꾸고 주문과 결제 내역을 저장한다. 저장이 실패하면 REFUNDING으로 바꾸고 환불한 뒤 REFUNDED로 바꾼다." /></div>
<figcaption>트랜잭션 밖에서 결제할 때. 파란 막대가 트랜잭션이 열려 있는 구간이다.</figcaption>
</figure>

앞의 그림과 비교하면 길었던 트랜잭션이 짧은 여러 개로 나뉘었다. 결제사의 응답을 기다리는 동안에는 열린 트랜잭션이 없다.

코드로 옮기면 다음과 같다.

```typescript
async order(dto: OrderDto) {
  // DB에 쓰지 않고 재고, 가격, 권한을 먼저 확인한다
  const amount = await this.validateAndCalculate(dto);

  // 1. PENDING 저장 후 커밋
  const attempt = await this.attemptService.start(dto.orderId, amount);

  // 2~4. 트랜잭션 없이 결제하고 결과를 반영
  const status = await this.charge(attempt);
  await this.attemptService.applyResult(attempt, status);

  if (status === 'DECLINED') throw new PaymentDeclinedException();
  if (status === 'UNKNOWN') throw new PaymentPendingException();

  try {
    // 5. 주문과 결제 내역을 한 트랜잭션으로 저장
    await this.saveOrder(dto, attempt);
  } catch (error) {
    // 6~9. 저장에 실패하면 환불하고 원래 에러를 던진다
    await this.refundService.compensate(attempt);
    throw error;
  }
}
```

흐름을 보여 주기 위해 단순화한 코드다. `order()`에는 `@Transactional()`이 없다. 이 메서드를 부르는 쪽에서도 트랜잭션을 열고 있으면 안 된다. 바깥에 트랜잭션이 있으면 결제를 기다리는 동안 다시 DB를 붙잡게 된다.

이제 이 구조를 안전하게 만드는 부분을 하나씩 살펴보자.

## 1. 결제 시도를 먼저 기록한다

결제를 요청하기 전에 "지금부터 결제한다"는 기록을 먼저 커밋한다. 요청 도중 서버가 꺼져도 확인할 대상이 남는다. 이 기록을 저장하지 못했다면 결제도 요청하지 않는다.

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

상태는 이렇게 바뀐다.

<figure>
<div class="table-scroll"><img style="min-width: 640px" width="800" height="428" loading="lazy" decoding="async" src="/images/payment-outside-db-transaction/states.ko.svg" alt="PENDING은 승인되면 APPROVED, 거절되면 DECLINED, 응답이 없으면 UNKNOWN이 된다. UNKNOWN은 같은 키로 재시도하거나 결제사에 확인해 APPROVED 또는 DECLINED로 확정한다. APPROVED는 저장에 성공하면 RECORDED, 실패하면 REFUNDING을 거쳐 REFUNDED가 된다." /></div>
<figcaption>결제 시도의 상태 변화</figcaption>
</figure>

| 상태 | 의미 | 다음에 할 일 |
| --- | --- | --- |
| `PENDING` | 요청했고 결과를 기다리는 중 | 오래 남아 있으면 결제사에 확인 |
| `UNKNOWN` | 타임아웃 등으로 결과를 모름 | 같은 키로 재시도하거나 결제사에 확인 |
| `APPROVED` | 승인됐지만 주문 저장 전 | 저장하거나 환불 |
| `REFUNDING` | 환불을 진행하는 중 | 오래 남아 있으면 사람이 확인 |
| `DECLINED` | 결제되지 않음 | 끝 |
| `RECORDED` | 주문과 결제 내역까지 저장됨 | 끝 |
| `REFUNDED` | 저장에 실패해 환불함 | 끝 |

### 모르는 것은 UNKNOWN으로 남긴다

여기서 가장 중요한 상태는 `UNKNOWN`이다. 거절이라고 확실히 답을 받은 경우만 `DECLINED`로 처리하고, 나머지는 모른다고 기록한다.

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
    // 카드 거절도 예외로 던지는 SDK라면 구분해야 한다
    if (isCardDeclined(error)) return 'DECLINED';
    return 'UNKNOWN';
  }
}
```

타임아웃은 직접 정해 두는 것이 좋다. 기본값이 너무 길거나 아예 없는 HTTP 클라이언트도 있기 때문이다.

고객에게 보여 주는 문구도 달라야 한다. `UNKNOWN`일 때 "결제에 실패했습니다"라고 하면 고객은 다른 카드로 다시 결제할 수 있다. "결제 결과를 확인하고 있습니다"가 정확하다.

## 2. 재시도에는 같은 멱등키를 쓴다

멱등키는 "이 요청은 아까 그 요청과 같다"고 알려 주는 값이다. 멱등키를 지원하는 결제사는 같은 키로 다시 요청하면 새로 청구하지 않고 처음 결과를 돌려준다.

그래서 키를 언제 유지하고 언제 바꾸는지가 중요하다.

| 직전 시도 | 새 요청이 오면 |
| --- | --- |
| 없음 | 1회차 키로 시작 |
| `UNKNOWN` | **같은 키**로 재시도 |
| `DECLINED`, `REFUNDED` | 다음 회차의 새 키로 시작 |
| `PENDING`, `APPROVED`, `REFUNDING` | 진행 중이므로 거부 |
| `RECORDED` | 이미 결제됐으므로 거부 |

```typescript
async start(orderId: string, amount: number) {
  const last = await this.attemptRepository.findLast(orderId);

  if (last?.status === 'UNKNOWN') {
    // 금액이 다르면 같은 결제가 아니다. 결과가 확인될 때까지 막는다
    if (last.amount !== amount) throw new PaymentInProgressException();

    // UNKNOWN → PENDING. 다른 요청이 먼저 바꿨다면 false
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

키를 `Date.now()`나 매번 새로 만든 UUID로 정하면 안 된다. 재시도할 때마다 키가 달라져 결제사는 전혀 다른 결제로 받아들인다.

### 결제 버튼을 두 번 누르면?

두 요청이 동시에 들어오면 둘 다 "직전 시도 없음"을 보고 같은 키로 저장하려고 한다. 이때 `idempotency_key`의 유니크 제약 때문에 하나만 성공한다. 실패한 요청은 유니크 충돌을 잡아 "이미 결제가 진행 중입니다"라고 응답하면 된다.

단, 두 요청의 `orderId`가 같아야 한다. 요청을 받을 때마다 서버가 새 주문 번호를 만든다면 키도 달라져 중복을 막지 못한다. 그래서 주문 번호는 결제 버튼을 누르기 전, 예를 들어 주문서를 만들 때 미리 발급해 둔다.

### 결제사의 규칙도 확인하자

멱등키가 동작하는 방식은 결제사마다 다르다. Stripe는 같은 키로 다른 금액을 보내면 에러를 반환하고, API v1에서는 키가 24시간이 지나면 지워질 수 있다. 지워진 키로 다시 요청하면 새 결제가 되므로, 오래된 `UNKNOWN`은 재시도하지 말고 거래를 조회해야 한다.

멱등키를 지원하지 않는 결제사라면 우리가 만든 주문 번호를 함께 보내고, 재시도하기 전에 그 번호로 거래를 조회한다. 이때 방금 끝난 거래는 조회 결과에 늦게 나타날 수 있다. 타임아웃 직후의 "거래 없음"은 바로 믿지 말고 몇 분 뒤에 다시 확인하는 편이 안전하다.

## 3. 저장할 때 다시 검증한다

결제하기 전에 재고와 가격을 확인했더라도, 결제를 기다리는 몇 초 사이에 바뀔 수 있다. 그래서 저장하는 트랜잭션 안에서 한 번 더 확인한다.

```typescript
@Transactional()
async saveOrder(dto: OrderDto, attempt: PaymentAttempt) {
  const amount = await this.validateAndCalculate(dto);
  if (amount !== attempt.amount) throw new AmountChangedException();

  const order = await this.orderRepository.save(Order.from(dto));
  await this.paymentRepository.save(Payment.of(order, attempt));

  // 시도 기록도 같은 트랜잭션에서 닫는다
  const recorded = await this.transition(attempt.id, 'APPROVED', 'RECORDED');
  if (!recorded) throw new AttemptAlreadyHandledException();
}
```

마지막에 `RECORDED`로 바꾸는 부분을 같은 트랜잭션에 넣은 이유가 있다. 주문이 저장됐다면 시도는 반드시 `RECORDED`이고, 롤백됐다면 반드시 `APPROVED`로 남는다. 상태만 봐도 환불해야 하는지 알 수 있다.

주문 완료 알림이나 메일은 이 트랜잭션이 커밋된 뒤에 보낸다. 롤백된 주문의 알림이 나가면 안 되기 때문이다.

## 4. 저장에 실패하면 환불한다

이미 끝난 작업을 반대 작업으로 되돌리는 것을 보상이라고 한다. 여기서는 환불이 보상이다.

주의할 점은 환불도 두 번 실행되면 안 된다는 것이다. 저장에 실패한 요청과 뒤에서 설명할 확인 배치가 같은 결제를 동시에 환불하려고 할 수 있다. 상태를 조건으로 건 `UPDATE`로 한쪽만 환불을 맡게 한다.

```sql
UPDATE payment_attempt
SET status = 'REFUNDING', updated_at = NOW(6)
WHERE id = ? AND status = 'APPROVED';
```

변경된 행이 1개인 쪽만 환불을 진행한다. 앞에서 쓴 `transition()`도 이 방식으로 상태를 바꾸고, 변경된 행이 있는지를 돌려주는 메서드다.

```typescript
async compensate(attempt: PaymentAttempt) {
  const claimed = await this.transition(attempt.id, 'APPROVED', 'REFUNDING');
  if (!claimed) return; // 이미 저장됐거나 다른 쪽이 환불 중

  try {
    await this.paymentGateway.refund(attempt.idempotencyKey);
    await this.transition(attempt.id, 'REFUNDING', 'REFUNDED');
  } catch (error) {
    // 여기서 에러를 다시 던지면 원래 에러가 가려진다
    await this.alertService.manualCheck(attempt, error);
  }
}
```

환불에 실패하면 자동으로 반복하지 않고 사람에게 알린다. 환불 요청도 타임아웃이 날 수 있어서, 실패한 것처럼 보여도 이미 환불됐을 수 있기 때문이다.

## 5. 배치로 남은 기록을 정리한다

환불하기 전에 서버가 꺼지면 위 코드는 실행되지 않는다. 그래서 주기적으로 오래된 기록을 찾아 정리하는 배치가 필요하다.

```typescript
@Cron('*/10 * * * *')
async verifyAttempts() {
  // 마지막으로 바뀐 지 10분이 지났고 아직 끝나지 않은 시도
  const attempts = await this.attemptRepository.findStale(10);

  for (const attempt of attempts) {
    if (attempt.status === 'REFUNDING') {
      await this.alertService.manualCheck(attempt);
      continue;
    }

    if (attempt.status !== 'APPROVED') { // PENDING, UNKNOWN
      const found = await this.paymentGateway.find(attempt.idempotencyKey);
      if (found === 'UNKNOWN') continue; // 다음 배치에서 다시 확인

      const changed = await this.transition(attempt.id, attempt.status, found);
      if (!changed || found === 'DECLINED') continue;
    }

    await this.refundService.compensate(attempt);
  }
}
```

10분을 기다리는 이유는 지금 처리 중인 결제를 건드리지 않기 위해서다. 이 시간은 결제 타임아웃보다 충분히 길어야 한다. 또 생성 시각이 아니라 **마지막으로 바뀐 시각**을 기준으로 해야 한다. 한 시간 전에 만든 시도를 방금 재시도했을 수도 있기 때문이다.

승인된 결제를 뒤늦게 발견했을 때 주문을 이어서 만들지 않고 환불하는 것도 이유가 있다. 고객은 이미 주문이 완료되지 않은 화면을 봤고, 그사이 재고나 가격이 바뀌었을 수 있다. 환불하는 편이 단순하고 예측하기 쉽다.

여기에 하루 한 번 결제사의 거래 목록과 우리 결제 내역을 비교하면, 배치가 놓친 차이까지 찾을 수 있다.

## 어디서 실패해도 괜찮을까?

단계마다 서버가 꺼지거나 에러가 났다고 생각해 보면 구조를 점검하기 쉽다.

| 문제가 생긴 시점 | 남는 상태 | 처리 |
| --- | --- | --- |
| `PENDING` 저장 실패 | 없음 | 결제를 요청하지 않음 |
| 결제 요청 중 서버 종료 | `PENDING` | 배치가 결제사에 확인 |
| 결제 타임아웃, 실제로는 승인 | `UNKNOWN` | 같은 키로 재시도하면 주문 저장, 아니면 배치가 환불 |
| 결제 타임아웃, 실제로도 미결제 | `UNKNOWN` | 배치가 `DECLINED`로 확정 |
| 승인 후 주문 저장 실패 | `APPROVED` | 바로 환불 |
| 승인 후 저장 전에 서버 종료 | `APPROVED` | 배치가 환불 |
| 환불 실패 또는 환불 중 서버 종료 | `REFUNDING` | 사람이 확인 |

어느 줄에서도 "돈은 빠졌는데 기록이 없다"는 상황은 생기지 않는다. 이 표를 그대로 테스트 케이스로 옮겨도 좋다. 결제사를 가짜 객체로 바꾸면 타임아웃이나 저장 실패도 쉽게 만들 수 있다.

## 이 구조의 단점

공짜는 아니다.

- 테이블, 상태, 배치가 늘어나 코드가 복잡해진다.
- 결제는 됐는데 주문은 아직 없는 짧은 순간이 생긴다.
- 결제한 뒤 재고가 떨어지면 고객에게 결제와 환불 내역이 함께 보일 수 있다.

세 번째가 자주 생긴다면 결제 전에 재고를 잠시 예약해 두는 방법도 있다. 결제사가 지원한다면 승인만 먼저 받고, 주문을 저장한 뒤 실제로 청구(매입)하는 방법도 쓸 수 있다.

그래도 돈이 빠져나갔는데 아무 기록이 없는 것보다는 훨씬 낫다. 적어도 어떤 결제에 문제가 있는지 찾아서 바로잡을 수 있다.

## 정리

- DB 트랜잭션은 외부 결제를 되돌리지 못한다.
- 결제 API는 트랜잭션 밖에서 호출하고, 호출하기 전에 시도를 기록한다.
- 타임아웃은 실패가 아니라 "모름"이다. 재시도할 때는 같은 멱등키를 쓴다.
- 저장에 실패하면 환불하고, 그마저 못 했다면 배치가 정리한다.
- 상태는 조건을 건 `UPDATE`로 바꿔 한쪽만 처리하게 한다.

한 번에 다 만들기 어렵다면 결제를 트랜잭션 밖으로 빼고 `PENDING`을 먼저 저장하는 것부터 시작하면 된다. 기록만 남아 있어도 문제를 찾을 수 있다.

결제뿐 아니라 문자 발송이나 외부 예약처럼 되돌리기 어려운 API를 호출할 때도 같은 원칙을 적용할 수 있다.

## 참고 자료

- [Stripe: Idempotent requests](https://docs.stripe.com/api/idempotent_requests)
- [Microsoft: Compensating Transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction)
