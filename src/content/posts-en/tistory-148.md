---
title: "Database Transactions"
description: "Transactions means a series of calculations that must be carried out at the same time as an unit of task to perform one logical function that changes the state of a database."
pubDate: "2023-10-09T19:39:37+09:00"
category: "Database/Database"
tistoryId: 148
---

<h3><b>1. The transaction?</b></h3>

<p>Transactions means a series of calculations that must be carried out at the same time as an unit of task to perform one logical function that changes the state of a database.</p>

<p>Transactions provide the ability to recover all or if logical tasks are not processed or processed in order to ensure the safety of the task, and in user’s position it can be understood as a logical unit, and the system becomes the unit that accesses or changes data.</p>

<p>Let’s listen to the transaction.</p>

<p>If A thinks the Flow to send a sum of 50,000 yuan to B, then in the A-sign will be 50,000 yuan out and in the B-sign will be 50,000 yuan added. But during the work, money has gone away from A, but if an error occurs in a query that adds $50,000 to B, it can cause data problems.</p>

<p>If the transaction does not handle a logical task, it must be rolled back again to maintain data's coreity.</p>

<h3><b>2. ACID of transaction.</b></h3>

<p>Transactions have four characteristics: Atomicity, Consistency, Isolation and Durablility.</p>

<h4><b>The Atomicity (Atomicity)</b></h4>

<p>The operations of the transaction must not be all reflected or reflected at all in the database. That is, all orders within a transaction must be performed perfectly, and not all are performed perfectly, and if one error occurs, all the transaction must be rollback.</p>

<h4><b>The Consistency (Consistency)</b></h4>

<p>If the transaction is successful, it must always be converted into a consistent database state. The fixed element (PK, FK) in the system must be the same before and after the transaction is completed.</p>

<h4><b>The Isolation (Independence)</b></h4>

<p>If two or more transactions are executed parallelly at the same time, the other transaction may not interfere with the calculation of the other transaction during the other transaction and the transaction is underway may not refer to the results performed in another transaction until it is fully completed. </p>

<h4 id="durablility영속성"><b>Durablility (Durablility)</b></h4>

<p>The result of a successfully completed transaction must be permanently reflected even if the system is broken.</p>

<h3><b>3. Operations and status of transaction.</b></h3>

<p>The transaction includes two operations: Commit, Rollback and five states: Active, Failed, Aborted, Partially Committed, and Committed.</p>

<h4><b>1) Commit to the</b></h4>

<p>The Commit calculation is a calculation that informs the transaction manager that the calculation has been completed when one transaction is successfully completed and the database is consistent again. When one transaction ends, you must commit.</p>

<h4><b>The Rollback</b></h4>

<p>Rollback operations are when one transaction unusually ends and deteriorates the consistency of the database, even if part of the transaction has been processed normally, with all operations being cancelled for nuclearity, and in Rollback, the transaction is cancelled.</p>

<h4><b>3) The state</b></h4>

<ul>
<li>Active: the transaction is running.</li>
<li>Failed: a transaction failure occurred and the status stopped.</li>
<li>Aborted: The transaction is unusually closed and the Rollback processing has been carried out.</li>
<li>Partially Committed: Executed until the last calculation of the transaction, but Commit is in state before the calculation is executed</li>
<li>Committed: The transaction successfully ends and the status after Commit is running</li>
</ul>

<h3><b>4. Lastly</b></h3>

<p>When a backend engineer creates an API, there are cases when it changes the state of several data at once. As mentioned above, transferring money from A data to B data is to modify both A data and B data. In this case, the backend engineer must be careful about transactions and secure nuclearity.</p>
