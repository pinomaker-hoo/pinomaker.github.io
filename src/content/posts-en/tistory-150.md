---
title: "Migrating to NestJS v10 with SWC"
description: "NestJS V10 uses SWC to formally support compilation, but there are also a variety of changes, so please note that the changes have been fixed in the following article."
pubDate: "2023-10-11T21:56:23+09:00"
category: "B.E/Nest JS"
tistoryId: 150
---

<figure class="alignCenter">
        <img alt="NestJS V10 Migration + SWC — Image 1" decoding="async" loading="lazy" src="/tistory/150/1.png"/>
</figure>

<p>NestJS V10 uses SWC to support compilation. There are several changes, but the change is set in the article below, please note.</p>

<p><a href="https://pinomaker.com/149" rel="noopener" target="_blank">Change of NestJS V10</a> This year, NestJS announced the V10. I got to know a little late, but when the first time I studied was when I just passed V8 to V9, it seems certain that the update is a fast framework. NestJS V10 is the largest.</p>

<p>Today we post the process of applying SWC after migrating NestJS to V10.</p>

<h3><b>1. Create a NestJS Project.</b></h3>

<p>First, use Nest Cli to create a NestJS project.</p>

```bash
npx nest new [project name]
```

<figure class="alignCenter">
        <img alt="NestJS V10 Migration + SWC — Image 2" decoding="async" loading="lazy" src="/tistory/150/2.png"/>
</figure>

<p>When the Package Manager comes out, I will post by yarn to use yarn.</p>

<figure class="alignCenter">
        <img alt="NestJS V10 Migration + SWC — Image 3" decoding="async" loading="lazy" src="/tistory/150/3.png"/>
</figure>

<h3><b>2. Change the Package version to NestV10</b></h3>

<figure class="alignCenter">
        <img alt="NestJS V10 Migration + SWC — Image 4" decoding="async" loading="lazy" src="/tistory/150/4.png"/>
</figure>

<p>To migrate, the official document also suggests that you use ncu (npm check updates) to change the Package version. So, start installing ncu as guided in the official document.</p>

<p>NCU is a tool to manage the versions of package.json packages.</p>

<p><a href="https://www.npmjs.com/package/npm-check-updates" rel="noopener" target="_blank">npm-check-updates</a> — Find newer versions of dependencies than what your package.json allows. Latest version: 16.14.5, last published: 7 days ago. Start using npm-check-updates in your project by running `npm i npm-check-updates`. There are 528 other projects in the npm registr</p>

<p>Since the package is not dependent on a specific project, it installs it all over with -g option. If you don’t like the installation, there is also a way to use Npx.</p>

```bash
yarn add -g npm-check-updates
```

<p>Now open the Project terminal and enter it below.</p>

```bash
ncu -u -f /^@nestjs/
```

<figure class="alignCenter">
        <img alt="NestJS V10 Migration + SWC — Image 5" decoding="async" loading="lazy" src="/tistory/150/5.png"/>
</figure>

<p>Now the process of changing Package to V10 is over. When you enter the package.json file, it is possible to verify that the version of NestJS related packages has been changed to 10.</p>

<figure class="alignCenter">
        <img alt="NestJS V10 Migration + SWC — Image 6" decoding="async" loading="lazy" src="/tistory/150/6.png"/>
</figure>

<h3><b>3. Apply to SWC.</b></h3>

<p>How to use SWC after changing NestJS’s packages to V10 is very simple.</p>

<p>First add the builder: swc only to the compilerOptions option in the nest-cli.json file.</p>

```bash
{
  "$schema": "https://json.schemastore.org/nest-cli",
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "deleteOutDir": true,
    "builder": "swc"
  }
}
```

<p>Finally, you can install two additional packages.</p>

```bash
yarn add -D @swc/cli @swc/core
```

<p>Now, when you enter the command in the terminal, the project will run.</p>

```bash
nest start -b swc
```

<figure class="alignCenter">
        <img alt="NestJS V10 Migration + SWC — Image 7" decoding="async" loading="lazy" src="/tistory/150/7.png"/>
</figure>

<h3><b>4. Problems in Application.</b></h3>

<p>The post did not create a new project and had any obstacles to progress, but the existing NestJS + Typeorm project migrated to V10 solved two problems.</p>

<h4><b>(1) Can't Not Find Module</b></h4>

<p>I had set the absolute path to use the absolute path in the existing tsconfig.json, but strangely, when I used the absolute path, I found issues that don’t find the modules and went on to modify all the routes again to the relative path.</p>

<p>I think the module is still unstable and never recognizes the route, but this point is hopefully updated.</p>

<h4><b>(2) See the Circular of Models in Typeorm</b></h4>

<p>If you use ORMs such as Typeorm, SWC should solve the following because it is not able to handle circulation references well. We changed the way we view the model with Ralation.</p>

```bash
// ** v9
@OneToMany(() => WorkspaceUser, (worksapceUser) => worksapceUser.user)
workspaceUser: WorkspaceUser[];

// ** v10 + swc
@OneToMany(() => WorkspaceUser, (worksapceUser) => worksapceUser.user)
workspaceUser: Relation<WorkspaceUser>[];
```

<figure class="alignCenter">
        <img alt="NestJS V10 Migration + SWC — Image 8" decoding="async" loading="lazy" src="/tistory/150/8.png"/>
</figure>
