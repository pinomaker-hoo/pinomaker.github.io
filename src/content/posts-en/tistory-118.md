---
title: "Getting Started with MyBatis in Spring"
description: "This time, in the Mas Foreign War I belong to, when I received a foreign project, I will use Spring + MyBatis to develop and learn about MyBatis."
pubDate: "2022-11-10T18:18:12+09:00"
category: "B.E/Spring"
tistoryId: 118
tags: ["spring", "java", "orm", "myBatis", "Mapper"]
---

<blockquote>Note: https://jung-story.tistory.com/121</blockquote>

<figure class="alignCenter">
        <img alt="[Spring] Let&#x27;s learn about MyBatis. — Image 1" decoding="async" loading="lazy" src="/tistory/118/1.jpg"/>
</figure>

<p>This time, in the Mas Foreign War I belong to, when I received a foreign project, I will use Spring + MyBatis to develop and learn about MyBatis.</p>

<h3><b>The MyBatis?</b></h3>

<p>It is a framework that makes it easy to do ORM using the object-oriented language Java.<br/>Capsule the task of accessing the database through JDBC, support general SQL queries and storage pro-cover and advanced maping, and remove duplication of all JDBC codes and parameters.<br/><br/>MyBatis has the advantage of configuring a SQL query in the program into one configure file to separate code and SQL, and in this project it creates and separates a query in a XML file.</p>

<h4><b>Benefits of MyBatis</b></h4>

<ul>
<li>MyBatis is strong in complex quarries or dynamic quarries.</li>
<li>The separation of program code and SQL query points improves code simplicity and maintenance.</li>
<li>It is possible in various programming languages.</li>
</ul>

<h4><b>Disadvantages of MyBatis</b></h4>

<ul>
<li>A similar quarter is written.</li>
<li>When the scheme (Model) changes, you need to modify SQL query directly.</li>
<li>If you change the database, logic must also be changed.</li>
</ul>

<h3><b>The Rescue of MyBatis</b></h3>

<figure class="alignCenter">
        <img alt="Let’s learn about MyBatis. — Image 2" decoding="async" loading="lazy" src="/tistory/118/2.jpg"/>
</figure>

<h3><b>The components of Mybatis</b></h3>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>Components / Configuration files</td>
<td colspan="2">Explanation</td>
</tr>
<tr>
<td><span>MyBatis </span><span><br/></span><span>configuration file</span></td>
<td colspan="2">As a XML file with MyBatis settings, information about DB and maping files' route, task settings etc. are included, and when used with Spring you do not need to specify DB information or maping files' route but it is necessary when changing or expanding myBatis default settings.</td>
</tr>
<tr>
<td><span>SqlSessionFactoryBuilder</span><span><br/></span><span><br/></span></td>
<td colspan="2">As a component of SqlSesstionFactory that reads and generates MyBatis’s configuration files, when used with Spring, it is not processed directly in the Application Class.</td>
</tr>
<tr>
<td><span>SqlSessionFactory</span></td>
<td colspan="2">As a component that generates SqlSession, as well as SqlSesstionFactory, Spring and it are not processed directly in the Application Class.</td>
</tr>
<tr>
<td><span>SqlSession</span></td>
<td colspan="2">As a component that runs SQL and provides API for transaction control, MyBatis is the most important component in which you can access DB, and when using Spring, it does not process directly in the Application Class.</td>
</tr>
<tr>
<td><span>Mapper interface</span></td>
<td colspan="2">As an interface that calls the defined SQL query in a maping file, MyBatis can only create and use an interface to automatically generate implementation classes for the Mapper interface.</td>
</tr>
<tr>
<td>Mapping file</td>
<td colspan="2">It is a XML file that describes the settings of SQL and O/R mapping and makes queries complete.</td>
</tr>
</tbody>
</table></div>

<h3><b>Rules of Mybatis.</b></h3>

<figure class="alignCenter">
        <img alt="[Spring] Let’s learn about MyBatis. — Image 3" decoding="async" loading="lazy" src="/tistory/118/3.png"/>
</figure>

<h4><b>The (1) to (3) processes are the processes that are performed when the program begins.</b></h4>

<p>(1) requires the application to build SqlSesstionFactory for SqlSesstioFactoryBuilder,<br/><br/>(2) SqlSesstionFactoryBuilder read the MyBatis configuration file to create SqlSesstionFactory.<br/><br/>(3) SqlSesstionFactoryBuilder generates SqlSesstionFactory according to what is written in the MyBatis configuration file.</p>

<h4><b>(4) to (10) is the process carried out for each request of the client.</b></h4>

<p>(4) The client requires the process for the application.<br/><br/>(5) The application imports SqlSesstion from the SqlSesstionFactory built in (1) to (3) processes.<br/><br/>(6) SqlSessionFactory generates SqlSession and returns it to the program.<br/><br/>(7) The application imports the implemented objects of Mapper Interface from SqlSession.<br/><br/>(8) The application calls the method of Mapper Interface.<br/><br/>(9) The implemented object in Mapper Interface calls the SqlSession method and requires SQL running.<br/><br/>(10) SqlSesstion imports and runs SQL to run from the maping file.<br/><br/><br/></p>

<h3><b>The Mybatis-Spring Component Structure</b></h3>

<div class="table-scroll" tabindex="0"><table>
<tbody>
<tr>
<td>Components / Configuration files</td>
<td>Explanation</td>
</tr>
<tr>
<td><span>spring.SqlSessionFactoryBean</span></td>
<td>As a component that creates SqlSesstionFactory and saves objects in the Spring DI container, in standard MaBatis, SqlSesstionFactory is based on information defined in MyBatis configuration files, but with SqlSesstionFactoryBean, even if there is no MyBatis configuration files. You can build SqlSesstionFactory.</td>
</tr>
<tr>
<td><span>spring.mapper.MapperFactoryBean</span></td>
<td>As a single-ton Mapper object to create and store objects in the Spring DI container, the Mapper created by MyBatis standard was required to assign instances for each thread because the thread is not safe but the Mapper object created by the MyBatis-Spring component can be created safely, Service etc. It can be used on the single-ton component.</td>
</tr>
<tr>
<td><span>spring.SqlSessionTemplate</span></td>
<td>As the SqlSesstion component of the single-ton version implementing the SqlSesstion interface, the SqlSession objects generated by MyBatis standard, like Mapper, were not safe on the thread and had to assign instances, but <span>SqlSession objects generated by the MyBatis-Spring component can be created safely, so that DI can be applied to single-ton components such as Service.</span></td>
</tr>
</tbody>
</table></div>

<figure class="alignCenter">
        <img alt="[Spring] Let&#x27;s learn about MyBatis. — Image 4" decoding="async" loading="lazy" src="/tistory/118/4.png"/>
</figure>

<h4><b>The (1) to (4) processes are the processes that are performed when the program begins.</b></h4>

<p>(1) SqlSestionFactoryBean requires that SqlSesstionFactory builds for SqlSesstionFactoryBuilder.<br/><br/>(2) The application uses SqlSesstionFactoryBuilder to import SqlSession from the built SqlSessionFactory.<br/><br/>(3) SqlSessionFactoryBuilder generates SqlSessionFactory according to the definition of MyBatis configuration file, and the generated SqlSessionFactory is stored by the Spring DI container.<br/><br/>(4) MapperFactoryBean generates safe SqlSession (SqlSessionTemplate) and secure Mapper objects on the thread,<br/>Thus, the Mapper objects generated are stored by a spring DI container, and DI is applied to service class etc.</p>

<h4><b>(5) to 11 of the processes. </b><span><b>Processes performed for each request of the client.</b></span></h4>

<p><span>(5) The client requests the process for the application.</span><br/><br/><span>(6) The service calls the Mapper object infused in the DI container.</span><br/><br/><span>(7) The Mapper object calls the SqlSession method that corresponds to the applied method.</span><br/><br/><span>(8) SqlSession calls proxy use and secure SqlSession method.</span><br/><br/><span>(9) SqlSession with proxy use and thread security uses the standard MyBatis3 SqlSession allocated to a transaction, and if there is no SqlSession allocated to a transaction, calls the SqlSessionFactory method to import the standard MyBatis3 SqlSession.</span><br/><br/><span>(10) SqlSessionFactory returns the MyBatis3 standard SqlSession, and the returned standard SqlSession is assigned to a transaction, and if in the same transaction it does not generate a new SqlSession but uses the same SqlSession. Call the method and ask for SQL running.</span><br/><br/><span>(11) MyBatiis3 standard SqlSession imports and runs SQL to run from the maping file.</span></p>
