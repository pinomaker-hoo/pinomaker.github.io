---
title: "The Five Principles of Good Object-Oriented Design"
description: "The Five Principles of Good Object-Oriented Design by Robert Martin"
pubDate: "2022-08-14T02:37:27+09:00"
category: "B.E/Spring"
tistoryId: 79
---

<blockquote>This post is Kim Jong-un's Spring Core Principles - The Basic Course Rules.<br/>Source and Sauce.<br/>https://www.inflearn.com/course/%EC%8A%A4%ED%94%84%EB%A7%81-%ED%95%B5%EC%8B%AC-%EC%9B%90%EB%A6%AC-%EA%B8%B0%EB%B3%B8%ED%8E%B8</blockquote>

<h3><b>SOLID</b></h3>

<p>The Five Principles of Good Object-Oriented Design by Robert Martin</p>

<ul>
<li><b>SRP</b>The principle of single responsibility (single responsibility)</li>
<li><b>OCP</b>Open/Closed Principle (Open and Closed Principle)</li>
<li><b>LSP</b>The principle of Liskov substitution (Liskov substitution)</li>
<li><b>ISP</b>Interface segregation principle (interface segregation principle)</li>
<li><b>DIP</b>Dependency inversion principle (dependence inversion principle)</li>
</ul>

<h4><b>SRP (single responsibility principle)</b></h4>

<p>A class is a rule that has only one responsibility.</p>

<p>One responsibility can be big, small, and unclean depending on context and situation, but the important criterion is change.</p>

<p>If there is a change, the effect of the breakout is less than one responsibility principle, <span>SRP</span>performed well.<br/><br/></p>

<h4><b>Open/Closed Principle (Open/Closed Principle)</b></h4>

<p>The software element is the rule that the extension is open, but the change must be closed.</p>

<p>Let us use the diversity, separate roles and implementations, and create new implementations and implement new functions.</p>

<p>Even if you use the diversity, <span>OCP</span> There are times when you can’t keep the principles. At that time, it is necessary to create an object and separate assembly, setting-up that connects.</p>

<h4><b>LSP (Liskov substitution principle)</b></h4>

<p>The object of the program is a rule that should be able to change to instances of subtype, without breaking the accuracy of the program.</p>

<p>In diversity, subclasses must comply with all the interface regulations, and as a principle to support diversity, the implementer who implemented the interface needs this principle to believe and use it.</p>

<p>For example, if the car interface’s Excel is a function that goes forward, then implementing it to go back. <span>LSP</span> With breach, even slowly, you have to go forward.</p>

<h4><b>ISP (Interface Segregation Principle)</b></h4>

<p>The principle is that multiple interfaces for a particular client are better than one universal interface.</p>

<p>It is not the car interface, but the driver interface and maintenance interface, not the user client, to be separated into the driver client and the maintenance client.</p>

<p>When separated, the interface itself changes, it does not affect the driver client, and the interface becomes clear.</p>

<h4><b>DIP (Dependency Inversion Principle)</b></h4>

<p>The developer is the principle of depending on abstracting, not relying on implementation.</p>

<p>It is to separate the role and implementation, to rely on the role not implementation, and to rely on the role (interface) that flexibly can change the implementation.</p>
