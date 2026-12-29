---
title: "[C#] vscode로 작업 환경 셋팅하기(For window)"
description: "아래의 링크에 접속하여, .NET SDK를 설치한다."
pubDate: "2022-05-23T15:51:42+09:00"
category: "Language/기타"
tistoryId: 44
---

<h4>1. .Net 설치하기</h4>

<p>아래의 링크에 접속하여, .NET SDK를 설치한다.</p>

<p><a href="https://dotnet.microsoft.com/en-us/download" rel="noopener" target="_blank">Download .NET (Linux, macOS, and Windows)</a> — Free downloads for building and running .NET apps on Linux, macOS, and Windows. Runtimes, SDKs, and developer packs for .NET Framework, .NET, and ASP.NET.</p>

<figure class="alignLeft">
        <img alt="" decoding="async" height="170" loading="lazy" src="/tistory/44/1.png" width="400"/>
    <figcaption>2022.05.23 기준 .NET 설치</figcaption>
</figure>

<h4>2. 확장 프로그램 설치 C#</h4>

<p>확장 프로그램에서 C#을 설치한다.</p>

<figure class="alignLeft">
        <img alt="[C#] vscode로 작업 환경 셋팅하기(For window) — 이미지 2" decoding="async" loading="lazy" src="/tistory/44/2.png" width="600"/>
</figure>

<h4>2. 터미널<span> </span><b><span><span>dotnet<span> </span>new console</span></span></b></h4>

<p>터미널을 열어 아래의 명령어를 실행한다.</p>

```bash
dotnet new console
```

<p>실행하면 실행한 폴더에서 아래의 구조가 작성된다.</p>

<p><span>window는 파일 안에 아무 것도 적혀있지 않다.</span></p>

<figure class="alignLeft">
        <img alt="[C#] vscode로 작업 환경 셋팅하기(For window) — 이미지 3" decoding="async" loading="lazy" src="/tistory/44/3.png" width="600"/>
</figure>

<h4>3. Program 실행, dotnet run</h4>

<p>아래의 명령어로 프로그램을 실행시킨다.</p>

```bash
dotnet run
```

<p>해당 프로그램을 실행 시키면 Hello World가 실행된다.</p>

<figure class="alignLeft">
        <img alt="[C#] vscode로 작업 환경 셋팅하기(For window) — 이미지 4" decoding="async" loading="lazy" src="/tistory/44/4.png" width="600"/>
</figure>
