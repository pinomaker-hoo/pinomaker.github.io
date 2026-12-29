---
title: "The Java Exception Hierarchy"
description: "Exceptions are largely divided into two types: Checked Exception and Unchecked Exception, and there are errors that do not correspond to the exception.Exceptions include developers who make logic wrong or users transfer the wrong value to get out of normal program flow."
pubDate: "2023-04-23T13:49:09+09:00"
category: "Language/JAVA"
tistoryId: 143
---

<blockquote>Kim Jong-un Spring DB Access 1 - Exceptional Treatment Part.</blockquote>

<figure class="alignCenter">
        <img alt="" decoding="async" height="452" loading="lazy" src="/tistory/143/1.png" width="600"/>
    <figcaption>Source: https://kdhyo98.tistory.com/30</figcaption>
</figure>

<h3><b>Exception or exception?</b></h3>

<p> Exceptions are divided into two types. There are Checked Exception and Unchecked Exception and Unchecked Error. Exceptions are the actions that developers mistaken logic or a user transferred the wrong value to get out of normal program flow.</p>

<p> The ordinary developers predict circumstances where exceptions may come out.</p>

<p> Errors may occur in the hardware, and you do not need to prevent them from predicting and anticipating an unusual act that occurs at the system level, such as if you have a completely wrong logic.</p>

<p> Exceptions are one object, and all the top parents are ‘object’ as the top parents of exceptions are also Object. If the above exception is taken as 'catch', it will be taken together to that sub-exception, in the application, if you take the 'Throwable' exception, you will get from the Exception for the Error exception.</p>

<p> Exceptions to check out. Exception and its sub-exception are all check-outs that the compiler checks, but among them RuntimeException is an exception. So RuntimeException and all of its children are unChecked Exception. It is often called “exception”.</p>

<figure class="alignCenter">
        <img alt="Exceptional layers in Java — Image 2" decoding="async" loading="lazy" src="/tistory/143/2.png"/>
</figure>

<h3><b>Exception and Exception.</b></h3>

<p> Exceptions can be thrown or processed. For example, a exception has occurred in the Repository, as shown above, but this exception is not processed in the Repository, it is transferred to the Service class and processed in the Service. This is the way to deal with the exception, the exception, and the transfer of the exception to other classes.</p>

<p>If the exception is taken as a catch, the exception can be treated, all sub layers of the exception can be taken, and if the exception is thrown as a 'throws', all sub layers will be thrown.</p>
