---
title: "Git Basics: Repositories, Commits, and Pushes"
description: "In a side project or in the work or development project, development and cooperation without Git is almost impossible for developers."
pubDate: "2023-05-31T00:58:24+09:00"
category: "CS/Git"
tistoryId: 144
---

<figure class="alignCenter">
        <img alt="" decoding="async" loading="lazy" src="/tistory/144/1.png"/>
    <figcaption>Source:&amp;nbsp;https://www.20i.com/us/blog/beginners-guide-git-all-you-need-to-know/</figcaption>
</figure>

<h2><b>1. The Git?</b></h2>

<p> If you are a developer, you won’t know Git. In a side project or in the work or development project, Git is an essential tool for developers to the extent that development and cooperation without Git is almost impossible.</p>

<p> Git is a free and public software that helps you manage the code effectively in the group that develops software as one of the image management tools. In one word, Git means that many developers use it to manage the source code when they develop one software.</p>

<h3><b>The need for Git</b></h3>

<p> As mentioned above, when Git is used by several developers for source code management when they develop one software, what reason should we use a version management system like Git?</p>

<p> If you are the reader who read this article, you will have a experience created by many people in high school, university, Eastern and other groups rather than creating output such as PPT alone. In this process, we created the announcement_20230531.ppt file and changed the letter size to team members' feedback to create the announcement_20230531(1) and there was wrong content with announcement_complete_20230531, announcement_complete_complete_20230531... You will have an experience of creating so many files. Of these, there will also be some who have experienced problems in the process of combining PPT made by several people to make one output.</p>

<p> Now let’s listen to our situation. We have created a web project with three team members. So, how do they work and how will the code be combined? Obviously, there will be problems such as working on the same name file and duplicating or missing work content. In the process of developing software that causes countless bugs if one code is wrong, it is very important to avoid these problems. No matter how good the code is, it doesn’t mean.</p>

<p> The tool that helps in this process is the version management system, Git. Git allows you to share your tasks with each other, manage your history, easily check bugs and modifications and make the process of combining codes easier. Furthermore, using the work units flow and Commit to make a bug occurring, it is easy to respond and there are many advantages that collaboration becomes simple. Git is not a choice for developers.</p>

<h3><b>(2) Commit</b></h3>

<p> Commit and Branch are one of the most basic components of the version management system. Let’s first look at the committee.</p>

<figure class="alignCenter">
        <img alt="[Git] Git - Git, Commit, Push, Repository — Image 2" decoding="async" loading="lazy" src="/tistory/144/2.png"/>
</figure>

<p> Commit is a unit that can be managed in Git. Developers can use IDE or Text Editor on their computer to create and commit codes. Commit is common to make one commit in one task to configure as a task unit, and it includes modified files and content and modified ones, and the time of modification. </p>

<p> If I develop the code that login and commit, it is easy to think that I will submit (save) the code and modified person to make login. The commit submitted can also identify the employees who are working together, so that it is easy to verify when the other person has modified which part.</p>

<p> When committing, I can also write a message about what content I’ve worked. This time it is usually written according to the work history, and writers often use feat (add-on), fix (bug modification), doc (doc modification) etc.</p>

<h3><b>(3) Branch</b></h3>

<figure class="alignCenter">
        <img alt="" decoding="async" height="306" loading="lazy" src="/tistory/144/3.png" width="700"/>
    <figcaption>Source:&amp;nbsp;https://betterprogramming.pub/git-branching-strategy-for-better-team-collaboration-aacb5f235d05</figcaption>
</figure>

<p> In Git, commit is a work unit and branch is a flow flow. Branch is a branch in Korean, which is characterized by the fact that other branches can be derived from the branches and that new branches can be derived from those branches.</p>

<p> When the service is actually operated, the employee does not reflect the modified content directly in Live (real service). The content that the individual works is thoroughly used by branch to manage the work history. Branch is easy to think of one use. The Master Branch, which only enters the code to be reflected in Live, the Test Branch, which enters the code to continue the Test just before Live, the Develop Branch that developers use in the development phase, and the Featuer Branch that individuals use when they work on.</p>

<p> In general, when the developer is assigned a task, it generates a branch to continue his work from develop branch (development step code). And when the task is completed, it passes through the process of merge and deleting the code of the develop branch after a rigorous Test to the real service Master branch.</p>

<p> When you create a Branch, it is very easy to modify bugs or test new features because it is independent of other Branch. In addition, using Pull Request and so on, you can also make the Code Review easy to follow and provide a good work experience for developers. </p>

<h3><b>(4) Remote Repository, Github</b><b></b></h3>

<p> So far, we have talked about the simple configuration principles and necessity for Git, and when one of the version management systems used to collaborate with developers was called Git, then where will the codes we manage through Git be stored? To manage the code using Git and to save the code This is a very different topic.</p>

<p> Git is right to provide developers with a good development experience in collaboration through commit, branch, etc., but it does not provide space for storing it (exactly Local Repository is available, but Cloud’s Remote Repository is not available). It requires space to store, which is usually stored in places like Cloud and the main services that offer these services are GitHub, Bitbucket, and Git Lab.</p>

<p> Cloud services such as GitHub, Bitbucket and others provide space for storing source codes managed using Git. This is different from providing a service that Git can manage the source code. must be distinguished.</p>

<figure class="alignCenter">
        <img alt="" decoding="async" height="590" loading="lazy" src="/tistory/144/4.png" width="700"/>
    <figcaption>Source: www.git-tower.com/learn/git/ebook/en/command-line/remote-repositories/introduction</figcaption>
</figure>

<p> Git is not simply a version management. The above image includes Working Directory, Staging Area, Local Repository and Remote Repository. Simply by writing, the workplace of the project in which the worker works, the work directory is called on the worker's computer, and the codes created here can be uploaded to the space called Staging Area (not commit) from here the version management of each file begins. After that, the commit unit will save your work history in Local Repository (Local Storage) and then add the code to Remote Repository (Remote Storage), such as GitHub.</p>

<p> To call the code up PUSH, the code I have PUSH can be made by other developers to PULL to bring the history I’ve worked from Remote Repository to Local Repository.</p>

<p> If you manage the source code anywhere like GitHub, you can use the Clone (copy) feature to download and work on the source code in Remote Repository and then PUSH.</p>
