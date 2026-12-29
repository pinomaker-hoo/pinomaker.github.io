---
title: "[JAVA] 식별자"
description: "식별자란 JAVA에서 클래스, 변수, 메소드 등에 붙이는 이름을 말하며, 다음 규칙이 준수 되어야한다."
pubDate: "2022-04-19T21:56:32+09:00"
category: "Language/JAVA"
tistoryId: 10
---

<h3>식별자</h3>

<p>식별자란 JAVA에서 클래스, 변수, 메소드 등에 붙이는 이름을 말하며, 다음 규칙이 준수 되어야한다.</p>

<ul>
<li>특수 문자와 공백은 식별자로 사용이 불가능하다.</li>
<li>특수 문자 중 " _ ", " $ "는 예외로 사용이 가능하다.</li>
<li>if, while 등 JAVA의 키워드는 식별자로 사용할 수 없다.</li>
<li>식별자의 첫번째 문자는 숫자는 사용할 수 없다.</li>
<li>대소문자를 구별한다.</li>
</ul>

<hr/>

<h3>키워드</h3>

<p>키워드란 JAVA에서 이미 그 용도가 정해진 것으로, 예약어라고 불리기도 한다.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>abstract</td>
<td>case</td>
<td>continue</td>
<td>enum</td>
<td>for</td>
<td>if</td>
<td>goto</td>
<td>implements</td>
<td>import</td>
<td>instanceof</td>
</tr>
<tr>
<td>assert</td>
<td>catch</td>
<td>default</td>
<td>extends</td>
<td>int</td>
<td>interface</td>
<td>long</td>
<td>native</td>
<td>new</td>
<td>package</td>
</tr>
<tr>
<td>boolean</td>
<td>char</td>
<td>do</td>
<td>final</td>
<td>private</td>
<td>protected</td>
<td>public</td>
<td>return</td>
<td>short</td>
<td>static</td>
</tr>
<tr>
<td>break</td>
<td>class</td>
<td>double</td>
<td>finally</td>
<td>strictfp</td>
<td>super</td>
<td>switch</td>
<td>synchronized</td>
<td>this</td>
<td>throw</td>
</tr>
<tr>
<td>byte</td>
<td>const</td>
<td>else</td>
<td>float</td>
<td>throws</td>
<td>transient</td>
<td>void</td>
<td>try</td>
<td>volatile</td>
<td>while</td>
</tr>
</tbody>
</table></div>

<hr/>

<h3>좋은 이름 붙이는 것</h3>

<p>클래스, 변수 등에 좋은 이름을 붙이는 것은 개발자의 좋은 덕목이다.</p>

<ol>
<li>목적에 맞는 이름 붙이기. -&gt; 값을 더하는 메소드의 이름은 sum</li>
<li>클래스 이름의 첫 문자는 대문자 시작</li>
<li>변수, 메소드 이름의 첫 문자는 소문자 시작</li>
<li>상수 이름은 대문자 표기</li>
</ol>
