---
title: "The JavaScript Event Loop"
description: "JavaScript includes simultaneous models: Event Loop, Call Stack and Callback Queue."
pubDate: "2022-09-01T14:01:34+09:00"
category: "F.E/JavaScript"
tistoryId: 108
tags: ["The data", "JavaScript", "js"]
---

<p>JavaScript includes simultaneous models: Event Loop, Call Stack and Callback Queue.</p>

<h3><b>Event Loop</b></h3>

<p>EventLoop uses several thread, and among them the main thread is the thread where JavaScript we created runs.</p>

<p>This main thread exists only one in the Node.js process, running one line by one moment.</p>

<p>However, the Walker Strings that do other things can exist.</p>

<h3><b>Call Stack</b></h3>

<p>Call Stack is the stack of the functions called to date. Here Stack is one of the data structures, and it is a grid that grows from below to above, but it is a material structure that removes from above. </p>

<p>This means that the function is gathered one by one every time it is called, and it falls down when it is returned.</p>

<p>The event loop must be empty after one callback and the next callback can be processed, the Call Stack must be completely empty and the next callback can be processed.</p>

<figure class="alignCenter">
        <img alt="[JavaScript] Event Loop — Image 1" decoding="async" height="366" loading="lazy" src="/tistory/108/1.jpg" width="500"/>
</figure>

<h3><b>Callback Queue</b></h3>

<p>Callback Queue is the quue of Callback. Here, Queue is one of the data structures, the first entry is the first outdated data structure, and Callback Queue is the Queue that builds callbacks to run in the future.</p>

<p>Quue is the first data that comes in.</p>

<p>Collective Cube is the one to build up the colleagues that are running forward.</p>

<figure class="alignCenter">
        <img alt="[JavaScript] Event Loop — Image 2" decoding="async" height="352" loading="lazy" src="/tistory/108/2.png" width="600"/>
</figure>

<p>That is, JavaScript’s event loop is the structure that CallStack builds on Callback Queue, and when Call Stack ends, when it becomes completely empty, the next Call Stack comes out and run.</p>

<figure class="alignCenter">
        <img alt="[JavaScript] Event Loop — Image 3" decoding="async" height="375" loading="lazy" src="/tistory/108/3.png" width="600"/>
</figure>

<p>Let’s look into the two examples.</p>

<h4><b>[Note 1 of the number]</b></h4>

```javascript
console.log(1)

setTimeout(() => {
  console.log(2)
}, 0)

console.log(3)

// 1, 3, 2
```

<p>The output of example 1 is 1, 2, 3 and not 1, 3, 2 we can find the reason through Call Stack and Callback Queue. </p>

<p>Console.log(1) -&gt; setTimeout() -&gt; console.log(3) will run in the Queue order, and console.log(2) will run in Callback Queue after setTimeout is over. </p>

<p>This means that console.log(1) -&gt; setTimeout() -&gt; console.log(3) -&gt; console.log(2) is running purely.</p>

<h4><b>[The 2nd edition]</b></h4>

```javascript
setInterval(() => {
  console.log("Hello")
  while(true){}
}, 1000)

// Hello
```

<p>Example 2 is the code that runs console.log and while ports once a second, and the result is not to run Hello 5 times but to run only once. This is because while loop is set to true and you can't escape while loop continues to turn, which call stack never leaves so Queue doesn't run the next callback. This is what the event loop says to block.</p>

<p>After the browser or Node.js, you will be registered with Callback Queue, and while they are doing what they are requested, the main thread and event loop will continue to run without being affected. This is called offloading.</p>

<p>Offloading is the reason that Node.js’s servers can operate quickly even if the main thread is one, so it is possible not to wait for the main thread to take a long time.</p>
