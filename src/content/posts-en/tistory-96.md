---
title: "Making JavaScript Functions Easier to Use with JSDoc"
description: "JSDoc is a JavaScript API generator similar to JavaDoc, which allows you to add text comments directly to the source code along with the code."
pubDate: "2022-08-26T09:46:19+09:00"
category: "F.E/JavaScript"
tistoryId: 96
tags: ["by JavaScript", "JavaScript", "Development", "jsdoc"]
---

<h3><b>JSDoc</b></h3>

<p>JSDoc is a JavaScript API generator similar to JavaDoc, which allows you to add text comments directly to the source code along with the code.</p>

<p>Today, let’s learn how to use JSDoc to make it easier to develop.</p>

<p>Create a printword function, for example.</p>

<p>printWord is a function that takes one factor and goes out to the console. We will call and declare the function below.</p>

```javascript
const printWord = (word) => {
  console.log(word)
}

printWord('Hello')
```

<p>But what if there are a lot of functions, and many people do not develop alone? It is obviously difficult to understand what the function plays and what the parameters receive.</p>

<p>Thus, using JSDoc, you can make an easy description of the function.</p>

```javascript
/** 인자를 받아, 콘솔에 출력 */
const printWord = (word) => {
  console.log(word)
}

printWord('Hello')
```

<p>If you write a comment as above, then if you raise the mouse up to the function name, it will come out like below.</p>

<p>You can easily understand the function of this function.</p>

<figure class="alignCenter">
        <img alt="" decoding="async" height="122" loading="lazy" src="/tistory/96/1.png" width="400"/>
    <figcaption>left) existing code, e) JSDoc use code</figcaption>
</figure>

<figure class="alignCenter">
        <img alt="" decoding="async" height="148" loading="lazy" src="/tistory/96/2.png" width="400"/>
    <figcaption>left) existing code, e) JSDoc use code</figcaption>
</figure>

<p>Let’s try a little more. Now it is easy to know which functions the function has implemented, but it is unclear what goes into and what returns with the parameters of that function. So let’s also enter an explanation of the factor and function return.</p>

```javascript
/**
 * 두 수의 차를 구한다.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
const addNumber = (a, b) => {
  return a + b
}

addNumber(2, 3)
```

<p>If you write as above, you can specify the type of parameters and the type of return value for that function, and, in the same way, if you upload a mouse point to that function, you will describe the type as the image below.</p>

<figure class="alignCenter">
        <img alt="[JavaScript] Easy to use with JSDoc. — Image 3" decoding="async" height="204" loading="lazy" src="/tistory/96/3.png" width="400"/>
</figure>
