---
title: "JavaScript Iterables, Iterators, and Generators"
description: "It is an object that can repeat material with the [Symbol.iterator] method to return the iterator."
pubDate: "2022-08-19T09:42:19+09:00"
category: "F.E/JavaScript"
tistoryId: 83
---

<h3><b>The Interable (Interable)</b><b></b></h3>

<p>It is an object that can repeat material with the [Symbol.iterator] method to return the iterator.</p>

<p>The arrangement we use is also irrable, and iterable can be rotated for of door.</p>

<p>If you remove the [Symbol.iterator] method, you will not be able to turn for off.</p>

```javascript
const arr = [1, 2, 3]
for(const a of arr) console.log(a) // 1, 2, 3

//[Symbol.iterator]를 없애본다면?
arr[Symbol.iterator] = null
for(const a of arr) console.log(a) // ERROR
```

<h3><b>The Iterator (Iterator)</b><b></b></h3>

<p>When you call the [Symbol.iterator] method of an irreversible object, it returns the irreversible object.</p>

<p>The returned iterator object owns the next method, and when calling this method, {value: value , done: true/false}<span><span> </span>The form of iterator.<span> </span></span>Return the object.</p>

<p>Value has the current round value, and done indicates whether the round end is boolean type. When all elements are rounded, value is undefined, done is true and the round ends.</p>

```javascript
const arr = [1,2,3]
const iter = arr[Symbol.iterator]();
 
iter.next() //{value:1,done: false}
iter.next() //{value:2, done: false}
iter.next() //{value:3, done: false}
iter.next() //{value: undefined, done: true}
```

<p>Iterable Protocol (interable / iterator protocol) is an agreement that allows it to operate with the advanced operators.</p>

<p>The user can directly create the [Symbol.iterator] method that returns the next method to return value and done in accordance with the protocol or use the generator function to create an irreversible object.</p>

<h4><b>(1) Create and create an irradiable object.</b></h4>

<p>The number of times to turn, the iterator, the next method.</p>

```javascript
const range = {
  from: 1,
  to: 5,
  [Symbol.iterator]() { 
    this.current = this.from
    this.last = this.to
    return this
  },
  next() {
      return this.current <= this.to ? { done: false, value: this.current++ } : { done: true }
  }
}
 
for (const a of range) console.log(a)
```

<h3 id="4-제네레이터generator"><b><span> </span>The Generator (generator)</b></h3>

<p>Generator is a function that generates an irreversible object by function, and it is impossible to declare by shell function.</p>

```javascript
function* generator() { 
  yield 1; 
  yield 2;
  yield 3;
}

const generatorObj = generator()

for(const a of generatorObj) console.log(a)
```

<p>Those who are in line with the regulations, follow the rules of iterable.</p>

```javascript
const arr = [1, 2, 3]
const a = [...arr, ...[3, 4]]
console.log(a) // [1, 2, 3, 4, 5]

arr[Symbol.iterator] = null
const b = [...arr, ...[3, 4]]
console.log(b) // ERROR
```
