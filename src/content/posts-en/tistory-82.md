---
title: "Number Systems, Part 1"
description: "The computer Enics, developed in 1946, was designed to use the 10 methods that are familiar with humans, but the electrical circuit had a limit to unstable voltage, dividing the voltage into 10 stages."
pubDate: "2022-08-14T03:48:56+09:00"
category: "CS/자료구조"
tistoryId: 82
---

<h3><b>2 The Law and 10 The Law</b></h3>

<p>We use 10 rules in our daily lives. The computer Enics, developed in 1946, was designed to use the people's familiar 10 methods, but the electrical circuits had a limit to unstable voltage and dividing the voltage into 10 stages.</p>

<p>So, the 1950s Edbock was developed in just two stages, when electricity flows 1, when electricity doesn’t flows, and it was very successful, so far most computers are using the method of double.</p>

<figure class="alignCenter">
        <img alt="[CS] Let’s learn about the law (1) — image 1" decoding="async" height="267" loading="lazy" src="/tistory/82/1.jpg" width="400"/>
</figure>

<p>We seemed to save a value in a variable as a 10th number, but in fact the computer does not know more than 2nd number, and it changes to 2nd number.<br/>If you save 22 in age, then it is actually a double number of 11001.</p>

<figure class="alignCenter">
        <img alt="[CS] Let’s learn about the law (1) — image 2" decoding="async" height="161" loading="lazy" src="/tistory/82/2.png" width="500"/>
</figure>

<p>The number 2 requires more points than the number 10 to express data with 0 and 1, but the number 10 can be fully expressed, and it can also be calculated.</p>

<h3><b>byte and byte.</b></h3>

<p>One bit is the minimum unit that a computer can save the value.<br/>But the bit is too small, so it connects one bit eight to be defined as a byte and uses it as the basic unit of data.</p>

<figure class="alignCenter">
        <img alt="[CS] Let’s learn about the law (1) — image 3" decoding="async" height="224" loading="lazy" src="/tistory/82/3.png" width="500"/>
</figure>

<h3><b>The Word (Word)</b></h3>

<p>There is a word unit not bit and byte.<br/>Word means the size of data that CPU can process at once, and the size of word varies depending on the performance of CPU.<br/>In a 32-bit CPU, 1 word is 32-bit (4 bytes), and in a 64-bit CPU, 1 word is 64-bit (8 bytes).</p>

<h3><b>8 Law and 16 Law.</b></h3>

<p>The 2nd law has a disadvantage that the number of points is very long to express the values as 0 and 1, using 8th law and 16th law.<br/>The 8th number can represent the 2nd number 3 points, the 16th number can represent the 2nd number 4 points each in one place, so the score is shorter and addictive, and the conversion method between each other is very simple.</p>

<figure class="alignCenter">
        <img alt="[CS] Let’s learn about the law (1) — image 4" decoding="async" loading="lazy" src="/tistory/82/4.png"/>
</figure>

<h3><b>2nd number -&gt; 8th number, 16th number conversion</b></h3>

<p>From 2 to 8 the number is changed from the back seat, with 3 points divided into the corresponding number of 8.<br/>From 2 to 16 the number is divided by 4 not 3 and changed to 16 that corresponds.</p>

<figure class="alignCenter">
        <img alt="[CS] Let’s learn about the law (1) — image 5" decoding="async" height="159" loading="lazy" src="/tistory/82/5.png" width="600"/>
</figure>

<h3><b>Conversion of truth and error.</b></h3>

<h4><b>1. 10 – “Nine”</b></h4>

<p>10 You shall divide the number in the same number, and the part and the rest must be repeated from below to the end, and from below to above according to order.</p>

<figure class="alignCenter">
        <img alt="[CS] Let’s learn about the law (1) — image 6" decoding="async" height="331" loading="lazy" src="/tistory/82/6.png" width="600"/>
</figure>

<h4><b>2. Number = 10</b></h4>

<p>Add the value of each unit to the number of places.<br/>The example below is the process of converting 2D 1011 to 10D.</p>

<figure class="alignCenter">
        <img alt="[CS] Let’s learn about the law (1) — image 7" decoding="async" loading="lazy" src="/tistory/82/7.png"/>
</figure>
