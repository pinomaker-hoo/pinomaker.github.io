---
title: "자료 구조 8가지, 언제 무엇을 써야 할까?"
description: "배열, 리스트, 링크드 리스트, 스택, 큐, 덱, 해시맵, 해시셋의 구조와 시간 복잡도를 JavaScript 예제로 비교하고 선택 기준을 정리한다."
pubDate: "2027-01-02T01:10:00+09:00"
category: "CS/자료구조"
---

자료 구조를 고르는 기준은 단순하다. **가장 자주 하는 작업이 빠른 것**을 고르면 된다.

이 글에서는 자주 쓰는 자료 구조 8가지를 JavaScript로 살펴본다. 먼저 전체를 비교하면 이렇다.

| 자료 구조 | 잘하는 일 | 못하는 일 |
| --- | --- | --- |
| 배열 | 인덱스로 조회 O(1) | 크기 변경 |
| 리스트 (동적 배열) | 조회 O(1), 끝에 추가 평균 O(1) | 앞·중간 삽입과 삭제 O(n) |
| 링크드 리스트 | 위치를 알 때 삽입·삭제 O(1) | n번째 값 조회 O(n) |
| 스택 | 마지막 값 넣기·빼기 O(1) | 중간 값 접근 |
| 큐 | 뒤에 넣고 앞에서 빼기 O(1) | 중간 값 접근 |
| 덱 | 양 끝에서 넣기·빼기 O(1) | 중간 삽입과 삭제 |
| 해시맵 | 키로 조회·추가·삭제 평균 O(1) | 정렬, 범위 검색 |
| 해시셋 | 포함 여부 확인 평균 O(1) | 정렬, 범위 검색 |

O(1)은 데이터가 늘어도 걸리는 시간이 거의 일정하다는 뜻이고, O(n)은 데이터 수에 비례해 늘어난다는 뜻이다.

## 메모리에 놓는 두 가지 방법

배열은 값을 연속으로 붙여 놓고, 링크드 리스트는 흩어진 값을 참조로 잇는다. 나머지 자료 구조는 대부분 이 둘을 활용해 만든다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="360" loading="lazy" decoding="async" src="/images/data-structures-basics/array-vs-linked.ko.svg" alt="배열은 칸이 붙어 있어 2번 칸의 위치를 계산해 바로 찾는다. 링크드 리스트는 흩어진 노드를 참조로 이어서 세 번째 값까지 앞에서부터 따라간다." /></div>

## 1. 배열

배열은 같은 크기의 칸을 연속으로 놓은 구조다. 시작 위치에 `인덱스 × 칸 크기`를 더하면 원하는 칸이 나오므로, 몇 번째 값이든 한 번에 찾는다. 대신 처음 정한 크기를 바꿀 수 없다.

JavaScript에서 여기에 가장 가까운 것은 타입 배열이다.

```javascript
const scores = new Int32Array(3);
scores[0] = 90;
scores[3] = 100; // 범위를 벗어난 값은 저장되지 않는다

console.log(scores.length); // 3
console.log(scores[3]); // undefined
```

이미지 픽셀이나 오디오처럼 크기가 정해진 숫자 데이터를 다룰 때 쓴다.

## 2. 리스트 (동적 배열)

리스트는 크기가 늘어나는 배열이다. 우리가 평소 쓰는 `[]`가 여기에 해당한다. 공간이 부족해지면 더 큰 공간을 잡아 값을 옮긴다. 옮기는 순간은 느리지만 가끔만 일어나서, 끝에 추가하는 비용은 평균 O(1)이다.

```javascript
const fruits = ['사과', '배', '귤'];

fruits.push('감'); // 끝에 추가: 빠르다
fruits.splice(1, 0, '포도'); // 중간에 삽입: 뒤의 값을 모두 민다

console.log(fruits.join(' ')); // 사과 포도 배 귤 감
```

앞이나 중간에 넣고 빼는 일이 잦지 않다면 리스트로 충분하다. **고민될 때 기본으로 고를 자료 구조**다.

## 3. 링크드 리스트

링크드 리스트는 각 노드가 다음 노드를 가리킨다. 앞 노드까지 함께 가리키면 이중 링크드 리스트다.

```javascript
class LinkedList {
  head = null;
  tail = null;

  push(value) {
    const node = { value, prev: this.tail, next: null };
    if (this.tail) this.tail.next = node;
    else this.head = node;
    this.tail = node;
    return node;
  }

  remove(node) {
    if (node.prev) node.prev.next = node.next;
    else this.head = node.next;
    if (node.next) node.next.prev = node.prev;
    else this.tail = node.prev;
  }

  *[Symbol.iterator]() {
    for (let node = this.head; node; node = node.next) yield node.value;
  }
}

const list = new LinkedList();
list.push('A');
const nodeB = list.push('B');
list.push('C');
list.remove(nodeB);

console.log([...list].join(' ')); // A C
```

`remove()`는 앞뒤 연결만 바꾸므로 데이터가 많아도 빠르다. 단, **지울 노드를 이미 알고 있을 때**의 이야기다. 값을 찾아서 지워야 한다면 처음부터 따라가야 해서 O(n)이다.

그래서 단독으로 쓰기보다 해시맵과 함께 쓰는 경우가 많다. 해시맵으로 노드를 바로 찾고, 링크드 리스트로 순서를 바꾸는 LRU 캐시가 대표적이다.

## 꺼내는 순서를 정한 자료 구조

스택, 큐, 덱은 값을 넣고 꺼내는 위치를 제한한 자료 구조다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="360" loading="lazy" decoding="async" src="/images/data-structures-basics/stack-queue-deque.ko.svg" alt="스택은 한쪽 끝에서 넣고 빼서 마지막에 넣은 3이 먼저 나온다. 큐는 뒤에 넣고 앞에서 빼서 처음 넣은 1이 먼저 나온다. 덱은 양쪽 끝에서 넣고 뺄 수 있다." /></div>

## 4. 스택

스택은 마지막에 넣은 것이 먼저 나온다(LIFO). JavaScript에서는 배열의 `push()`와 `pop()`이면 된다.

괄호의 짝이 맞는지 확인하는 코드가 좋은 예다. 가장 최근에 연 괄호부터 닫혀야 하기 때문이다.

```javascript
function isBalanced(text) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];

  for (const char of text) {
    if ('([{'.includes(char)) stack.push(char);
    else if (char in pairs && stack.pop() !== pairs[char]) return false;
  }
  return stack.length === 0;
}

console.log(isBalanced('{[()]}')); // true
console.log(isBalanced('{[(])}')); // false
```

함수 호출, 실행 취소, 깊이 우선 탐색(DFS)에도 스택이 쓰인다.

## 5. 큐

큐는 먼저 넣은 것이 먼저 나온다(FIFO). 배열의 `push()`와 `shift()`로도 만들 수 있지만 주의할 점이 있다. `shift()`는 맨 앞을 빼고 나머지를 한 칸씩 당기는 작업이라, 데이터가 많으면 느려진다.

값을 당기는 대신 맨 앞의 위치만 기억하면 된다.

```javascript
class Queue {
  #items = [];
  #head = 0;

  get size() {
    return this.#items.length - this.#head;
  }

  enqueue(value) {
    this.#items.push(value);
  }

  dequeue() {
    if (this.size === 0) return undefined;
    const value = this.#items[this.#head];
    this.#items[this.#head++] = undefined;

    // 빈 앞부분이 절반을 넘으면 한 번에 정리한다
    if (this.#head * 2 > this.#items.length) {
      this.#items = this.#items.slice(this.#head);
      this.#head = 0;
    }
    return value;
  }
}

const jobs = new Queue();
jobs.enqueue('메일 발송');
jobs.enqueue('이미지 변환');

console.log(jobs.dequeue()); // 메일 발송
console.log(jobs.size); // 1
```

값을 모두 넣었다가 모두 꺼내는 시간을 Node.js 24에서 재 봤다.

| 데이터 수 | `push()` + `shift()` | 위치만 옮기는 큐 |
| --- | --- | --- |
| 1만 개 | 약 0.5ms | 약 0.2ms |
| 10만 개 | 약 1.4초 | 10ms 미만 |

1만 개까지는 차이가 거의 없지만 10만 개에서는 크게 벌어진다. 정확한 시간은 환경마다 다르다. 적은 데이터라면 `shift()`로 충분하고, 수만 개 이상 쌓일 수 있다면 큐를 따로 만드는 편이 좋다.

작업 대기열과 너비 우선 탐색(BFS)에 쓰인다.

## 6. 덱

덱(Deque)은 양쪽 끝에서 넣고 뺄 수 있다. 스택과 큐의 역할을 모두 할 수 있는 셈이다. 앞뒤 위치를 숫자로 기억하면 간단히 만들 수 있다.

```javascript
class Deque {
  #items = new Map();
  #front = 0;
  #back = 0; // 다음 값을 넣을 위치

  get size() {
    return this.#back - this.#front;
  }

  pushFront(value) {
    this.#items.set(--this.#front, value);
  }

  pushBack(value) {
    this.#items.set(this.#back++, value);
  }

  popFront() {
    return this.size ? this.#take(this.#front++) : undefined;
  }

  popBack() {
    return this.size ? this.#take(--this.#back) : undefined;
  }

  #take(index) {
    const value = this.#items.get(index);
    this.#items.delete(index);
    return value;
  }
}

const pages = new Deque();
pages.pushBack('B');
pages.pushBack('C');
pages.pushFront('A');

console.log(pages.popFront()); // A
console.log(pages.popBack()); // C
```

최근 N개만 유지하는 기록이나, 일정 구간을 옮겨 가며 계산하는 슬라이딩 윈도우에 잘 맞는다.

## 7. 해시맵

해시맵은 키를 해시 함수로 숫자로 바꾸고, 그 숫자로 저장할 칸을 정한다. 찾을 때도 같은 계산을 하므로 처음부터 뒤질 필요가 없다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="292" loading="lazy" decoding="async" src="/images/data-structures-basics/hashmap.ko.svg" alt="apple, kiwi, grape를 해시 함수로 숫자로 바꿔 칸을 정한다. apple과 grape는 같은 1번 칸에 들어가 이어서 저장되고 kiwi는 3번 칸에 저장된다." /></div>

서로 다른 키가 같은 칸에 들어가는 것을 충돌이라고 한다. 그림처럼 같은 칸의 값을 이어 두는 방법으로 해결할 수 있다. 충돌이 많아지면 느려지므로, 데이터가 늘면 칸 수도 늘린다. 그래서 O(1) 앞에 "평균"이 붙는다.

JavaScript에서는 `Map`을 쓴다.

```javascript
const words = ['apple', 'kiwi', 'apple', 'grape', 'apple'];
const counts = new Map();

for (const word of words) {
  counts.set(word, (counts.get(word) ?? 0) + 1);
}

console.log(counts.get('apple')); // 3
console.log(counts.has('mango')); // false
```

객체 `{}`도 비슷하게 쓸 수 있지만, 키가 계속 추가되고 삭제되는 데이터라면 `Map`이 낫다. 키로 모든 타입을 쓸 수 있고, `size`로 개수를 바로 알 수 있다.

객체를 키로 쓸 때는 주의해야 한다. 내용이 같아도 다른 객체면 다른 키다.

```javascript
const visits = new Map();
visits.set({ id: 1 }, '방문');

console.log(visits.get({ id: 1 })); // undefined
```

이럴 때는 `id`처럼 값으로 비교되는 것을 키로 쓴다.

## 8. 해시셋

해시셋은 값 없이 키만 저장하는 해시맵이다. 같은 값은 한 번만 들어간다.

```javascript
const tags = ['js', 'node', 'js', 'css'];
const uniqueTags = new Set(tags);

console.log(uniqueTags.size); // 3
console.log(uniqueTags.has('node')); // true
```

중복 제거보다 더 유용한 것은 포함 여부 확인이다. 배열의 `includes()`는 앞에서부터 하나씩 비교하지만 `has()`는 바로 찾는다. 값 2만 개를 각각 한 번씩 확인해 보니 `includes()`는 약 199ms, `has()`는 약 2ms가 걸렸다.

반복문 안에서 `includes()`를 쓰고 있다면 `Set`으로 바꿀 수 있는지 살펴보자.

## 무엇을 고를까?

| 필요한 작업 | 선택 |
| --- | --- |
| 순서대로 저장하고 인덱스로 읽는다 | 리스트 |
| 크기가 정해진 숫자 데이터를 다룬다 | 배열 (타입 배열) |
| 가장 최근 것부터 처리한다 | 스택 |
| 들어온 순서대로 처리한다 | 큐 |
| 양쪽 끝을 모두 쓴다 | 덱 |
| 키로 값을 찾는다 | 해시맵 |
| 있는지 없는지만 확인한다 | 해시셋 |
| 위치를 아는 노드를 자주 옮기거나 지운다 | 링크드 리스트 |

## 정리

대부분은 리스트와 해시맵으로 해결된다. 먼저 이 둘로 시작하고, 꺼내는 순서가 중요하면 스택이나 큐를 쓰면 된다.

정렬된 상태를 유지하거나 범위로 찾아야 한다면 트리가 필요하다. [트리 편](/posts/data-structures-tree/)에서 이어서 다룬다.

`WeakMap`이나 튜플처럼 JavaScript와 TypeScript에서 독특하게 동작하는 타입은 [별도의 글](/posts/javascript-typescript-unique-types/)로 정리했다.

## 참고 자료

- [MDN: Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [MDN: Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
- [MDN: TypedArray](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray)
- [V8: Elements kinds in V8](https://v8.dev/blog/elements-kinds)
