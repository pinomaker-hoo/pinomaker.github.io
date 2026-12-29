---
title: "[인터넷 통신] IP, TCP/UDP, PORT, DNS"
description: "TCP 패킷 정보 : 출발지 PORT, 도착지 PORT, 전송 제어, 순서, 검증 정보.."
pubDate: "2022-07-19T23:50:24+09:00"
category: "CS/Network"
tistoryId: 65
tags: ["IP", "PORT", "DNS", "tcp", "udp"]
---

<h4>IP (<span>I</span>nternet <span>P</span>rotocol) -&gt; 인터넷 프로토콜</h4>

<ul>
<li>지정한 IP 주소에 데이터 전달</li>
<li>패킷(Packet)이라는 통신 단위로 데이터 전달</li>
<li>패킷의 구성 : 출발 IP 주소, 도착 IP 주소, 데이터</li>
</ul>

<p>IP의 한계</p>

<ul>
<li>비연결성 : 패킷을 받을 대상이 없거나 서비스 불능 상태여도 패킷이 전송 된다.</li>
<li>비신뢰성 : 중간에 패킷이 소실 되거나 순서대로 도착하지 않을 수 있다.</li>
<li>프로그램 구분 : 같은 IP 주소에서 사용하는 서버에서 통신하는 프로그램이 두 개 이상이라면 구분이 안 됨.</li>
</ul>

<hr/>

<h4>TCP (<span>T</span>ransmission <span>C</span>ontrol <span>P</span>rotocol) -&gt; 전송 제어 프로토콜</h4>

<ul>
<li>연결 지향(TCP 3 way handshake) : 연결 후 데이터 전달</li>
<li>데이터 전달 보증 : 패킷이 누락 되었을 경우 확인 가능</li>
<li>순서 보장 : 패킷의 순서대로 전달 가능</li>
<li>신뢰할 수 있는 프로토콜</li>
<li>현재는 대부분 TCP 사용</li>
</ul>

<p>TCP 패킷 정보 : 출발지 PORT, 도착지 PORT, 전송 제어, 순서, 검증 정보.. </p>

<p>TCP 3 way handshake -&gt; 연결 지향</p>

<p><span>SYN : 접속 요청 ACK : 요청 수락</span></p>

<ol>
<li>Client가 Server로 SYN을 보낸다.</li>
<li>Server가 Client로 SYN + ACK를 보낸다.</li>
<li>Client가 Server로 ACK를 보낸다.</li>
<li>데이터 전송</li>
</ol>

<p><span>※ 물리적인 연결이 아닌 가상 연결임.</span></p>

<hr/>

<h4>UDP (<span>U</span>ser <span>D</span>atagram <span>P</span>rotocol) -&gt; 사용자 데이터그램 프로토콜</h4>

<ul>
<li>기능이 거의 없어서 흰 도화지에 비유 된다.</li>
<li>IP에 PORT와 체크섬 정도만 추가된다.</li>
<li>데이터 전달 및 순서가 보장되지 않지만, 단순하고 빠르다.</li>
</ul>

<hr/>

<h4>PORT -&gt; 같은 IP 주소 내에서 프로세스 구분</h4>

<ul>
<li>0 ~ 65535 : 할당 가능</li>
<li>0 ~ 1023 : 잘 알려진 포트로, 사용하지 않는 것이 좋다.</li>
<li>FTP : 20, 21</li>
<li>TELNET : 23</li>
<li>HTTP : 80</li>
<li>HTTPS : 443</li>
</ul>

<hr/>

<h4>DNS (<span>D</span>omain <span>N</span>ame <span>S</span>ystem) -&gt; 도메인 네임 시스템</h4>

<ul>
<li>IP 주소는 변경 될 수도 있고, 기억하기 어려움.</li>
<li>전화번호부와 같은 역할</li>
<li>도메인 명을 IP 주소로 변환</li>
</ul>

<p>DNS Server</p>

<ol>
<li>도메인 명으로 DNS 서버에 요청</li>
<li>IP 주소로 DNS 서버가 응답</li>
<li>응답 받은 IP 주소로 접속</li>
</ol>
