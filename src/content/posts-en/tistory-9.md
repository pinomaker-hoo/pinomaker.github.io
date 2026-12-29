---
title: "Types of JSP Tags"
description: "JSP is the short term of J ava S erver P age, which allows you to write a Java code in HTML documents."
pubDate: "2022-04-18T11:51:38+09:00"
category: "B.E/JSP"
tistoryId: 9
---

<h3>The JSP?</h3>

<p>JSP is <span>J</span>ava <span>S</span>erver <span>P</span>You can write a Java code in the HTML document.</p>

<p>JSP is converted from JSP Container to Servlet File and HTML file.</p>

<h3>Use of JSP</h3>

<p>JSP can be written using three types of tags in the JSP file.</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>Script Tag</td>
<td>Basic steps include how to include the Java code</td>
</tr>
<tr>
<td>Action Tag</td>
<td>Intermediate Stage, including how to separate web server programming and design such as Javavins</td>
</tr>
<tr>
<td>Custom Tag</td>
<td>Advanced steps, more convenient coding self-defined tags available</td>
</tr>
</tbody>
</table></div>

<h3>Script Tag</h3>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>Type</td>
<td>Tagged forms</td>
<td>Use of Dharma</td>
</tr>
<tr>
<td>Instructions</td>
<td>&lt;%@ %&gt;</td>
<td>Properties of the JSP page</td>
</tr>
<tr>
<td>Declaration</td>
<td>&lt;%! %&gt;</td>
<td>Variable Declaration and Method Definition</td>
</tr>
<tr>
<td>expressions</td>
<td>&lt;%= %&gt;</td>
<td>variable, calculation, function call results <br/>In the form of text.</td>
</tr>
<tr>
<td>Screenshots</td>
<td>&lt;% %&gt;</td>
<td>Create the Java Code.</td>
</tr>
<tr>
<td>Commentary</td>
<td>&lt;%-- --%&gt;</td>
<td>Commentary </td>
</tr>
</tbody>
</table></div>

<p>Screenshots</p>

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

<p>Changed</p>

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

<p>Declaration</p>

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
