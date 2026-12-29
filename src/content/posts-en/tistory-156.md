---
title: "Uploading Files to MinIO with the AWS SDK"
description: "Minio is an Object Storage, which is compatible with AWS S3 and the company used storage such as AWS S3, but in a project that is ongoing to consider costs for personal projects, it adopted Minio to configure into a file server."
pubDate: "2023-11-29T00:41:30+09:00"
category: "F.E/React"
tistoryId: 156
---

<p><a href="https://min.io/" rel="noopener" target="_blank">MinIO | High Performance, Kubernetes Native Object Storage</a> — MinIO's High Performance Object Storage is Open Source, Amazon S3 compatible, Kubernetes Native and is designed for cloud native workloads like AI.</p>

<figure class="alignCenter">
        <img alt="Download the file to Minio (with aws-sdk) — Image 1" decoding="async" loading="lazy" src="/tistory/156/1.png"/>
</figure>

<h3><b>0. Before entering</b></h3>

<p>Minio is an Object Storage, which is compatible with AWS S3 and the company used storage such as AWS S3, but in a project that is ongoing to consider costs for personal projects, it adopted Minio to configure into a file server.</p>

<p>There are other file servers, but there are three reasons why I chose Minio.</p>

<ol>
<li>Easy to install with Docker.</li>
<li>Dashboard is easy to operate.</li>
<li>Compliance with aws-sdk</li>
</ol>

<p>Today, we want to use aws-sdk to fix the file upload to minio.</p>

<p>The things that we use today are the same as below.</p>

<blockquote>React, Vite, Typescript, aws-sdk</blockquote>

<h3><b>1. React setup.</b></h3>

<p>First create a React project based on the cliro vite below.</p>

```typescript
npm create vite@latest
```

<figure class="alignCenter">
        <img alt="Download the file to Minio (with aws-sdk) — Image 2" decoding="async" loading="lazy" src="/tistory/156/2.png"/>
</figure>

<p>I created it with a React + Typescript + SWC combination, but it doesn't matter much about React.</p>

<p>And when it comes to vite, you need to install node_modules separately.</p>

```typescript
yarn
```

<p>After installing the module, run the command below.</p>

```typescript
yarn dev
```

<figure class="alignCenter">
        <img alt="Download the file to Minio (with aws-sdk) — Image 3" decoding="async" loading="lazy" src="/tistory/156/3.png"/>
</figure>

<p>And only for vite, you need to make global settings without error and add the settings to vite.config.ts.</p>

```typescript
// ** vite.config.ts

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    global: {},
  },
});
```

<p>2. Minio Upload</p>

<p>First install the Aws-Sdk.</p>

```typescript
yarn add aws-sdk
```

<p>And it generates the .env environment variable in the root directory to add the value required for the MINIO upload.</p>

```typescript
# .env
VITE_MINIO_ACCESS_KEY=
VITE_MINIO_SECRET_KEY=
VITE_MINIO_ENDPOINT=
VITE_MINIO_BUCKET_NAME=
```

<p>Each value must enter the accessKey, secretKey and bucket name and minio ip issued by MINIO.</p>

<p>This is the case with App.tsx.</p>

```typescript
// ** React Imports
import { ChangeEvent } from "react";

// ** Aws Imports
import AWS from "aws-sdk";

function App() {
  // ** Input Handler
  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      // ** S3 객체
      const s3 = new AWS.S3({
        accessKeyId: import.meta.env.VITE_MINIO_ACCESS_KEY,
        secretAccessKey: import.meta.env.VITE_MINIO_SECRET_KEY,
        endpoint: import.meta.env.VITE_MINIO_ENDPOINT,
        s3ForcePathStyle: true,
        signatureVersion: "v4",
      });

      const params = {
        Bucket: import.meta.env.VITE_MINIO_BUCKET_NAME,
        Key: file.name,
        Body: file,
      };

      s3.upload(params, (err: any, data: any) => {
        if (err) {
          console.error(err);

          return;
        }

        console.log(data.Location);
      });
    }
  };

  return <input type="file" accept="image/*" onChange={handleImageChange} />;
}

export default App;
```

<p>If you create and upload this, you can see what is well uploaded when you go to the dashboard.</p>

<figure class="alignCenter">
        <img alt="Download the file to Minio (with aws-sdk) — Image 4" decoding="async" loading="lazy" src="/tistory/156/4.png"/>
</figure>
