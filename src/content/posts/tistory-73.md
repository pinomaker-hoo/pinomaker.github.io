---
title: "[Http] HTTP에 대해서 알아보자."
description: "H yper T ext T ransfer P rotocol"
pubDate: "2022-08-10T10:33:52+09:00"
category: "CS/Network"
tistoryId: 73
---

<h3>HTTP</h3>

<p><b>H</b>yper<b>T</b>ext <b>T</b>ransfer <b>P</b>rotocol</p>

<h4>HTTP의 특징</h4>

<ul>
<li>클라이언트 서버 구조</li>
<li>무상태 프로토콜(Stateless), 비연결성</li>
<li>HTTP 메세지</li>
<li>단순함, 확장 가능</li>
</ul>

<h4>HTTP 버전</h4>

<ul>
<li>HTTP/1.1 : TCP -&gt; 주로 해당 버전 사용</li>
<li>HTTP/2 : TCP</li>
<li>HTTP/3 : UDP</li>
</ul>

<h4>1. 클라이언트와 서버 구조</h4>

<p>클라이언트와 서버는 요청(Request)과 응답(Response)을 주고 받는다.</p>

<p>클라이언트는 요청을 보내고 응답을 대기하며, 서버는 요청에 대한 결과를 만들어서 응답한다.</p>

<figure class="alignCenter">
        <img alt="[Http] HTTP에 대해서 알아보자. — 이미지 1" decoding="async" height="211" loading="lazy" src="/tistory/73/1.png" width="500"/>
</figure>

<h4>2. 무상태 프로토콜(Stateless)</h4>

<p>서버가 클라이언트의 상태를 보존하지 않기에, 서버 확장성이 높지만, 클라이언트가 지속적으로 추가 데이터를 전송해야한다.</p>

<h4>3. 비연결성</h4>

<p>HTTP는 연결을 유지하지 않는 모델로, 서버 자원을 매우 효율적으로 사용이 가능하다.</p>

<p>하지만 TCP/IP 연결을 해야하기에, 3 Way HandShake 시간이 추가되고, 많은 자원이 함께 다운로드 된다는 한계가 있지만 HTTP 지속 연결로 해결 할 수 있다.</p>

<h4>4. HTTP 메세지</h4>

<p>HTTP에 담기는 메세지로, 시작 라인, 요청 헤더, 공백라인, 본문으로 구성된다.</p>

<p>시작 라인에는 요청 메세지는 [메소드, 요청 대상, HTTP 버전]이 담겨지며, 응답 메세지에는 [버전, 상태코드, 이유 문구]가 담겨진다.</p>

<p>헤더에는 HTTP 전송에 필요한 모든 부가 정보가 담겨진다.</p>

<p>바디에는 요청과 응답에 필요한 데이터가 담겨진다.</p>

<figure class="alignCenter">
        <img alt="[Http] HTTP에 대해서 알아보자. — 이미지 2" decoding="async" height="311" loading="lazy" src="/tistory/73/2.png" width="500"/>
</figure>
