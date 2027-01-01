---
title: "그래프 자료 구조: BFS, DFS, 위상 정렬"
description: "그래프를 인접 리스트로 저장하고, BFS로 최단 경로를 찾고, DFS로 탐색하고, 위상 정렬로 작업 순서를 정하는 방법을 JavaScript로 정리한다."
pubDate: "2027-01-02T01:14:00+09:00"
category: "CS/자료구조"
---

지하철 노선도, 친구 관계, 패키지 의존성에는 공통점이 있다. 무엇과 무엇이 **연결되어 있는지**가 중요하다는 것이다. 이런 데이터를 표현하는 자료 구조가 그래프다.

## 그래프의 종류

그래프는 정점(노드)과 간선(연결)으로 이루어진다. 간선의 성격에 따라 나뉜다.

| 구분 | 의미 | 예 |
| --- | --- | --- |
| 무방향 | 양쪽으로 오갈 수 있다 | 친구 관계 |
| 방향 | 한쪽으로만 간다 | 팔로우, 의존성 |
| 가중치 | 간선에 비용이 있다 | 거리, 소요 시간 |

[트리](/posts/data-structures-tree/)도 그래프의 한 종류다. 모두 연결되어 있고 순환이 없는 그래프가 트리다.

## 저장하는 방법

주로 두 가지 방법을 쓴다.

- **인접 리스트**: 정점마다 연결된 정점의 목록을 저장한다.
- **인접 행렬**: 모든 정점 쌍을 표로 만들고 연결 여부를 저장한다.

| | 인접 리스트 | 인접 행렬 |
| --- | --- | --- |
| 메모리 | O(V + E) | O(V²) |
| 연결된 정점 모두 보기 | 연결된 수만큼 | O(V) |
| 두 정점의 연결 확인 | 연결된 수만큼 | O(1) |
| 잘 맞는 경우 | 연결이 적을 때 | 연결이 많을 때 |

`V`는 정점 수, `E`는 간선 수다. 실제 데이터는 정점 수에 비해 연결이 적은 경우가 많아서 보통 인접 리스트를 쓴다.

이 글에서 쓸 그래프를 인접 리스트로 나타내면 이렇다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="332" loading="lazy" decoding="async" src="/images/data-structures-graph/graph.ko.svg" alt="정점 A부터 F까지의 무방향 그래프. A는 B와 C, B는 A와 D, C는 A, D, E, D는 B, C, F, E는 C와 F, F는 D와 E에 연결된다." /></div>

```javascript
function createGraph(edges) {
  const graph = new Map();
  const connect = (from, to) => {
    if (!graph.has(from)) graph.set(from, []);
    graph.get(from).push(to);
  };

  for (const [a, b] of edges) {
    connect(a, b);
    connect(b, a); // 무방향이므로 양쪽에 추가한다
  }
  return graph;
}

const graph = createGraph([
  ['A', 'B'],
  ['A', 'C'],
  ['B', 'D'],
  ['C', 'D'],
  ['C', 'E'],
  ['D', 'F'],
  ['E', 'F'],
]);

console.log(graph.get('C').join(' ')); // A D E
```

## 탐색할 때는 방문 표시가 필요하다

그래프에는 순환이 있을 수 있다. A에서 B로 갔다가 다시 A로 돌아오는 식이다. 방문한 정점을 기록하지 않으면 탐색이 끝나지 않는다.

탐색 방법은 크게 두 가지다. 같은 그래프도 방문 순서가 다르다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="360" loading="lazy" decoding="async" src="/images/data-structures-graph/traversal.ko.svg" alt="같은 그래프를 A에서 시작하면 BFS는 A, B, C, D, E, F 순서로, DFS는 A, B, D, C, E, F 순서로 방문한다." /></div>

## 1. BFS: 가까운 곳부터

너비 우선 탐색(BFS)은 시작점에서 가까운 정점부터 차례로 방문한다. 먼저 발견한 것을 먼저 처리하므로 **큐**를 쓴다.

가까운 순서로 방문하기 때문에, 간선의 비용이 모두 같다면 처음 도착한 경로가 최단 경로다.

```javascript
function shortestPath(graph, start, goal) {
  const previous = new Map([[start, null]]); // 방문 표시를 겸한다
  const queue = [start];

  // 배열을 앞에서부터 읽어 큐처럼 쓴다
  for (const node of queue) {
    if (node === goal) break;
    for (const next of graph.get(node) ?? []) {
      if (previous.has(next)) continue;
      previous.set(next, node);
      queue.push(next);
    }
  }

  if (!previous.has(goal)) return null;
  const path = [];
  for (let node = goal; node !== null; node = previous.get(node)) path.push(node);
  return path.reverse();
}

console.log(shortestPath(graph, 'A', 'F').join(' → ')); // A → B → D → F
console.log(shortestPath(graph, 'A', 'Z')); // null
```

`for...of`는 반복 중에 배열 끝에 추가된 값도 읽는다. 그래서 `shift()` 없이 큐처럼 쓸 수 있다. `shift()`가 느려지는 이유는 [기본 자료 구조 편](/posts/data-structures-basics/)에서 다뤘다.

방문 표시는 큐에서 **꺼낼 때가 아니라 넣을 때** 한다. 꺼낼 때 하면 같은 정점이 큐에 여러 번 들어갈 수 있다.

## 2. DFS: 갈 수 있는 데까지

깊이 우선 탐색(DFS)은 한 방향으로 끝까지 들어갔다가, 막히면 되돌아와 다른 길을 간다. 재귀로 쓰면 간단하다.

```javascript
function dfs(graph, start, visited = new Set()) {
  visited.add(start);
  for (const next of graph.get(start) ?? []) {
    if (!visited.has(next)) dfs(graph, next, visited);
  }
  return visited;
}

console.log([...dfs(graph, 'A')].join(' ')); // A B D C E F
```

재귀 호출은 콜 스택에 쌓인다. 그래프가 아주 깊으면 `Maximum call stack size exceeded` 오류가 날 수 있으므로, 이때는 배열을 **스택**으로 써서 반복문으로 바꾼다.

DFS는 연결된 영역을 찾거나, 순환을 검사하거나, 모든 경우를 따라가 볼 때 쓴다. DFS가 찾은 경로는 최단 경로가 아닐 수 있다.

BFS와 DFS 모두 인접 리스트를 쓰면 O(V + E)다. 정점과 간선을 한 번씩만 보면 되기 때문이다.

## 3. 위상 정렬: 순서 정하기

"A가 끝나야 B를 시작할 수 있다"는 관계는 방향 그래프로 표현할 수 있다. 여기서 가능한 실행 순서를 구하는 것이 위상 정렬이다. 패키지 빌드 순서나 배포 순서를 정할 때 쓴다.

방법은 이렇다.

1. 기다릴 것이 없는 작업을 큐에 넣는다.
2. 하나씩 꺼내 처리하고, 그 작업을 기다리던 작업의 대기 수를 1 줄인다.
3. 대기 수가 0이 된 작업을 큐에 넣는다.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="240" loading="lazy" decoding="async" src="/images/data-structures-graph/topological.ko.svg" alt="설치가 끝나면 린트와 빌드를 시작하고 빌드가 끝나면 테스트를 시작한다. 배포는 린트와 테스트를 모두 기다린다. 처음에는 대기 수가 0인 설치만 시작할 수 있다." /></div>

```javascript
function topologicalSort(dependencies) {
  const waiting = new Map(); // 작업 → 아직 끝나지 않은 선행 작업 수
  const followers = new Map(); // 작업 → 이 작업을 기다리는 작업들

  for (const [task, required] of Object.entries(dependencies)) {
    waiting.set(task, required.length);
    for (const name of required) {
      if (!followers.has(name)) followers.set(name, []);
      followers.get(name).push(task);
    }
  }

  const order = [...waiting.keys()].filter((task) => waiting.get(task) === 0);
  for (const done of order) {
    for (const task of followers.get(done) ?? []) {
      waiting.set(task, waiting.get(task) - 1);
      if (waiting.get(task) === 0) order.push(task);
    }
  }

  if (order.length !== waiting.size) {
    throw new Error('순환하거나 목록에 없는 의존성이 있다');
  }
  return order;
}

const order = topologicalSort({
  설치: [],
  린트: ['설치'],
  빌드: ['설치'],
  테스트: ['빌드'],
  배포: ['린트', '테스트'],
});

console.log(order.join(' → ')); // 설치 → 린트 → 빌드 → 테스트 → 배포
```

가능한 순서는 하나가 아닐 수 있다. 위 예에서 린트는 설치와 배포 사이라면 언제 실행해도 된다. 서로 기다리지 않는 작업은 동시에 실행할 수도 있다.

서로가 서로를 기다리는 순환이 있으면 순서를 정할 수 없다. 결과에 빠진 작업이 있는지 확인하면 이를 찾아낼 수 있다.

## 비용이 다르면 다익스트라

BFS는 간선 수가 가장 적은 경로를 찾는다. 간선마다 거리나 시간이 다르면 간선이 많아도 더 빠른 길이 있을 수 있다.

이때는 다익스트라 알고리즘을 쓴다. BFS의 큐를 [힙으로 만든 우선순위 큐](/posts/data-structures-tree/)로 바꿔, 지금까지의 비용이 가장 적은 정점부터 처리하는 방식이다. 단, 비용이 음수인 간선이 있으면 쓸 수 없다.

## 무엇을 고를까?

| 하고 싶은 일 | 방법 |
| --- | --- |
| 가장 적은 단계로 가는 길 찾기 | BFS |
| 비용이 가장 적은 길 찾기 | 다익스트라 |
| 연결된 것 모두 찾기 | BFS 또는 DFS |
| 모든 경우 따라가기 | DFS |
| 선후 관계가 있는 작업의 순서 정하기 | 위상 정렬 |

## 정리

그래프 문제는 먼저 **무엇이 정점이고 무엇이 간선인지** 정하는 것에서 시작한다. 그다음은 목적에 맞는 탐색을 고르면 된다.

BFS는 큐, DFS는 스택, 다익스트라는 힙을 쓴다. 앞에서 본 기본 자료 구조가 그대로 재료가 된다.

## 참고 자료

- [NIST: graph](https://xlinux.nist.gov/dads/HTML/graph.html)
- [NIST: topological order](https://xlinux.nist.gov/dads/HTML/topologicalOrder.html)
- [MDN: Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
