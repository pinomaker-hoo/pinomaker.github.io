---
title: "[JavaScript] 연산자"
description: "산술 연산자에는 +, -, *, %, /, **, ++, --가 있다."
pubDate: "2022-04-17T21:10:13+09:00"
category: "F.E/JavaScript"
tistoryId: 6
---

<h3>산술 연산자</h3>

<p>산술 연산자에는 +, -, *, %, /, **, ++, --가 있다.</p>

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

<h3>논리 연산자</h3>

<p>논리 연산자에는 &amp;&amp;(and), ||(or), !(not) 3가지가 있다.</p>

```javascript
// &&(and)
abc && def //abc와 def가 둘 다 true면 true

// ||(or)
abc || def //abc와 def 둘 중 하나라도 true면 true

// !(not)
const a = true
const b = !a //!는 true는 false, false는 true로 변경
```

<h3>비교 연산자</h3>

<p>비교 연산자는 아래와 같다.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>==</td>
<td>두 개의 값이 같다.</td>
<td>&gt;= or &lt;=</td>
<td>이상 or 이하</td>
</tr>
<tr>
<td>!=</td>
<td>두 개의 값이 같지 않다.</td>
<td>&gt; or &lt;</td>
<td>초과 or 미만</td>
</tr>
<tr>
<td>===</td>
<td>두 개의 값이 값과 타입이 같다.</td>
<td>!==</td>
<td>두 개의 값이 값이나 타입이 같지 않다.</td>
</tr>
</tbody>
</table></div>

<h3>삼항 연산자</h3>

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
