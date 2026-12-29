---
title: "JavaScript Operators"
description: "The acoustic operators have +, -, *, %, /, **, ++, --."
pubDate: "2022-04-17T21:10:13+09:00"
category: "F.E/JavaScript"
tistoryId: 6
---

<h3>The Sanitary Operator</h3>

<p>The acoustic operators have +, -, *, %, /, **, ++, --.</p>

```javascript
//+ 덧셈
const plus = 3 + 2 //5

//- 빼기
const minus = 3 - 2 //1

//* 곱하기
const mul = 3 * 2 //6

// / 나누기
const abc = 4 / 2 //2

// & 나머지
const def = 3 % 2 //1

// ** 거듭제곱
const k = 3 ** 2 //9

//++ 증가
const k = 3++ //4

//-- 감소 
const j = 3-- //2
```

<h3>Logical Operator</h3>

<p>There are three logical operators: &amp;&amp;(and), &lt;unk&gt; &lt;unk&gt; (or) and !(not).</p>

```javascript
// &&(and)
abc && def //abc와 def가 둘 다 true면 true

// ||(or)
abc || def //abc와 def 둘 중 하나라도 true면 true

// !(not)
const a = true
const b = !a //!는 true는 false, false는 true로 변경
```

<h3>Comparison of Operators</h3>

<p>The comparison is like below.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>==</td>
<td>The same price for two.</td>
<td>&gt;= or &lt;=</td>
<td>More or below.</td>
</tr>
<tr>
<td>!=</td>
<td>Not the same price for two.</td>
<td>&gt; or &lt;</td>
<td>More or less.</td>
</tr>
<tr>
<td>===</td>
<td>The two values are the same value and type.</td>
<td>!==</td>
<td>The two values are not the same value or type.</td>
</tr>
</tbody>
</table></div>

<h3>Third-party operators</h3>

```javascript
// a : b ? c
// a가 true -> b 실행, false -> c 실행

const a = true
a : console.log(true) ? console.log(false)

//아래와 같이 변경 가능
if(a){
  console.log(true)
} else{
  console.log(false)
}
```
