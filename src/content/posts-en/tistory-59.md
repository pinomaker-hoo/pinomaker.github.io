---
title: "The JavaScript Set Object"
description: "SET is a standard built-in object in JavaScript, a collection of the only value that has not been duplicated."
pubDate: "2022-06-11T22:22:18+09:00"
category: "F.E/JavaScript"
tistoryId: 59
---

<h4>The set?</h4>

<p>SET is a standard built-in object in JavaScript, a collection of the only value that has not been duplicated.</p>

<p>SET objects can be implemented as a material structure for the implementation of mathematical sets, combinations, combinations, etc.</p>

<p>Specificity of the set.</p>

<ul>
<li>You cannot include the same price.</li>
<li>There is no meaning in order.</li>
<li>It is not accessible to the index.</li>
<li>No matter the data type, all the primary value and object reference can be saved.</li>
</ul>

<h4>set generated.</h4>

```javascript
const set1 = new Set()
console.log(set) // Set(0) {}

const set2 = new Set([1, 2, 3])
console.log(set) // Set(3) {1, 2, 3}

const set3 = new Set("Hello")
console.log(set) // Set(4) {'H', 'e', 'l', 'o'}
```

<p>Add to add()</p>

```javascript
const set = new Set()
set.add(1)
set.add(2).add(3)

console.log(set) //Set(3) {1, 2, 3}
```

<p>Check the size used.</p>

```javascript
const set = new Set([1, 2, 3, 4, 5])
console.log(set.size) // 5
```

<p>Check the existing element used by has()</p>

```javascript
const set = new Set([1, 2, 3])
console.log(set.has(1)) // true
console.log(set.has(5)) // false
```

<p>Delete() and clear() are used to remove elements.</p>

```javascript
const set = new Set([1, 2, 3])

//delete() 이용
set.delete(1) 
console.log(set) // Set(2) {2, 3}

//clear() 이용
set.clear()
console.log(set) //Set(0) {}
```

<p>Use of forEach.</p>

```javascript
const set = new Set([1, 2, 3])

set.forEach((i) => console.log(i))

// 1
// 2
// 3
```

<p>Use of the phot of.</p>

```javascript
const set = new Set([1, 2, 3])

for ( a of set) {
  console.log(a)
}

// 1
// 2
// 3
```
