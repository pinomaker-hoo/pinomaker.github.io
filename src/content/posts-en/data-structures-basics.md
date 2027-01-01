---
title: "8 Data Structures: Which One Should You Use, and When?"
description: "How arrays, lists, linked lists, stacks, queues, deques, hash maps, and hash sets work, with JavaScript examples, their time complexity, and a guide to choosing between them."
pubDate: "2027-01-02T01:10:00+09:00"
category: "CS/자료구조"
---

Choosing a data structure comes down to one rule: pick the one that is **fast at what you do most often**.

This post looks at eight common data structures in JavaScript. Here is how they compare:

| Data structure | Good at | Bad at |
| --- | --- | --- |
| Array | Reading by index, O(1) | Changing size |
| List (dynamic array) | Reading, O(1); adding to the end, O(1) on average | Inserting or deleting at the front or middle, O(n) |
| Linked list | Inserting or deleting at a known position, O(1) | Reading the nth value, O(n) |
| Stack | Adding and removing the last value, O(1) | Reaching values in the middle |
| Queue | Adding at the back and removing from the front, O(1) | Reaching values in the middle |
| Deque | Adding and removing at both ends, O(1) | Inserting or deleting in the middle |
| Hash map | Reading, adding, and deleting by key, O(1) on average | Sorting, range searches |
| Hash set | Checking whether a value exists, O(1) on average | Sorting, range searches |

O(1) means the time stays about the same as the data grows. O(n) means it grows in proportion to the amount of data.

## Two ways to lay out data in memory

An array puts values right next to each other. A linked list connects scattered values with references. Most other data structures are built on one of these two.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="360" loading="lazy" decoding="async" src="/images/data-structures-basics/array-vs-linked.en.svg" alt="Array slots sit side by side, so the position of slot 2 is calculated and found directly. A linked list connects scattered nodes with references, so reaching the third value means following them from the start." /></div>

## 1. Array

An array is a row of slots of the same size. Adding `index × slot size` to the starting position gives the slot you want, so any value can be found in one step. The catch is that the size is fixed from the start.

The closest thing in JavaScript is a typed array.

```javascript
const scores = new Int32Array(3);
scores[0] = 90;
scores[3] = 100; // values out of range are not stored

console.log(scores.length); // 3
console.log(scores[3]); // undefined
```

Use it for numeric data of a known size, such as image pixels or audio.

## 2. List (dynamic array)

A list is an array that can grow. The `[]` we use every day is one. When it runs out of room, it gets a larger space and moves the values over. That moment is slow, but it happens only occasionally, so adding to the end is O(1) on average.

```javascript
const fruits = ['apple', 'pear', 'orange'];

fruits.push('plum'); // add to the end: fast
fruits.splice(1, 0, 'grape'); // insert in the middle: shifts everything after it

console.log(fruits.join(' ')); // apple grape pear orange plum
```

Unless you often insert or remove at the front or middle, a list is enough. It is **the default choice when you are not sure**.

## 3. Linked list

In a linked list, each node points to the next one. If it also points to the previous one, it is a doubly linked list.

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

`remove()` only changes the links on either side, so it stays fast however much data there is. But that only holds **when you already have the node to remove**. If you have to find it by value, you must walk from the start, which is O(n).

That is why linked lists are often paired with a hash map rather than used alone. An LRU cache is the classic example: the hash map finds the node right away, and the linked list changes the order.

## Structures that decide what comes out first

Stacks, queues, and deques limit where you can add and remove values.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="360" loading="lazy" decoding="async" src="/images/data-structures-basics/stack-queue-deque.en.svg" alt="A stack adds and removes at one end, so 3, added last, comes out first. A queue adds at the back and removes from the front, so 1, added first, comes out first. A deque can add and remove at both ends." /></div>

## 4. Stack

In a stack, the last value in is the first out (LIFO). In JavaScript, an array's `push()` and `pop()` are all you need.

Checking for matching brackets is a good example, because the most recently opened bracket has to close first.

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

Stacks are also used for function calls, undo, and depth-first search (DFS).

## 5. Queue

In a queue, the first value in is the first out (FIFO). You can build one with an array's `push()` and `shift()`, but there is a catch. `shift()` removes the first value and moves all the others up by one, so it slows down with a lot of data.

Instead of moving the values, just remember where the front is.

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

    // clean up once more than half of the array is empty
    if (this.#head * 2 > this.#items.length) {
      this.#items = this.#items.slice(this.#head);
      this.#head = 0;
    }
    return value;
  }
}

const jobs = new Queue();
jobs.enqueue('send email');
jobs.enqueue('convert image');

console.log(jobs.dequeue()); // send email
console.log(jobs.size); // 1
```

I measured how long it takes to add every value and then remove every value in Node.js 24:

| Number of values | `push()` + `shift()` | Queue that moves only the position |
| --- | --- | --- |
| 10,000 | About 0.5 ms | About 0.2 ms |
| 100,000 | About 1.4 s | Under 10 ms |

There is little difference up to 10,000 values, but a huge one at 100,000. Exact times depend on your environment. For small amounts of data, `shift()` is fine. If tens of thousands of values can pile up, a separate queue is the better choice.

Queues are used for job queues and breadth-first search (BFS).

## 6. Deque

A deque lets you add and remove at both ends, so it can act as both a stack and a queue. Keeping the front and back positions as numbers makes it simple to build.

```javascript
class Deque {
  #items = new Map();
  #front = 0;
  #back = 0; // where the next value goes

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

It works well for keeping only the latest N items, or for sliding windows, where you calculate over a range that moves along the data.

## 7. Hash map

A hash map turns a key into a number with a hash function and uses that number to choose a slot. Looking a key up repeats the same calculation, so there is no need to search from the start.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="292" loading="lazy" decoding="async" src="/images/data-structures-basics/hashmap.en.svg" alt="A hash function turns apple, kiwi, and grape into numbers that choose a slot. apple and grape land in slot 1 and are chained together, while kiwi is stored in slot 3." /></div>

When two different keys land in the same slot, it is called a collision. One way to handle it is to chain the values in that slot, as in the diagram. Too many collisions slow things down, so the number of slots grows along with the data. This is why O(1) comes with "on average."

In JavaScript, use `Map`.

```javascript
const words = ['apple', 'kiwi', 'apple', 'grape', 'apple'];
const counts = new Map();

for (const word of words) {
  counts.set(word, (counts.get(word) ?? 0) + 1);
}

console.log(counts.get('apple')); // 3
console.log(counts.has('mango')); // false
```

A plain object `{}` can do something similar, but `Map` is better for data whose keys are constantly added and removed. Keys can be of any type, and `size` tells you the count right away.

Be careful when using objects as keys. Two different objects are different keys, even if their contents are the same.

```javascript
const visits = new Map();
visits.set({ id: 1 }, 'visited');

console.log(visits.get({ id: 1 })); // undefined
```

In that case, use something that is compared by value, such as the `id`, as the key.

## 8. Hash set

A hash set is a hash map that stores only keys, without values. Each value is kept only once.

```javascript
const tags = ['js', 'node', 'js', 'css'];
const uniqueTags = new Set(tags);

console.log(uniqueTags.size); // 3
console.log(uniqueTags.has('node')); // true
```

Even more useful than removing duplicates is checking whether a value exists. An array's `includes()` compares values one by one from the start, while `has()` finds them directly. When I checked each of 20,000 values once, `includes()` took about 199 ms and `has()` took about 2 ms.

If you are calling `includes()` inside a loop, see whether a `Set` could replace it.

## Which one should you choose?

| What you need | Choose |
| --- | --- |
| Store in order and read by index | List |
| Handle numeric data of a fixed size | Array (typed array) |
| Process the most recent item first | Stack |
| Process items in the order they arrived | Queue |
| Use both ends | Deque |
| Find a value by key | Hash map |
| Only check whether something exists | Hash set |
| Often move or delete nodes you already hold | Linked list |

## Summary

Lists and hash maps solve most problems. Start with those two, and move to a stack or queue when the order of removal matters.

If you need to keep data sorted or search by range, you need a tree. The [post on trees](/en/posts/data-structures-tree/) continues from here.

Types that behave unusually in JavaScript and TypeScript, such as `WeakMap` and tuples, are covered in [a separate post](/en/posts/javascript-typescript-unique-types/).

## References

- [MDN: Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [MDN: Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
- [MDN: TypedArray](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray)
- [V8: Elements kinds in V8](https://v8.dev/blog/elements-kinds)
