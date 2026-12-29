---
title: "Setting Up a Project with Turborepo"
description: "Organize a monorepo with Turborepo and configure tasks to run across its packages."
pubDate: "2024-05-07T23:30:39+09:00"
category: "DevOps/Server"
tistoryId: 159
---

<p><a href="https://turbo.build/repo/docs/getting-started/create-new" rel="noopener" target="_blank">Getting Started with Turborepo – Turborepo</a> — Create your first monorepo or add Turborepo to an existing project.</p>

<h3><b>00. Before entering</b></h3>

<p> Turborepo is a high-performance building system for JavaScript, Typescript code base and can configure Monorepo. Today we are posting about how to create the Turborepo project.</p>

<p>You need to install the library globally to move to Turborepo before entering this post.</p>

```bash
pnpm install turbo --global
```

<h3><b>01. Project Creation </b></h3>

<p> If you enter the command below in the terminal, enter the name of the project and choose to use it as a package manager, the Turborepo project will be created.</p>

```bash
pnpm dlx create-turbo@latest
```

<figure class="alignCenter">
        <img alt="Configuring a project with Turborepo — Image 1" decoding="async" loading="lazy" src="/tistory/159/1.png"/>
</figure>

<h3><b>02. Execute</b></h3>

<p> When you enter the folder created by the above process, the configuration is made up of apps and packages. As a result, the template is based on NextJS(14). </p>

<p> The apps include projects to be managed, and the packages contain a common code. </p>

<figure class="alignCenter">
        <img alt="Configuring a project with Turborepo — Image 2" decoding="async" loading="lazy" src="/tistory/159/2.png"/>
</figure>

<p>If you enter the command below in the terminal, the project within apps will run at the same time.</p>

```bash
pnpm dev
```

<figure class="alignCenter">
        <img alt="Configuring a project with Turborepo — Image 3" decoding="async" loading="lazy" src="/tistory/159/3.png"/>
</figure>

<h3><b>03. to finish.</b></h3>

<p>After having experience with MSA, Turborepo and Monorepo during the company's project last year, it was easy to manage the project using Turborepo in personal projects. It appears to be mainly used in front to use common files, but personally it seems very good to have been used as Turborepo, not the MSA function of NestJS built-in in the NestJS project, to run several projects at the same time, to easily test interconnections and to easily process common files to reduce development resources.</p>
