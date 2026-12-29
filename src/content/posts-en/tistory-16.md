---
title: "Setting Up Prettier and ESLint for Node.js"
description: "Code Formatter is a tool that converts the code created by the developer to follow the defined coding style."
pubDate: "2022-04-30T20:03:43+09:00"
category: "B.E/Node JS"
tistoryId: 16
---

```javascript
//.eslintrc.js

module.exports = {
  extends: ["airbnb-base", "plugin:node/recommended", "prettier"],
}
```

<h3>Prettier</h3>

<p>Code Formatter is a tool that converts the code created by the developer to follow the defined coding style.</p>

<p>Prettier is a JavaScript library with many popularity among these Code Formatter.</p>

<h4>Apply Prettier</h4>

<figure class="alignLeft">
        <img alt="" decoding="async" height="338" loading="lazy" src="/tistory/16/1.png" width="297"/>
    <figcaption>The Rescue of Foster.</figcaption>
</figure>

<figure class="alignLeft">
        <img alt="[Node.js] Development Environment - Prettier, Eslint — Image 2" decoding="async" loading="lazy" src="/tistory/16/2.png" width="551"/>
</figure>

<p>Install the module in the vscode extension.</p>

<p>Install the prettier using the npm module.</p>

```bash
npm install prettier
```

<p>Create a .vscode/settings.json file to use the prettier.</p>

```javascript
//.vscode/settings.json

{
    "[javascript]": {
        "editor.formatOnSave": true,
        "editor.defaultFormatter": "esbenp.prettier-vscode"
    }
}
```

<p>Create a .prettierrc file to set the prettier.</p>

```javascript
//.prettierrc

{
    "semi": false,
    "singleQuote": false
}
```

<p>“Semi”: false automatically deletes ‘;’.</p>

<p>“singQuote” means whether you use a commentable.</p>

<p>There are many more options, but let’s look through Google!</p>

<p>Prettier set up! </p>

<h3>ESLint</h3>

<p>ESLint finds errors in the graphics.</p>

<p>We use the airbnb-base.</p>

<p>Install the four modules below to npm</p>

```bash
npm install eslint
npm install eslint-config-airbnb-base 
npm install eslint-config-prettier
npm install eslint-plugin-import
npm install eslint-plugin-node
```

<p>Create the .eslintrc.js file and write it as below.</p>

```javascript
//.eslintrc.js

module.exports = {
  extends: ["airbnb-base", "plugin:node/recommended", "prettier"],
}
```

<p>"airbnb-base" -&gt; is a format created by Airbnb.</p>

<p><a href="https://github.com/airbnb/javascript/tree/master/packages/eslint-config-airbnb" rel="noopener" target="_blank" title="airbnb">https://github.com/airbnb/javascript/tree/master/packages/eslint-config-airbnb</a></p>

<p><a href="https://github.com/airbnb/javascript/tree/master/packages/eslint-config-airbnb" rel="noopener" target="_blank">GitHub - airbnb/javascript: JavaScript Style Guide</a> — JavaScript Style Guide. Contribute to airbnb/javascript development by creating an account on GitHub.</p>

<p>“plugin:node/recommended” -&gt; Use the node version</p>

<p>“prettier” -&gt; Prettier and Repeat Problems Resolved</p>
