---
title: "Redis INCR을 썼는데 왜 번호가 중복될까?"
description: "INCR은 원자적이지만 Redis와 DB가 같은 값을 보고 있다는 보장은 없다. 인보이스 번호가 중복 발급된 원인과 Lua 스크립트로 해결한 방법을 정리한다."
pubDate: "2026-12-30T19:30:00+09:00"
category: "Database/Database"
---

주문 번호나 인보이스 번호처럼 1씩 늘어나는 번호가 필요할 때 Redis의 `INCR`을 많이 쓴다. 여러 서버가 동시에 호출해도 서로 다른 값을 받기 때문이다.

우리도 고객사별 인보이스 번호를 `INCR`로 발급했다. 그런데 같은 번호를 가진 인보이스가 생겼다. `INCR`은 잘못이 없었다. 문제는 Redis와 DB가 서로 다른 값을 알고 있었다는 것이다.

## 처음 구조

발급 방식은 이랬다.

1. Redis에 카운터가 있으면 `INCR`로 다음 번호를 받는다.
2. 카운터가 없으면 DB에서 가장 큰 번호를 읽어 초기화한다.
3. Redis에 오류가 나면 DB의 가장 큰 번호 + 1을 쓴다.

```typescript
if (await redis.exists(key)) {
  return redis.incr(key);
}

const max = await repository.findMaxCode(customerId, year);
// max로 카운터를 초기화하고 다음 번호를 발급
```

## 중복은 어떻게 생겼나

DB를 보는 것은 카운터가 없을 때 한 번뿐이다. 그 뒤로는 Redis만 믿는다. 누군가 Redis를 거치지 않고 번호를 저장하면 카운터는 그 사실을 모른다.

| 순서 | 일어난 일 | Redis | DB 최댓값 |
| --- | --- | --- | --- |
| 1 | 정상 발급 | 4 | 4 |
| 2 | 다른 경로로 5번을 DB에 저장 | 4 | 5 |
| 3 | `INCR`로 다음 번호 발급 | **5** | 5 |

3번에서 이미 있는 5번이 다시 발급된다.

우리에게는 "다른 경로"가 실제로 있었다. 개발 환경은 Redis 없이 DB 최댓값으로 번호를 만들었고, Redis 오류 때 쓰는 예비 방식도 DB에서 번호를 만들었다. 같은 DB를 쓰면서 번호를 만드는 방법이 여러 개였던 셈이다.

## 해결: DB 최댓값을 하한으로 쓰기

발급할 때마다 DB의 최댓값 + 1을 함께 넘긴다. 카운터가 이 값보다 작으면 끌어올린다.

```lua
local floor = tonumber(ARGV[1])
local code = redis.call('INCR', KEYS[1])

if code < floor then
  redis.call('SET', KEYS[1], floor)
  code = floor
end

return code
```

```typescript
const floor = (await repository.findMaxCode(customerId, year)) + 1;
const code = await redis.eval(script, 1, key, floor);
```

Redis는 스크립트를 실행하는 동안 다른 명령을 끼워 넣지 않는다. 그래서 증가, 비교, 저장이 하나의 작업처럼 처리된다.

여러 요청이 같은 최댓값을 읽어도 괜찮다. 처음 요청만 하한으로 올라가고, 나머지는 `INCR` 덕분에 그다음 번호를 받는다. 카운터가 4, DB 최댓값이 5인 상태에서 50건을 동시에 요청해 보니 6부터 55까지 겹치지 않고 발급됐다.

개발 환경도 같은 방식으로 발급하도록 바꿔서 번호를 만드는 경로를 하나로 줄였다. Redis 오류 때 쓰는 예비 방식은 남겨 두었지만, 그렇게 저장된 번호도 다음 발급의 하한에 반영된다.

## 그래도 DB 제약은 필요하다

이 방법으로도 모든 중복을 막을 수는 없다. DB 최댓값을 읽은 직후 다른 경로가 번호를 저장하면 짧은 틈이 남는다.

절대 중복되면 안 되는 번호라면 DB에 유니크 제약을 거는 것이 마지막 안전장치다.

```sql
ALTER TABLE invoice
  ADD UNIQUE KEY uq_invoice_code (customer_id, year, code);
```

이미 중복된 데이터가 있으면 제약을 추가할 수 없으므로 먼저 정리해야 한다. 저장할 때 중복 오류가 나면 번호를 새로 받아 다시 시도한다.

## 정리

`INCR`은 "Redis 안에서" 겹치지 않는 값을 보장한다. DB에 같은 값이 있는지는 알지 못한다.

번호를 만드는 방법이 둘 이상이라면 서로의 결과를 확인해야 한다. 가능하면 경로를 하나로 줄이고, 최종적인 중복 방지는 DB에 맡기는 것이 좋다.

## 참고 자료

- [Redis: INCR](https://redis.io/docs/latest/commands/incr/)
- [Redis: Scripting with Lua](https://redis.io/docs/latest/develop/programmability/eval-intro/)
