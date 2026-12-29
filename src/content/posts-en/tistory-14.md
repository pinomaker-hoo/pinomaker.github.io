---
title: "JSP Implicit Objects"
description: "Use the request form data."
pubDate: "2022-04-24T10:47:46+09:00"
category: "B.E/JSP"
tistoryId: 14
---

<h3>Type of object.</h3>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>Inbounded objects</td>
<td>The package.</td>
<td>Class Name</td>
<td>Use of Dharma</td>
</tr>
<tr>
<td>request</td>
<td>javax.servlet.http</td>
<td>&lt;&lt;interface&gt;&gt;<br/>HttpServletRequest</td>
<td>Processing form information according to request.</td>
</tr>
<tr>
<td>response</td>
<td>javax.servlet.http</td>
<td>&lt;&lt;interface&gt;&gt;<br/>HttpServletResponse</td>
<td>Response to the request.</td>
</tr>
<tr>
<td>session</td>
<td>javax.servlet.http</td>
<td>&lt;&lt;interface&gt;&gt;<br/>HttpSession</td>
<td>Session Information Processing</td>
</tr>
<tr>
<td>application</td>
<td>javax.servlet</td>
<td>&lt;&lt;interface&gt;&gt;<br/>ServletContext</td>
<td>Web Application Information Processing</td>
</tr>
<tr>
<td>config</td>
<td>javax.servlet</td>
<td>&lt;&lt;interface&gt;&gt;<br/>ServletConfig</td>
<td>Current JSP page environment processing</td>
</tr>
<tr>
<td>exception</td>
<td>java.lang</td>
<td>&lt;&lt;interface&gt;&gt;<br/>Throwable</td>
<td>Exceptions for treatment.</td>
</tr>
<tr>
<td>page</td>
<td>java.lang</td>
<td>&lt;&lt;interface&gt;&gt;<br/>Object</td>
<td>Currently on the JSP page <br/>Class Information</td>
</tr>
<tr>
<td>pageContext</td>
<td>javax.servlet.jsp</td>
<td>&lt;&lt;interface&gt;&gt;<br/>PageContext</td>
<td>Currently on the JSP page <br/>Page Context</td>
</tr>
<tr>
<td>out</td>
<td>javax.servlet.jsp</td>
<td>&lt;&lt;interface&gt;&gt;<br/>JspWriter</td>
<td>Stream output.</td>
</tr>
</tbody>
</table></div>

<h3>Request of the object</h3>

<p>Type of Method</p>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>Return of value.</td>
<td>Method</td>
<td>Use of Dharma</td>
</tr>
<tr>
<td>void</td>
<td>setCharacterEncoding(String env)</td>
<td>Apply the encoding method according to the request page</td>
</tr>
<tr>
<td>String</td>
<td>getParameter(String name)</td>
<td>Return the request factor value, otherwise null.</td>
</tr>
<tr>
<td>String[]</td>
<td>getParameterValues(String name)</td>
<td>Return the request value of the name to the string order.</td>
</tr>
<tr>
<td>Enumeration</td>
<td>getParameterNames()</td>
<td>Return the name of each person to Enumeration</td>
</tr>
<tr>
<td>String</td>
<td>getProtocol()</td>
<td>Return of the Protocol.</td>
</tr>
<tr>
<td>String</td>
<td>getRemoteAddr</td>
<td>Return the IP address of the client</td>
</tr>
<tr>
<td>String </td>
<td>getRemoteHost()</td>
<td>Return the host name of the client.</td>
</tr>
<tr>
<td>String</td>
<td>getServerName()</td>
<td>Return the host name of the requested server.</td>
</tr>
<tr>
<td>String</td>
<td>getServerPort()</td>
<td>Return the requested server port number.</td>
</tr>
</tbody>
</table></div>

<p>Use the request form data.</p>

```java
String name = request.getParameter("name");
```

<h3>Reaction of the object.</h3>
