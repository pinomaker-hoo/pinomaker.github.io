---
title: "Tree Data Structures: Binary Search Trees, Heaps, and Tries"
description: "Building a binary search tree for sorted data, a heap for getting the smallest value, and a trie for prefix search in JavaScript, and how the three differ."
pubDate: "2027-01-02T01:12:00+09:00"
category: "CS/자료구조"
---

A hash map is fast at finding a single key, but not at finding "between 10 and 20" or "the smallest value." Trees are a better fit for that kind of work.

A tree starts at a single root and branches downward. This post covers three of them, each with a different purpose.

| Tree | Good at | Example use |
| --- | --- | --- |
| Binary search tree | Staying sorted, range searches | Sorted maps |
| Heap | Taking out the minimum (or maximum) | Priority queues |
| Trie | Prefix searches | Autocomplete |

If arrays and hash maps are new to you, start with the [post on basic data structures](/en/posts/data-structures-basics/).

## Terms

- **Node**: one slot that holds a value
- **Root**: the node at the very top
- **Parent and child**: nodes connected directly above and below each other
- **Leaf**: a node with no children
- **Height**: the number of steps from the root down to the farthest leaf

A tree whose nodes have at most two children is called a binary tree.

## 1. Binary search tree

A binary search tree (BST) has one rule: **smaller values go to the left and larger values to the right**.

To find a value, you compare it with the current node and go down only one side. If the tree is balanced, each step down removes about half of the remaining candidates.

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

  // yields values from min to max, smallest first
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

Visiting the left side, then the node itself, then the right side, as `range()` does, is called in-order traversal. In a binary search tree, it gives you the values in sorted order.

### A lopsided tree is slow

The same values can form different shapes depending on the order you add them.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="360" loading="lazy" decoding="async" src="/images/data-structures-tree/bst.en.svg" alt="Adding 8, 3, 10, 1, 6, 14 branches to both sides, so 6 is found in three steps: 8, 3, 6. Adding values in sorted order, such as 1, 3, 6, 8, grows only to the right." /></div>

If you add data that is already sorted, the tree grows only to the right. It is then no different from a linked list, and searching becomes O(n).

In practice, people use **balanced trees**, which adjust their height whenever values are added or removed. Java's `TreeMap` is a red-black tree. Most MySQL indexes belong to the B-tree family, which are balanced trees that keep several values in each node to stay short. Indexes can handle range searches because their values are sorted.

JavaScript has no built-in sorted tree. If the data does not change often, a binary search on a sorted array is often enough.

## 2. Heap

A heap is a tree for **getting the smallest value right away**. The only rule is that a parent is less than or equal to its children. There is no order between left and right. This is called a min heap, and the opposite, where parents are larger, is a max heap.

A heap is filled from top to bottom and left to right, with no gaps. That means it can be stored in a single array, without linking nodes.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="424" loading="lazy" decoding="async" src="/images/data-structures-tree/heap.en.svg" alt="The min heap 1, 3, 2, 7, 5, 4 shown as a tree and as an array. The children of 3 at index 1 are 7 at index 3 and 5 at index 4." /></div>

For the node at index `i`, you can calculate where its parent and children are:

- Parent: `Math.floor((i - 1) / 2)`
- Left child: `2 * i + 1`
- Right child: `2 * i + 2`

To add a value, put it at the end and move it up while it is smaller than its parent. To take one out, move the last value to the root, then move it down by swapping it with its smaller child.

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
tasks.push({ name: 'clean logs', priority: 3 });
tasks.push({ name: 'check payment', priority: 1 });
tasks.push({ name: 'send email', priority: 2 });

console.log(tasks.pop().name); // check payment
console.log(tasks.pop().name); // send email
```

A queue that returns items by priority rather than by arrival is called a **priority queue**, and it is usually built with a heap.

Adding and removing are O(log n), and just looking at the smallest value is O(1). That is more efficient than sorting an array again each time. On the other hand, finding anything other than the smallest value means checking everything.

When priorities are equal, there is no guarantee that the first one added comes out first. If that order matters, compare the order of insertion as well.

## 3. Trie

A trie stores strings one character at a time. Words that start the same way share a path. Nodes are not limited to two children, so a trie is not a binary tree.

<div class="table-scroll"><img style="min-width: 640px" width="800" height="380" loading="lazy" decoding="async" src="/images/data-structures-tree/trie.en.svg" alt="car and cat share the nodes c and a, then split into r and t. dog has its own path through d, o, and g." /></div>

To find words that start with `ca`, go down through `c` and `a`, then collect everything below.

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

`isWord` marks where a word ends. Without it, you could not tell whether `ca` is a stored word or just part of `car`.

The time to reach the prefix depends on the length of the prefix, not on how many words are stored. The cost is memory, since every character becomes a node. If you do not have many words, searching an array with `startsWith()` is simpler.

## Comparing time complexity

| Operation | Balanced binary search tree | Heap | Trie |
| --- | --- | --- | --- |
| Add | O(log n) | O(log n) | O(L) |
| Find a value | O(log n) | O(n) | O(L) |
| Look at the minimum | O(log n) | O(1) | N/A |
| Take out the minimum | O(log n) | O(log n) | N/A |
| Best for | Ranges | Minimum | Prefixes |

`n` is the number of stored values and `L` is the length of the string. The heap column assumes a min heap.

## Summary

The three trees look alike, but each follows a different rule, and that rule decides what it is good at.

- To stay sorted and search by range, use a binary search tree.
- To take out the most urgent item first, use a heap.
- To search by the first few letters, use a trie.

A tree has no cycles, and every node has only one parent. Remove those limits and you get a graph, which the [post on graphs](/en/posts/data-structures-graph/) covers next.

## References

- [MySQL: How MySQL Uses Indexes](https://dev.mysql.com/doc/refman/8.4/en/mysql-indexes.html)
- [Java: TreeMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeMap.html)
- [MDN: Iterators and generators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators)
