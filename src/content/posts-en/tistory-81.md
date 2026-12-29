---
title: "Java Data Types"
description: "Java data forms can be distinguished by two basic and reference forms."
pubDate: "2022-08-14T03:15:17+09:00"
category: "Language/JAVA"
tistoryId: 81
---

<p>Java data forms can be distinguished by two basic and reference forms.</p>

<p>The default type has a real value, and the reference type has the address where any value is stored as a value.</p>

<figure class="alignCenter">
        <img alt="[Java] Java&#x27;s data type — image 1" decoding="async" loading="lazy" src="/tistory/81/1.png"/>
</figure>

<p>The basic data format in Java is the same as the table below.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>Type</td>
<td>Keyword</td>
<td>size</td>
<td>permitted range.</td>
</tr>
<tr>
<td>Logical</td>
<td>boolean</td>
<td>1 byte</td>
<td>false, true</td>
</tr>
<tr>
<td>The letter.</td>
<td>char</td>
<td>2 byte</td>
<td><span>'\u0000' ~ 'uFFFF'<span> </span></span></td>
</tr>
<tr>
<td rowspan="4">The Representative</td>
<td>byte</td>
<td>1 byte</td>
<td>-128 ~ 127</td>
</tr>
<tr>
<td>short</td>
<td>2 byte</td>
<td>-32,768 ~ 32,767</td>
</tr>
<tr>
<td>int</td>
<td>4 byte</td>
<td><span>-2147483648 ~ 2147483647</span></td>
</tr>
<tr>
<td>long</td>
<td>8 byte</td>
<td>- 9,223,372,036,854,775,808~9,223,372,036,854,775,807</td>
</tr>
<tr>
<td rowspan="2">mistake</td>
<td>float</td>
<td>4 byte</td>
<td><span>±1.4E-45 ~ 3.4E38</span></td>
</tr>
<tr>
<td>double</td>
<td>8 byte</td>
<td><span>±4.9E-324 ~ 1.8E308</span></td>
</tr>
</tbody>
</table></div>

<h3><b>The Litter and the Litter.</b></h3>

<p>A comparison is a space where you can save values like a variable, but once you save the value, it cannot be changed to another value.</p>

<p>The method of use should be placed the final before the type, and initiated at the same time with the declaration.</p>

<p>The name of the number is all in large letters, and when made up of several words, it is used to distinguish by using "_".</p>

```java
final int MAX_SPEED = 10;
```

<p>The literal value is the value that comes in. If the equivalent is a space that cannot change the value, literal means the value entering that space.</p>
