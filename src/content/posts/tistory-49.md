---
title: "[C#] 변수에 대한 이해"
description: "변수란 어떠한 데이터를 담을 수 있는 상자이다."
pubDate: "2022-05-30T16:36:24+09:00"
category: "Language/기타"
tistoryId: 49
tags: ["C#", "변수"]
---

<h4>변수란?</h4>

<p>변수란 어떠한 데이터를 담을 수 있는 상자이다.</p>

<p>C#에서 변수를 선언 하는 방법은 아래와 같다.</p>

```csharp
// 자료형 변수명 = 데이터;
string name = "PINO";
int age = 22
```

<p>변수를 선언 할 때 변수명 앞에 자료형에 대해서 적는 데, C#이 가지고 있는 자료형은 아래와 같다.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>구분</td>
<td>데이터 형식</td>
<td>크기(Byte)</td>
<td>범위</td>
</tr>
<tr>
<td>정수</td>
<td>int</td>
<td>4</td>
<td><span>-2,147,483,648~2,147,483,647 </span></td>
</tr>
<tr>
<td>실수</td>
<td>float</td>
<td>4</td>
<td>-3.402823e38~3.402823e38</td>
</tr>
<tr>
<td>문자</td>
<td>char</td>
<td>2</td>
<td> </td>
</tr>
<tr>
<td>문자열</td>
<td>string</td>
<td> </td>
<td> </td>
</tr>
<tr>
<td>논리</td>
<td>bool</td>
<td>1</td>
<td>true, false</td>
</tr>
<tr>
<td>객체</td>
<td>object</td>
<td> </td>
<td> </td>
</tr>
<tr>
<td>정수</td>
<td>byte</td>
<td>1</td>
<td>0~255</td>
</tr>
<tr>
<td>정수</td>
<td>sbyte</td>
<td>1</td>
<td>-128~127</td>
</tr>
<tr>
<td>정수</td>
<td>short</td>
<td>2</td>
<td>-32,768~32,767</td>
</tr>
<tr>
<td>정수</td>
<td>ushort</td>
<td>2</td>
<td>0~65,535</td>
</tr>
<tr>
<td>정수</td>
<td>uint</td>
<td>4</td>
<td>0~4,294,967,295 </td>
</tr>
<tr>
<td>정수</td>
<td>long</td>
<td>8</td>
<td>-922,337,203,685,477,508~922,337,203,685,477,507</td>
</tr>
<tr>
<td>정수</td>
<td>ulong</td>
<td>8</td>
<td>0~18,446,744,073,709,551,615</td>
</tr>
<tr>
<td>실수</td>
<td>double</td>
<td>8</td>
<td>-1.79769313486232e308~1.79769313486232e308 </td>
</tr>
<tr>
<td>실수</td>
<td>decimal</td>
<td>16</td>
<td>±1.0x10e-28~±7.9x10e28 </td>
</tr>
</tbody>
</table></div>
