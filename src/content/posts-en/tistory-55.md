---
title: "Version Control with Git"
description: "It means to manage the add and modified history of the file."
pubDate: "2022-06-07T11:41:24+09:00"
category: "CS/Git"
tistoryId: 55
---

<h4>The version management?</h4>

<p>It means to manage the add and modified history of the file.</p>

<p>As the scale of the projects increased, the need for individual file version management began to increase.</p>

<p>If you manage the file name, it becomes complicated and you don’t know when the file was modified.</p>

<p>Version management requires the concept of who is in which storage, what file, when and what.</p>

<p>You must be able to track and manage changes in your file or folder depending on the time flow.</p>

<p>If necessary to return to the previous version, the detailed verification of the changes should be possible, the philosophy of the conflict of source content and the verification of when which files have been deleted and added, processing for multiple users, one of the things to do it is GIT to be a variety of versions management, etc.</p>

<figure class="alignCenter">
        <img alt="[Git] version management — image 1" decoding="async" loading="lazy" src="/tistory/55/1.png"/>
</figure>

<p>Local Version Management: Multi-User X, Remote Server X</p>

<p>Central Concentrate Version Management: Multi-Users O, Remote Server O, but Remote Server Problems Not Recoverable</p>

<p>Distributed version management: Multi-user O, remote server O, server problem recovery, mainly used, commits in local storage, etc. and push the final</p>

<p>Git is a distributed version management system, which multi-users manage the version with remote servers and local servers, and is a system that is mainly used to be recoverable if a remote server causes problems.</p>

<p>When using git, you will use Remote Repository and Local Repositry, in local storage you will use Add, Commit to manage the version and Push to the remote storage that works together.</p>

<figure class="alignCenter">
        <img alt="[Git] version management — image 2" decoding="async" loading="lazy" src="/tistory/55/2.png"/>
</figure>

<h4>Git’s work.</h4>

<p>1. Git add and Working directory</p>

<p>You can continue the work in your individual task folder and upload it to the Staging area through the command git add.</p>

<p>2. Git commit and local repository</p>

<p>The content in the Staging area can be uploaded to Local Repository using Git commit.</p>

<p>3. Git Push and Remote Repository</p>

<p>You can upload files in the Local Repository to the Remote Repository connected via git push.</p>
