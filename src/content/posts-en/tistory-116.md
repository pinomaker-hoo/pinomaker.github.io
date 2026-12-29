---
title: "JavaScript Loops: for, forEach, for…in, and for…of"
description: "In JavaScript, repeat the code a certain number of times or use the repetition when you want to rotating data in the list form."
pubDate: "2022-10-03T11:22:14+09:00"
category: "F.E/JavaScript"
tistoryId: 116
tags: ["FOR", "JavaScript", "Repeated", "js", "foreach", "forin", "forof"]
---

<h3><b>Repeated</b></h3>

<p>In JavaScript, repeat the code a certain number of times or use the repetition when you want to rotating data in the list form.</p>

<p>The most frequently used repeats are repeats that highlight the number of times used for.</p>

<ul>
<li>for</li>
<li>for each</li>
<li>for in</li>
<li>for of</li>
</ul>

<h3><b>Repeated for</b></h3>

<p>Repeat for uses the code when repeating a certain number of times.</p>

```javascript
for (let i = 0; i < 5; i++) {
  console.log(i)
}
// 0, 1, 2, 3, 4

// 초기식
let i = 0;

// 조건식 
i < 5;

// 후위식
i++
```

<p>For the door is divided into initial, conditional, post-section, and repeated code, progressing in the order of initial -&gt; conditional -&gt; repeated code -&gt; post-section, repeating and ceasing to repeat when conditional is false.</p>

<figure class="alignLeft">
        <img alt="" decoding="async" loading="lazy" src="/tistory/116/1.png"/>
    <figcaption>http://www.tcpschool.com/c/c_control_loop</figcaption>
</figure>

<h3><b>Repeated for each</b></h3>

<p>For Each is only available in array, map, and set data.</p>

```javascript
const arr = [1, 2, 3, 4, 5]
arr.forEach((item) => log(item))

//1, 2, 3, 4, 5
```

<p>ForEach receives the function as a factor, and each of the parameters of the function enters value, index, and arr.</p>

<ul>
<li>value -&gt; the value of the index of the order</li>
<li>index -&gt; key of order, order</li>
<li>arr -&gt; turn forEach order</li>
</ul>

```javascript
const arr = [1, 2, 3, 4, 5]
arr.forEach((item, index, arr) => {
  log(arr, index, item)
})

// [ 1, 2, 3, 4, 5 ] 0 1
// [ 1, 2, 3, 4, 5 ] 1 2
// [ 1, 2, 3, 4, 5 ] 2 3
// [ 1, 2, 3, 4, 5 ] 3 4
// [ 1, 2, 3, 4, 5 ] 4 5
```

<h3><b>Repeated in</b></h3>

<p>For in do the objects that are made up of key and value as a repeated one that can be used in the object, the object is rotated on the basis of key.</p>

<p>If you see the example below, when you turn a student object, you can see that the key of the object enters the factor using it to log the value.</p>

```javascript
const student = {
  name: '김인후',
  age: 22,
  school: 'DMU',
}

for (const key in student) {
  log(key, student[key])
}

// name 김인후
// age 22
// school DMU
```

<h3><b>Repeated for</b></h3>

<p>Repeat for of rotates the list based on iterable and iterator. Iterable and iterator should refer to the material below, and if you think it is easy to think that you are going to round lists such as array, map, set.</p>

<p>[Note of the information]</p>

<p><a href="https://pinomaker.com/83?category=1092774" rel="noopener" target="_blank">[JavaScript] Interable, Iterator and Generator</a> It is an object that can repeat material with the [Symbol.iterator] method to return an interable iterator. The arrangements we use many are also iterable, and iterable can be rotated for of door.</p>

<p>For the for is possible to see that the order of each list will enter the parameter item and it can use it to extract value as a log. But let’s see that this principle is different from the principle of increasing the value.</p>

```javascript
const arr = [1, 2, 3, 4, 5]

for (const item of arr) {
  log(item)
}

// 1, 2, 3, 4, 5
```
