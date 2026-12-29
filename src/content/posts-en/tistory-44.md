---
title: "Setting Up C# in VS Code on Windows"
description: "Go to the link below and install .NET SDK."
pubDate: "2022-05-23T15:51:42+09:00"
category: "Language/기타"
tistoryId: 44
---

<h4>1. Install the .net.</h4>

<p>Go to the link below and install .NET SDK.</p>

<p><a href="https://dotnet.microsoft.com/en-us/download" rel="noopener" target="_blank">Download .NET (Linux, macOS, and Windows)</a> — Free downloads for building and running .NET apps on Linux, macOS, and Windows. Runtimes, SDKs, and developer packs for .NET Framework, .NET, and ASP.NET.</p>

<figure class="alignLeft">
        <img alt="" decoding="async" height="170" loading="lazy" src="/tistory/44/1.png" width="400"/>
    <figcaption>2022.05.23 Based .NET Installation</figcaption>
</figure>

<h4>2. Installation of extension program C#</h4>

<p>Install C# in the extension program.</p>

<figure class="alignLeft">
        <img alt="[C#] vscode to set the work environment (For window) — Image 2" decoding="async" loading="lazy" src="/tistory/44/2.png" width="600"/>
</figure>

<h4>2. Terminal<span> </span><b><span><span>dotnet<span> </span>new console</span></span></b></h4>

<p>Open the terminal and run the command below.</p>

```bash
dotnet new console
```

<p>When running, the structure is written below in the folder run.</p>

<p><span>Windows does not contain anything in the file.</span></p>

<figure class="alignLeft">
        <img alt="[C#] vscode to set work environments (For window) — image 3" decoding="async" loading="lazy" src="/tistory/44/3.png" width="600"/>
</figure>

<h4>3. Program run, dotnet run</h4>

<p>Run the program by command below.</p>

```bash
dotnet run
```

<p>When the program is running, Hello World will run.</p>

<figure class="alignLeft">
        <img alt="[C#] vscode to set work environments (For window) — image 4" decoding="async" loading="lazy" src="/tistory/44/4.png" width="600"/>
</figure>
