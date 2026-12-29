---
title: "[인터넷 통신] URI"
description: "URI는 URL과 URN을 모두 포함하지만 주로 URN은 사용이 되지 않는다."
pubDate: "2022-07-20T00:08:22+09:00"
category: "CS/Network"
tistoryId: 66
---

<h4>URI (<span>U</span>niform <span>R</span>esource <span>I</span>dentifier) </h4>

<ul>
<li><span>U</span>niform : 리소스 식별하는 통일된 방식</li>
<li><span>R</span>esource : 자원, URI로 식별 가능한 모든 것</li>
<li><span>I</span>dentifier : 다른 항모과 구분하는 데 필요한 정보</li>
</ul>

<p>URI는 URL과 URN을 모두 포함하지만 주로 URN은 사용이 되지 않는다.</p>

<p>URN (<span>U</span><span>niform<span> </span></span><span>R</span><span>esource<span> </span></span><span>N</span><span>ame) :<span> </span></span>리소스에 이름을 부여한다.</p>

<p>URL (<span>U</span>niform <span>R</span>esource <span>L</span>ocator) : 리소스가 있는 위치를 지정한다.</p>

<ul>
<li>프로토콜(https)</li>
<li>호스트명(www.google.com)</li>
<li>포트 번호(443)</li>
<li>패스(/search)</li>
<li>쿼리 파라미터</li>
</ul>

<p><span>예시</span></p>

```bash
# 구조
scheme://[userinfo@]host[:port][/path][?query][#fragment]

# 예시
https://www.google.com:443/search?q=hello&hl=ko
```
