---
title: "Building React Components"
description: "//1 When you set the export default settings, you’re typically calling that function (Hello) when reading the file."
pubDate: "2022-05-02T14:35:12+09:00"
category: "F.E/React"
tistoryId: 22
---

<h4>01. Create the folder in the src folder after creating the Hello.js file</h4>

```bash
cd src
mkdir components
cd components
touch Hello.js
```

<figure class="alignLeft">
        <img alt="[React] Component Build — Image 1" decoding="async" height="479" loading="lazy" src="/tistory/22/1.png" width="200"/>
</figure>

<h4>02. Hello Function After Creating &lt;h1&gt; Tag Returns</h4>

```javascript
export default function Hello () { //1
    return(
        <div>
            <h1>Hello React</h1>
        </div>
    )
}
```

<p>//1 When you set the export default settings, you’re typically calling that function (Hello) when reading the file.</p>

<h4>03. Call from App.js</h4>

```javascript
import Hello from "./components/Hello"; //1

export default function App() {
  return (
    <div>
      <Hello /> //2
    </div>
  )
}
```

<p>//1 import from to import the Hello file.</p>

<p>//2 Call the Hello file in a tag way.</p>

<h4>04. Results</h4>

<figure class="alignLeft">
        <img alt="[React] Component Build — Image 2" decoding="async" loading="lazy" src="/tistory/22/2.png" width="400"/>
</figure>
