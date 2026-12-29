---
title: "[JSP] 내장 객체의 종류"
description: "request를 이용한 Form Data 받기"
pubDate: "2022-04-24T10:47:46+09:00"
category: "B.E/JSP"
tistoryId: 14
---

<h3>내장 객체의 종류</h3>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>내장 객체</td>
<td>소속 패키지</td>
<td>클래스 이름</td>
<td>사용 용도</td>
</tr>
<tr>
<td>request</td>
<td>javax.servlet.http</td>
<td>&lt;&lt;interface&gt;&gt;<br/>HttpServletRequest</td>
<td>요청에 따른 폼 양식 정보 처리</td>
</tr>
<tr>
<td>response</td>
<td>javax.servlet.http</td>
<td>&lt;&lt;interface&gt;&gt;<br/>HttpServletResponse</td>
<td>요청에 대한 응답 처리</td>
</tr>
<tr>
<td>session</td>
<td>javax.servlet.http</td>
<td>&lt;&lt;interface&gt;&gt;<br/>HttpSession</td>
<td>세션 정보 처리</td>
</tr>
<tr>
<td>application</td>
<td>javax.servlet</td>
<td>&lt;&lt;interface&gt;&gt;<br/>ServletContext</td>
<td>웹 애플리케이션 정보 처리</td>
</tr>
<tr>
<td>config</td>
<td>javax.servlet</td>
<td>&lt;&lt;interface&gt;&gt;<br/>ServletConfig</td>
<td>현 JSP 페이지 환경 처리</td>
</tr>
<tr>
<td>exception</td>
<td>java.lang</td>
<td>&lt;&lt;interface&gt;&gt;<br/>Throwable</td>
<td>예외처리를 위한 객체</td>
</tr>
<tr>
<td>page</td>
<td>java.lang</td>
<td>&lt;&lt;interface&gt;&gt;<br/>Object</td>
<td>현재 JSP 페이지에 대한 <br/>클래스 정보</td>
</tr>
<tr>
<td>pageContext</td>
<td>javax.servlet.jsp</td>
<td>&lt;&lt;interface&gt;&gt;<br/>PageContext</td>
<td>현재 JSP 페이지에 대한 <br/>페이지 컨텍스트</td>
</tr>
<tr>
<td>out</td>
<td>javax.servlet.jsp</td>
<td>&lt;&lt;interface&gt;&gt;<br/>JspWriter</td>
<td>출력 스트림</td>
</tr>
</tbody>
</table></div>

<h3>내장 객체 request</h3>

<p>메소드 종류</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>반환 값</td>
<td>메소드</td>
<td>사용 용도</td>
</tr>
<tr>
<td>void</td>
<td>setCharacterEncoding(String env)</td>
<td>요청 페이지에 따른 인코딩 방법 적용</td>
</tr>
<tr>
<td>String</td>
<td>getParameter(String name)</td>
<td>name의 요청 인자 값을 반환, 없으면 null</td>
</tr>
<tr>
<td>String[]</td>
<td>getParameterValues(String name)</td>
<td>name의 요청 인자 값을 문자열 배열로 반환</td>
</tr>
<tr>
<td>Enumeration</td>
<td>getParameterNames()</td>
<td>모든 인자의 이름을 Enumeration으로 반환</td>
</tr>
<tr>
<td>String</td>
<td>getProtocol()</td>
<td>사용 중인 프로토콜 반환</td>
</tr>
<tr>
<td>String</td>
<td>getRemoteAddr</td>
<td>클라이언트의 IP 주소 반환</td>
</tr>
<tr>
<td>String </td>
<td>getRemoteHost()</td>
<td>클라이언트의 호스트 이름 반환</td>
</tr>
<tr>
<td>String</td>
<td>getServerName()</td>
<td>요청된 서버의 호스트 이름을 반환</td>
</tr>
<tr>
<td>String</td>
<td>getServerPort()</td>
<td>요청된 서버의 포트 번호를 반환</td>
</tr>
</tbody>
</table></div>

<p>request를 이용한 Form Data 받기</p>

```java
String name = request.getParameter("name");
```

<h3>내장 객체 response</h3>
