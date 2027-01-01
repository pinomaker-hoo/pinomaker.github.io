---
title: "트리 자료 구조: 이진 탐색 트리, 힙, 트라이"
description: "정렬된 데이터를 찾는 이진 탐색 트리, 가장 작은 값을 바로 꺼내는 힙, 접두사로 검색하는 트라이를 JavaScript로 구현하며 차이를 정리한다."
pubDate: "2027-01-02T01:12:00+09:00"
category: "CS/자료구조"
---

해시맵은 키 하나를 찾는 데는 빠르지만, "10 이상 20 이하"나 "가장 작은 값"은 잘 찾지 못한다. 이런 작업에는 트리가 어울린다.

트리는 하나의 뿌리에서 아래로 갈라지는 구조다. 이 글에서는 목적이 서로 다른 세 가지를 다룬다.

| 트리 | 잘하는 일 | 사용 예 |
| --- | --- | --- |
| 이진 탐색 트리 | 정렬 유지, 범위 검색 | 정렬된 맵 |
| 힙 | 최솟값(최댓값) 꺼내기 | 우선순위 큐 |
| 트라이 | 접두사 검색 | 자동 완성 |

배열이나 해시맵이 낯설다면 [기본 자료 구조 편](/posts/data-structures-basics/)을 먼저 보면 좋다.

## 용어 정리

- **노드**: 값을 담은 칸 하나
- **루트**: 맨 위의 노드
- **부모와 자식**: 바로 위아래로 연결된 노드
- **리프**: 자식이 없는 노드
- **높이**: 루트에서 가장 먼 리프까지 내려가는 횟수

자식이 최대 2개인 트리를 이진 트리라고 한다.

## 1. 이진 탐색 트리

이진 탐색 트리(BST)에는 규칙이 하나 있다. **왼쪽에는 더 작은 값, 오른쪽에는 더 큰 값**을 둔다.

값을 찾을 때는 현재 노드와 비교해 한쪽으로만 내려간다. 트리가 균형 잡혀 있다면 한 번 내려갈 때마다 남은 후보가 절반쯤 줄어든다.

```javascript
class BinarySearchTree {
  root = null;

  add(value) {
    const node = { value, left: null, right: null };
    if (!this.root) {
      this.root = node;
      return;
    }

    let current = this.root;
    while (value !== current.value) {
      const side = value < current.value ? 'left' : 'right';
      if (!current[side]) {
        current[side] = node;
        return;
      }
      current = current[side];
    }
  }

  has(value) {
    let current = this.root;
    while (current && current.value !== value) {
      current = value < current.value ? current.left : current.right;
    }
    return current !== null;
  }

  // min 이상 max 이하인 값을 작은 것부터 돌려준다
  *range(min, max, node = this.root) {
    if (!node) return;
    if (node.value > min) yield* this.range(min, max, node.left);
    if (node.value >= min && node.value <= max) yield node.value;
    if (node.value < max) yield* this.range(min, max, node.right);
  }
}

const tree = new BinarySearchTree();
for (const value of [8, 3, 10, 1, 6, 14]) tree.add(value);

console.log(tree.has(6)); // true
console.log(tree.has(7)); // false
console.log([...tree.range(3, 10)].join(' ')); // 3 6 8 10
```

`range()`처럼 왼쪽, 자기 자신, 오른쪽 순서로 방문하는 것을 중위 순회라고 한다. 이진 탐색 트리를 중위 순회하면 값이 정렬된 순서로 나온다.

### 한쪽으로 치우치면 느려진다

같은 값이라도 넣는 순서에 따라 모양이 달라진다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="360" loading="lazy" decoding="async" src="/images/data-structures-tree/bst.ko.svg" alt="8, 3, 10, 1, 6, 14 순서로 넣으면 좌우로 갈라져 6을 8, 3, 6 세 번 만에 찾는다. 1, 3, 6, 8처럼 정렬된 순서로 넣으면 오른쪽으로만 늘어진다." /></div>

정렬된 데이터를 차례로 넣으면 오른쪽으로만 길어진다. 링크드 리스트와 다를 바 없어서 검색도 O(n)이 된다.

그래서 실제로는 넣고 뺄 때마다 높이를 조절하는 **균형 트리**를 쓴다. Java의 `TreeMap`은 레드-블랙 트리로 만들어졌다. MySQL의 인덱스는 대부분 B-트리 계열인데, 한 노드에 값을 여러 개 담아 높이를 낮춘 균형 트리다. 인덱스로 범위 검색을 할 수 있는 것도 값이 정렬되어 있기 때문이다.

JavaScript에는 내장된 정렬 트리가 없다. 데이터가 자주 바뀌지 않는다면 정렬한 배열에서 이진 탐색을 하는 것으로 충분한 경우가 많다.

## 2. 힙

힙은 **가장 작은 값을 바로 꺼내기 위한** 트리다. 부모가 자식보다 작거나 같기만 하면 된다. 왼쪽과 오른쪽 사이에는 순서가 없다. 이런 힙을 최소 힙이라 하고, 반대로 부모가 더 크면 최대 힙이다.

힙은 위에서부터, 왼쪽부터 빈틈없이 채운다. 덕분에 노드를 연결하지 않고 배열 하나로 표현할 수 있다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="424" loading="lazy" decoding="async" src="/images/data-structures-tree/heap.ko.svg" alt="최소 힙 1, 3, 2, 7, 5, 4를 트리와 배열로 나타낸 모습. 인덱스 1에 있는 3의 자식은 인덱스 3의 7과 인덱스 4의 5다." /></div>

인덱스가 `i`인 노드의 부모와 자식은 계산으로 찾는다.

- 부모: `Math.floor((i - 1) / 2)`
- 왼쪽 자식: `2 * i + 1`
- 오른쪽 자식: `2 * i + 2`

값을 넣을 때는 맨 끝에 두고 부모보다 작으면 위로 올린다. 꺼낼 때는 맨 끝 값을 루트로 옮긴 뒤, 더 작은 자식과 바꾸며 아래로 내린다.

```javascript
class MinHeap {
  #items = [];
  #priority;

  constructor(priority = (value) => value) {
    this.#priority = priority;
  }

  get size() {
    return this.#items.length;
  }

  push(value) {
    const items = this.#items;
    items.push(value);

    let index = items.length - 1;
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (!this.#less(index, parent)) break;
      this.#swap(index, parent);
      index = parent;
    }
  }

  pop() {
    const items = this.#items;
    if (items.length <= 1) return items.pop();

    const top = items[0];
    items[0] = items.pop();

    let index = 0;
    while (true) {
      const left = index * 2 + 1;
      const right = left + 1;
      let smallest = index;
      if (left < items.length && this.#less(left, smallest)) smallest = left;
      if (right < items.length && this.#less(right, smallest)) smallest = right;
      if (smallest === index) return top;
      this.#swap(index, smallest);
      index = smallest;
    }
  }

  #less(a, b) {
    return this.#priority(this.#items[a]) < this.#priority(this.#items[b]);
  }

  #swap(a, b) {
    [this.#items[a], this.#items[b]] = [this.#items[b], this.#items[a]];
  }
}

const tasks = new MinHeap((task) => task.priority);
tasks.push({ name: '로그 정리', priority: 3 });
tasks.push({ name: '결제 확인', priority: 1 });
tasks.push({ name: '메일 발송', priority: 2 });

console.log(tasks.pop().name); // 결제 확인
console.log(tasks.pop().name); // 메일 발송
```

이렇게 들어온 순서가 아니라 우선순위대로 꺼내는 큐를 **우선순위 큐**라고 하고, 보통 힙으로 만든다.

넣기와 꺼내기는 O(log n), 가장 작은 값을 확인만 하는 것은 O(1)이다. 배열을 매번 다시 정렬하는 것보다 효율적이다. 대신 가장 작은 값이 아닌 것을 찾으려면 전체를 봐야 한다.

우선순위가 같을 때 먼저 넣은 것이 먼저 나온다는 보장은 없다. 순서가 중요하면 넣은 순번도 함께 비교해야 한다.

## 3. 트라이

트라이는 문자열을 한 글자씩 나눠 저장하는 트리다. 앞부분이 같은 단어는 경로를 함께 쓴다. 자식이 2개로 제한되지 않으므로 이진 트리는 아니다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="380" loading="lazy" decoding="async" src="/images/data-structures-tree/trie.ko.svg" alt="car와 cat은 c와 a 노드를 함께 쓰고 r과 t로 갈라진다. dog는 d, o, g로 따로 이어진다." /></div>

`ca`로 시작하는 단어를 찾으려면 `c`, `a`를 따라 내려간 뒤 그 아래만 모으면 된다.

```javascript
class Trie {
  #root = { children: new Map(), isWord: false };

  add(word) {
    let node = this.#root;
    for (const char of word) {
      if (!node.children.has(char)) {
        node.children.set(char, { children: new Map(), isWord: false });
      }
      node = node.children.get(char);
    }
    node.isWord = true;
  }

  search(prefix) {
    let node = this.#root;
    for (const char of prefix) {
      node = node.children.get(char);
      if (!node) return [];
    }

    const words = [];
    const collect = (current, word) => {
      if (current.isWord) words.push(word);
      for (const [char, child] of current.children) collect(child, word + char);
    };
    collect(node, prefix);
    return words;
  }
}

const dictionary = new Trie();
for (const word of ['car', 'cat', 'dog']) dictionary.add(word);

console.log(dictionary.search('ca').join(' ')); // car cat
console.log(dictionary.search('x').length); // 0
```

`isWord`는 단어가 끝나는 지점을 표시한다. 이 값이 없으면 `ca`가 저장된 단어인지, `car`의 중간인지 구별할 수 없다.

접두사까지 내려가는 시간은 저장된 단어 수가 아니라 접두사 길이에 비례한다. 대신 글자마다 노드를 만들어 메모리를 많이 쓴다. 단어가 많지 않다면 배열에서 `startsWith()`로 찾는 것이 더 간단하다.

## 시간 복잡도 비교

| 작업 | 균형 이진 탐색 트리 | 힙 | 트라이 |
| --- | --- | --- | --- |
| 추가 | O(log n) | O(log n) | O(L) |
| 값 찾기 | O(log n) | O(n) | O(L) |
| 최솟값 확인 | O(log n) | O(1) | 해당 없음 |
| 최솟값 꺼내기 | O(log n) | O(log n) | 해당 없음 |
| 잘 맞는 검색 | 범위 | 최솟값 | 접두사 |

`n`은 저장된 값의 수, `L`은 문자열 길이다. 힙의 최솟값은 최소 힙을 기준으로 한다.

## 정리

세 트리는 모양이 비슷해도 지키는 규칙이 다르고, 그 규칙이 잘하는 일을 정한다.

- 정렬된 상태로 범위를 찾는다면 이진 탐색 트리
- 가장 급한 것부터 꺼낸다면 힙
- 앞 글자로 찾는다면 트라이

트리는 연결에 순환이 없고 부모가 하나뿐인 구조다. 이 제한을 없애면 그래프가 된다. [그래프 편](/posts/data-structures-graph/)에서 이어서 다룬다.

## 참고 자료

- [MySQL: How MySQL Uses Indexes](https://dev.mysql.com/doc/refman/8.4/en/mysql-indexes.html)
- [Java: TreeMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeMap.html)
- [MDN: Iterators and generators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators)
