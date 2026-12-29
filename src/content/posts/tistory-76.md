---
title: "[HTTP] HTTP 상태 코드"
description: "클라이언트가 보낸 요청의 처리 상태를 응답에서 알려주는 기능으로 크게 5가지로 구분된다."
pubDate: "2022-08-12T22:34:35+09:00"
category: "CS/Network"
tistoryId: 76
---

<h3>HTTP 상태 코드</h3>

<p>클라이언트가 보낸 요청의 처리 상태를 응답에서 알려주는 기능으로 크게 5가지로 구분된다.</p>

<ul>
<li>1XX (Informational) : 요청이 수신되어 처리 중</li>
<li>2XX (Successful) : 요청 정상 처리</li>
<li>3XX (Redirection) : 요청을 완료하려면 추가 행동이 필요</li>
<li>4XX (Client  ERROR) : 클라이언트 오류, 잘못된 문법등으로 서버가 기능을 수행 할 수 없다.</li>
<li>5XX (Server ERROR) : 서버 오류, 서버가 정상 요청을 처리하지 못 함.</li>
</ul>

<h4>2XX (Successful)</h4>

<p>클라이언트의 요청을 성공적으로 처리</p>

<ul>
<li>200 : 요청 성공</li>
<li>201  : 요청이 성공하여, 새로운 리소스가 생성됨</li>
<li>202 : 요청이 접수는 되었지만,처리가 되지 않았다.</li>
<li>204 : 서버가 요청을 성공적으로 수행 했으나, 본문에 보낼 데이터가 없음.</li>
</ul>

<h4>3XX (Redirection)</h4>

<p>요청을 완료하기 위해 유저의 추가 조치가 필요</p>

<h4>4XX (Client  ERROR)</h4>

<p>클라이언트 오류</p>

<ul>
<li>400 (Bad Request)  : 클라이언트가 잘못된 요청을 해서 서버가 요청을 처리할 수 없음.</li>
<li>401 (Unauthorized) : 클라이언트가 해당 리소스에 대한 인증이 필요함.</li>
<li>403 (Forbidden) : 서버가 요청을 이해 했지만, 승인을 거부함.</li>
<li>404 (Not Found) : 요청 리소스를 찾을 수 없음.</li>
</ul>

<h4>5XX(Server ERROR)</h4>

<p>서버 오류</p>

<ul>
<li>500 (Internal Server ERR) : 서버 문제로 오류, 애매하면 500 오류 발생 처리</li>
<li>503 (Service Unavailable) : 서비스 이용 불가</li>
</ul>
