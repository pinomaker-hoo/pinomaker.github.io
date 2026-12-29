---
title: "[Java] 자바의 자료형"
description: "Java의 자료형은 기본형과 참조형 두가지로 구분이 가능하다."
pubDate: "2022-08-14T03:15:17+09:00"
category: "Language/JAVA"
tistoryId: 81
---

<p>Java의 자료형은 기본형과 참조형 두가지로 구분이 가능하다.</p>

<p>기본형은 실제 값을 가지고, 참조형은 어떤 값이 저장되어있는 주소를 값으로 가진다.</p>

<figure class="alignCenter">
        <img alt="[Java] 자바의 자료형 — 이미지 1" decoding="async" loading="lazy" src="/tistory/81/1.png"/>
</figure>

<p>Java의 기본 자료형은 아래의 표와 같다.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>종류</td>
<td>키워드</td>
<td>크기</td>
<td>허용 범위</td>
</tr>
<tr>
<td>논리형</td>
<td>boolean</td>
<td>1 byte</td>
<td>false, true</td>
</tr>
<tr>
<td>문자형</td>
<td>char</td>
<td>2 byte</td>
<td><span>'\u0000' ~ 'uFFFF'<span> </span></span></td>
</tr>
<tr>
<td rowspan="4">정수형</td>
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
<td rowspan="2">실수형</td>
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

<h3><b>상수와 리터럴</b></h3>

<p>상수란 변수와 같이 값을 저장할 수 있는 공간이지만, 한 번 값을 저장하면, 다른 값으로 변경할 수 없다.</p>

<p>사용 방법은 타입 앞에 final을 붙이고, 선언과 동시에 초기화해야한다.</p>

<p>상수의 이름은 모두 대문자로 하고, 여러 단어로 이루어지면 "_"를 사용해 구분한다.</p>

```java
final int MAX_SPEED = 10;
```

<p>리터럴이란 상수에 들어간 값을 의미한다. 상수는 값을 변경할 수 없는 공간이면, 리터럴은 그 공간에 들어간 값을 의미한다.</p>
