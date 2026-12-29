---
title: "Understanding Variables in C#"
description: "The variable is a box that can contain any data."
pubDate: "2022-05-30T16:36:24+09:00"
category: "Language/기타"
tistoryId: 49
tags: ["C#", "Changed"]
---

<h4>the change?</h4>

<p>The variable is a box that can contain any data.</p>

<p>The way to declare the variable in C# is as below.</p>

```csharp
// 자료형 변수명 = 데이터;
string name = "PINO";
int age = 22
```

<p>When declaring a variable, when writing about the data type in front of the variable name, the data type that C# has is as below.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>Difference</td>
<td>The data form.</td>
<td>The Size (Byte)</td>
<td>The scope</td>
</tr>
<tr>
<td>The right</td>
<td>int</td>
<td>4</td>
<td><span>-2,147,483,648~2,147,483,647 </span></td>
</tr>
<tr>
<td>mistake</td>
<td>float</td>
<td>4</td>
<td>-3.402823e38~3.402823e38</td>
</tr>
<tr>
<td>Message</td>
<td>char</td>
<td>2</td>
<td> </td>
</tr>
<tr>
<td>The letter.</td>
<td>string</td>
<td> </td>
<td> </td>
</tr>
<tr>
<td>Logic</td>
<td>bool</td>
<td>1</td>
<td>true, false</td>
</tr>
<tr>
<td>Objects</td>
<td>object</td>
<td> </td>
<td> </td>
</tr>
<tr>
<td>The right</td>
<td>byte</td>
<td>1</td>
<td>0~255</td>
</tr>
<tr>
<td>The right</td>
<td>sbyte</td>
<td>1</td>
<td>-128~127</td>
</tr>
<tr>
<td>The right</td>
<td>short</td>
<td>2</td>
<td>-32,768~32,767</td>
</tr>
<tr>
<td>The right</td>
<td>ushort</td>
<td>2</td>
<td>0~65,535</td>
</tr>
<tr>
<td>The right</td>
<td>uint</td>
<td>4</td>
<td>0~4,294,967,295 </td>
</tr>
<tr>
<td>The right</td>
<td>long</td>
<td>8</td>
<td>-922,337,203,685,477,508~922,337,203,685,477,507</td>
</tr>
<tr>
<td>The right</td>
<td>ulong</td>
<td>8</td>
<td>0~18,446,744,073,709,551,615</td>
</tr>
<tr>
<td>mistake</td>
<td>double</td>
<td>8</td>
<td>-1.79769313486232e308~1.79769313486232e308 </td>
</tr>
<tr>
<td>mistake</td>
<td>decimal</td>
<td>16</td>
<td>±1.0x10e-28~±7.9x10e28 </td>
</tr>
</tbody>
</table></div>
