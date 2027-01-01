---
title: "Graph Data Structures: BFS, DFS, and Topological Sort"
description: "Storing a graph as an adjacency list, finding the shortest path with BFS, exploring with DFS, and ordering tasks with topological sort, all in JavaScript."
pubDate: "2027-01-02T01:14:00+09:00"
category: "CS/자료구조"
---

Subway maps, friendships, and package dependencies have something in common: what matters is **what is connected to what**. A graph is the data structure for this kind of data.

## Types of graphs

A graph is made of vertices (nodes) and edges (connections). Graphs are grouped by what their edges are like.

| Type | Meaning | Example |
| --- | --- | --- |
| Undirected | You can go both ways | Friendships |
| Directed | You can go only one way | Follows, dependencies |
| Weighted | Each edge has a cost | Distance, travel time |

A [tree](/en/posts/data-structures-tree/) is a kind of graph too: one where everything is connected and there are no cycles.

## How to store a graph

There are two common ways:

- **Adjacency list**: for each vertex, store a list of the vertices it connects to.
- **Adjacency matrix**: make a table of every pair of vertices and store whether they are connected.

| | Adjacency list | Adjacency matrix |
| --- | --- | --- |
| Memory | O(V + E) | O(V²) |
| Go through all connected vertices | As many as are connected | O(V) |
| Check whether two vertices are connected | As many as are connected | O(1) |
| Best for | Few connections | Many connections |

`V` is the number of vertices and `E` is the number of edges. Real data often has few connections for its number of vertices, so adjacency lists are the usual choice.

Here is the graph used in this post, along with its adjacency list:

<div class="table-scroll"><img style="min-width: 640px" width="800" height="332" loading="lazy" decoding="async" src="/images/data-structures-graph/graph.en.svg" alt="An undirected graph with vertices A to F. A connects to B and C; B to A and D; C to A, D, and E; D to B, C, and F; E to C and F; F to D and E." /></div>

```javascript
function createGraph(edges) {
  const graph = new Map();
  const connect = (from, to) => {
    if (!graph.has(from)) graph.set(from, []);
    graph.get(from).push(to);
  };

  for (const [a, b] of edges) {
    connect(a, b);
    connect(b, a); // undirected, so add both ways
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

## You have to mark what you have visited

A graph can contain cycles. You might go from A to B and then back to A. If you do not record which vertices you have visited, the search never ends.

There are two main ways to search. They visit the same graph in different orders.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="360" loading="lazy" decoding="async" src="/images/data-structures-graph/traversal.en.svg" alt="Starting from A in the same graph, BFS visits A, B, C, D, E, F and DFS visits A, B, D, C, E, F." /></div>

## 1. BFS: nearest first

Breadth-first search (BFS) visits vertices in order of their distance from the start. What is found first is processed first, so it uses a **queue**.

Because it visits in order of distance, the first path to arrive is the shortest one, as long as every edge costs the same.

```javascript
function shortestPath(graph, start, goal) {
  const previous = new Map([[start, null]]); // also marks visited vertices
  const queue = [start];

  // read the array from the front, like a queue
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

`for...of` also reads values added to the end of the array during the loop, so the array works like a queue without `shift()`. The [post on basic data structures](/en/posts/data-structures-basics/) explains why `shift()` slows down.

Mark a vertex as visited **when you add it to the queue, not when you take it out**. Otherwise, the same vertex can enter the queue several times.

## 2. DFS: as far as you can go

Depth-first search (DFS) follows one direction to the end, then backs up when it is stuck and tries another way. It is simple to write with recursion.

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

Recursive calls pile up on the call stack. If the graph is very deep, you may see a `Maximum call stack size exceeded` error. In that case, use an array as a **stack** and turn the recursion into a loop.

Use DFS to find connected areas, check for cycles, or follow every possibility. The path DFS finds may not be the shortest.

With an adjacency list, both BFS and DFS are O(V + E), because they only need to go through the vertices and edges.

## 3. Topological sort: deciding the order

"B can start only after A is done" can be expressed as a directed graph. Topological sort finds an order that works. It is used for things like package build order and deployment order.

It works like this:

1. Put the tasks that are not waiting for anything into a queue.
2. Take them out one at a time. For each one, subtract 1 from the waiting count of the tasks that were waiting for it.
3. When a task's waiting count reaches 0, add it to the queue.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="240" loading="lazy" decoding="async" src="/images/data-structures-graph/topological.en.svg" alt="Lint and build can start after install, and test after build. Deploy waits for both lint and test. At first, only install, with a waiting count of 0, can start." /></div>

```javascript
function topologicalSort(dependencies) {
  const waiting = new Map(); // task → number of unfinished prerequisites
  const followers = new Map(); // task → tasks waiting for it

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
    throw new Error('There is a circular or unknown dependency');
  }
  return order;
}

const order = topologicalSort({
  install: [],
  lint: ['install'],
  build: ['install'],
  test: ['build'],
  deploy: ['lint', 'test'],
});

console.log(order.join(' → ')); // install → lint → build → test → deploy
```

There can be more than one valid order. In this example, lint can run at any point between install and deploy. Tasks that do not wait for each other can also run at the same time.

If tasks wait for each other in a cycle, no order is possible. You can detect this by checking whether any task is missing from the result.

## When costs differ: Dijkstra

BFS finds the path with the fewest edges. When edges have different distances or times, a path with more edges may be faster.

That is when you use Dijkstra's algorithm. It replaces the queue in BFS with [a priority queue built on a heap](/en/posts/data-structures-tree/) and always processes the vertex with the lowest cost so far. It does not work if any edge has a negative cost.

## Which one should you choose?

| What you want to do | Method |
| --- | --- |
| Find the path with the fewest steps | BFS |
| Find the path with the lowest cost | Dijkstra |
| Find everything that is connected | BFS or DFS |
| Follow every possibility | DFS |
| Order tasks that depend on each other | Topological sort |

## Summary

A graph problem starts with deciding **what the vertices are and what the edges are**. After that, you pick the search that fits your goal.

BFS uses a queue, DFS uses a stack, and Dijkstra uses a heap. The basic data structures are the building blocks here too.

## References

- [NIST: graph](https://xlinux.nist.gov/dads/HTML/graph.html)
- [NIST: topological order](https://xlinux.nist.gov/dads/HTML/topologicalOrder.html)
- [MDN: Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
