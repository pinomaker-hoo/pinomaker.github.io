---
title: "[CS] 진법에 대해 알아보자(1)"
description: "우리는 일상생활에서 주로 10진법을 사용한다. 1946년에 개발된 컴퓨터 에니악은 사람에게 익숙한 10진법을 사용하도록 설계되었지만, 전기 회로는 전압이 불안정하여 전압을 10단계로 나누어 처리하는 데 한계가 있었다."
pubDate: "2022-08-14T03:48:56+09:00"
category: "CS/자료구조"
tistoryId: 82
---

<h3><b>2진법과 10진법</b></h3>

<p>우리는 일상생활에서 주로 10진법을 사용한다. 1946년에 개발된 컴퓨터 에니악은 사람에게 익숙한 10진법을 사용하도록 설계되었지만, 전기 회로는 전압이 불안정하여 전압을 10단계로 나누어 처리하는 데 한계가 있었다.</p>

<p>그래서 1950년에 개발된 에드박은 단 두가지 단계, 전기가 흐르면 1, 전기가 흐르지 않으면 0으로만 동작하도록 설계되었고 매우 성공적이었기에, 지금까지 대부분의 컴퓨터는 2진법을 사용한다.</p>

<figure class="alignCenter">
        <img alt="[CS] 진법에 대해 알아보자(1) — 이미지 1" decoding="async" height="267" loading="lazy" src="/tistory/82/1.jpg" width="400"/>
</figure>

<p>우리는 변수에 값을 저장하면 10진수로 저장되는 것처럼 보았지만, 실제로 컴퓨터는 2진수 밖에 모르기에, 2진수로 바뀌어 저장하게 된다.<br/>따라서 age에 22를 저장하면 실제로는 2진수인 11001로 저장이 되는 것이다.</p>

<figure class="alignCenter">
        <img alt="[CS] 진법에 대해 알아보자(1) — 이미지 2" decoding="async" height="161" loading="lazy" src="/tistory/82/2.png" width="500"/>
</figure>

<p>2진수는 0과 1로만 데이터를 표현하기에 10진수보다 많은 자리수를 필요로 하지만, 10진수를 온전하게 표현 할 수 있고, 연산도 할 수 있다.</p>

<h3><b>비트(bit)와 바이트(byte)</b></h3>

<p>한 자리의 2진수를 비트라고 하며, 1 비트는 컴퓨터가 값을 저장할 수 있는 최소단위다.<br/>하지만 비트는 너무 작은 단위이기에 1 비트 8개를 묶어서 바이트로 정의해 데이터의 기본 단위로 사용한다.</p>

<figure class="alignCenter">
        <img alt="[CS] 진법에 대해 알아보자(1) — 이미지 3" decoding="async" height="224" loading="lazy" src="/tistory/82/3.png" width="500"/>
</figure>

<h3><b>워드(word)</b></h3>

<p>비트와 바이트가 아닌 워드(word)라는 단위가 있다.<br/>워드는 CPU가 한 번에 처리할 수 있는 데이터의 크기를 의미하며, 워드의 크기는 CPU의 성능에 따라 달라진다.<br/>32비트 CPU에서 1 워드는 32 비트(4 바이트)이고, 64 비트 CPU에서 1 워드는 64 비트(8 바이트)이다.</p>

<h3><b>8진법과 16진법</b></h3>

<p>2진법은 0과 1로 값을 표현하기에 자리수가 매우 길어진다는 단점이 있기에, 8진법과 16진법을 사용한다.<br/>8진수는 2진수 3자리를, 16진수는 2진수 4자리를 각각 한 자리로 표현할 수 있기에, 자리수가 짧아져서 가독성이 좋고, 서로 간의 변환 방법도 매우 간단하다.</p>

<figure class="alignCenter">
        <img alt="[CS] 진법에 대해 알아보자(1) — 이미지 4" decoding="async" loading="lazy" src="/tistory/82/4.png"/>
</figure>

<h3><b>2진수 -&gt; 8진수, 16진수 변환</b></h3>

<p>2진수에서 8진수는 뒷자리부터, 3자리씩 끊어서 해당 되는 8진수로 변경한다.<br/>2진수에서 16진수는 3자리가 아닌 4자리씩 끊어서 해당 되는 16진수로 변경한다.</p>

<figure class="alignCenter">
        <img alt="[CS] 진법에 대해 알아보자(1) — 이미지 5" decoding="async" height="159" loading="lazy" src="/tistory/82/5.png" width="600"/>
</figure>

<h3><b>정수와 실수의 진법 변환</b></h3>

<h4><b>1. 10진수 -&gt; N진수</b></h4>

<p>10진수를 해당 진수로 나누고, 몫과 나머지는 아래부터 끝까지 반복하고 아래부터 위까지 순서대로 적으면 된다.</p>

<figure class="alignCenter">
        <img alt="[CS] 진법에 대해 알아보자(1) — 이미지 6" decoding="async" height="331" loading="lazy" src="/tistory/82/6.png" width="600"/>
</figure>

<h4><b>2. N진수 -&gt; 10진수</b></h4>

<p>각 자리의 수에 해당 단위의 값을 곱해서 모두 더한다.<br/>아래의 예시는 2진수 1011를 10진수로 변환하는 과정이다.</p>

<figure class="alignCenter">
        <img alt="[CS] 진법에 대해 알아보자(1) — 이미지 7" decoding="async" loading="lazy" src="/tistory/82/7.png"/>
</figure>
