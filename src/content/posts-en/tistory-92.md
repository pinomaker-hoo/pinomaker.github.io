---
title: "Java Operators, Part 1: Types, Precedence, and Associativity"
description: "Operator means the symbol that performs operations, and there are various operators, such as Rules Operator Logic Operator."
pubDate: "2022-08-22T23:03:36+09:00"
category: "Language/JAVA"
tistoryId: 92
---

<p>Operator means the symbol that performs operations, and there are various operators, such as Rules Operator Logic Operator.</p>

<p>When the operator performs the operation, it must be an object of the operation, <span>The Fisherman</span>I say.</p>

<figure class="alignCenter">
        <img alt="[JAVA] Operator (1) Type and priority of operators, combination rules — image 1" decoding="async" loading="lazy" src="/tistory/92/1.jpg"/>
</figure>

<p>He and his servants, who are counting and calculating. <span>Eating</span>He says, when he calculates the results. <span>assessment</span>I say.</p>

<h4><b>Types of Operator</b></h4>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>Type</td>
<td>The Operator</td>
<td>Explanation</td>
</tr>
<tr>
<td>The Sanitary Operator</td>
<td>+ - * / % &lt;&lt; &gt;&gt;</td>
<td>The same as the rules.</td>
</tr>
<tr>
<td>Comparison of Operators</td>
<td>&gt; &lt; &gt;= &lt;= == !=</td>
<td>Compare big and small.</td>
</tr>
<tr>
<td>Logical Operator</td>
<td>&amp;&amp; || ! &amp; | ^ ~ </td>
<td>And, or the operator that connects to conditions.</td>
</tr>
<tr>
<td>The Contractor.</td>
<td>=</td>
<td>Save the price on the left.</td>
</tr>
<tr>
<td>The guitar</td>
<td>(type) ?: instanceof</td>
<td>Third-party translator, three-party translator...</td>
</tr>
</tbody>
</table></div>

<h4><b>Priority of the operator and combination rules</b></h4>

<p>If there are two or more operators used in the food, the operator’s priority determines the number order, which does not disappear from the intelligent line.</p>

```java
x + 3 * 2 // 곱셈 후 덧셈 평가

x + 3 > y - 2 // 산술 연산자가 비교 연산자보다 먼저 수행된다.

X > 3 && x < 5 // 비교 연산자가 논리 연산자보다 먼저 수행된다.

result = x + y // 대입 연산자는 연산자 중에서 우선 순위가 제일 낮다.
```

<p>If there are multiple operators of the same priority in one way, they shall be calculated according to the operator's combination rule.</p>

<figure class="alignCenter">
        <img alt="[JAVA] Operator (1) Type and priority of operators, combination rules — image 2" decoding="async" loading="lazy" src="/tistory/92/2.jpg"/>
</figure>
