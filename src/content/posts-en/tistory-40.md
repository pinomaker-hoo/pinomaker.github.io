---
title: "Useful HTML Tags"
description: "Progress Tag is a tag that can show progress."
pubDate: "2022-05-17T11:31:56+09:00"
category: "F.E/HTML, CSS"
tistoryId: 40
---

<h4>&lt;progress&gt;</h4>

<p>Progress Tag is a tag that can show progress.</p>

```html
<h3>progress Tag Example</h3>
<progress value = "80" min = "0" max = "200"></progress>
```

<p>Progress Tag has three speeds, and through the min and max, it determines the minimum maximum size of the progress bar and the current progress rate is defined by value.</p>

<p>Progress Tag can be used with CSS.</p>

```html
<!-- option value : 현재 상태 값, min : 최소, Max : 최대 -->
<progress value = "80" min = "0" max = "200"></progress>
```

<h4>&lt;Details&gt;</h4>

<p>The details tag can implement Toglelist in HTML only.</p>

```html
<h3>details Tag Example</h3>
<details>
	<summary>PINO</summary>
    <p> PINO IS Student
</details>
```

<p>The details tag is written as below to create Toggle.</p>

<p>In the &lt;details&gt;, the &lt;summary&gt; creates the text that appears in Toggle and all of the content below is hidden with Toggle.</p>

```html
<details>
	<summary>PINO</summary>
    <p> PINO IS Student
</details>
```

<h4>&lt;datalist&gt;</h4>

<p>Datalist Tag is a tag that can implement the automatic completion function with HTML only.</p>

```html
<h3>datalist Tag Example</h3>
<br />
<h4>영화 검색 기능</h4>
<input type = "text" list = "result"/>
<datalist id = "result">
	<option value = "해리포터"/>
	<option value = "디워"/>
	<option value = "트랜스포머"/>
	<option value = "아이언맨"/>
</datalist>
```

<p>Datalist Tag creates an id value and connects the list properties to the input tag you want to connect.</p>

<p>And in &lt;datalist&gt;, use &lt;option&gt; to create the automatic completion option.</p>

```html
<h4>영화 검색 기능</h4>
<input type = "text" list = "result"/>
<datalist id = "result">
	<option value = "해리포터"/>
	<option value = "디워"/>
	<option value = "트랜스포머"/>
	<option value = "아이언맨"/>
</datalist>
```
