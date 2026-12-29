---
title: "[JSP] 태그의 종류"
description: "JSP는 J ava S erver P age의 약자로 HTML 문서 안에 JAVA 코드를 작성할 수 있다."
pubDate: "2022-04-18T11:51:38+09:00"
category: "B.E/JSP"
tistoryId: 9
---

<h3>JSP란?</h3>

<p>JSP는 <span>J</span>ava <span>S</span>erver <span>P</span>age의 약자로 HTML 문서 안에 JAVA 코드를 작성할 수 있다.</p>

<p>JSP는 JSP Container에서 Servlet File로, HTML 파일로 변환이 된다.</p>

<h3>JSP 사용법</h3>

<p>JSP는 JSP 파일에 3가지 종류의 태그를 이용하여 작성할 수 있다.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>Script Tag</td>
<td>기본적인 단계, 자바 코드를 포함 시키는 방법이 포함</td>
</tr>
<tr>
<td>Action Tag</td>
<td>중급 단계, 자바빈즈와 같은 웹서버 프로그래밍과 디자인을 분리시키는 방법이 포함</td>
</tr>
<tr>
<td>Custom Tag</td>
<td>고급 단계, 보다 편리한 코딩을 위하 자체적으로 정의한 태그 이용 가능</td>
</tr>
</tbody>
</table></div>

<h3>Script Tag</h3>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>종류</td>
<td>태그 형식</td>
<td>사용 용도</td>
</tr>
<tr>
<td>지시어</td>
<td>&lt;%@ %&gt;</td>
<td>JSP 페이지의 속성 지정</td>
</tr>
<tr>
<td>선언</td>
<td>&lt;%! %&gt;</td>
<td>소속 변수 선언 및 메소드 정의</td>
</tr>
<tr>
<td>표현식</td>
<td>&lt;%= %&gt;</td>
<td>변수, 계산식, 함수 호출 결과를 <br/>문자열 형태로 출력</td>
</tr>
<tr>
<td>스크립트릿</td>
<td>&lt;% %&gt;</td>
<td>자바 코드 작성</td>
</tr>
<tr>
<td>주석</td>
<td>&lt;%-- --%&gt;</td>
<td>주석 </td>
</tr>
</tbody>
</table></div>

<p>스크립트릿</p>

```html
<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<html>
<head>
    <title>Title</title>
</head>
<body>
    <% int i = 24;%>
    <% 
      out.println("하루는" + i + "시간 입니다");
      out.println("하루는" + i*60 + "분 입니다");
    %>
</body>
</html>
```

<p>변수</p>

```html
<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<html>
<head>
    <title>Title</title>
</head>
<body>
	<% String name = "pino"%>
    <%= pino %>
</body>
</html>
```

<p>선언</p>

```html
<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<html>
<head>
    <title>Title</title>
</head>
<body>
	<%! String age = 19; %>
    <%! 
    	public int getPlus(int a, int b){
        	return a + b;
        }
    %>
</body>
</html>
```
