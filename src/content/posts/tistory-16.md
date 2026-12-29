---
title: "[Node JS] 개발 환경 - Prettier, Eslint"
description: "Code Formatter는 개발자가 작성한 코드를 정해진 코딩 스타일을 따르도록 변환해주는 도구다."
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

<p>Code Formatter는 개발자가 작성한 코드를 정해진 코딩 스타일을 따르도록 변환해주는 도구다.</p>

<p>Prettier는 이러한 Code Formatter 중에서도 많은 인기가 있는 자바스크립트 라이브러리다.</p>

<h4>Prettier 적용하기</h4>

<figure class="alignLeft">
        <img alt="" decoding="async" height="338" loading="lazy" src="/tistory/16/1.png" width="297"/>
    <figcaption>폴더 구조</figcaption>
</figure>

<figure class="alignLeft">
        <img alt="[Node JS] 개발 환경 - Prettier, Eslint — 이미지 2" decoding="async" loading="lazy" src="/tistory/16/2.png" width="551"/>
</figure>

<p>vscode 확장에서 해당 모듈을 설치한다.</p>

<p>npm 모듈을 이용하여 prettier를 설치합니다.</p>

```bash
npm install prettier
```

<p>.vscode/settings.json 파일을 생성하여 prettier를 사용한다는 설정을 합니다.</p>

```javascript
//.vscode/settings.json

{
    "[javascript]": {
        "editor.formatOnSave": true,
        "editor.defaultFormatter": "esbenp.prettier-vscode"
    }
}
```

<p>.prettierrc 파일을 생성하여 prettier를 설정 합니다.</p>

```javascript
//.prettierrc

{
    "semi": false,
    "singleQuote": false
}
```

<p>"semi" : false는 ';'를 자동으로 삭제해줍니다.</p>

<p>"singQuote"는 따옴표를 홑따옴표를 사용 여부 입니다.</p>

<p>더 다양한 옵션이 있지만 구글링을 통해서 찾아봅시다!</p>

<p>Prettier 설정 끝!! </p>

<h3>ESLint</h3>

<p>ESLint는 문법 상의 오류를 찾아줍니다.</p>

<p>저희는 airbnb-base를 사용합니다.</p>

<p>아래의 4가지 모듈을 npm으로 설치</p>

```bash
npm install eslint
npm install eslint-config-airbnb-base 
npm install eslint-config-prettier
npm install eslint-plugin-import
npm install eslint-plugin-node
```

<p>.eslintrc.js 파일을 생성하여 아래와 같이 적어줍니다.</p>

```javascript
//.eslintrc.js

module.exports = {
  extends: ["airbnb-base", "plugin:node/recommended", "prettier"],
}
```

<p>"airbnb-base" -&gt; 에어비앤비에서 만든 포멧 입니다.</p>

<p><a href="https://github.com/airbnb/javascript/tree/master/packages/eslint-config-airbnb" rel="noopener" target="_blank" title="airbnb">https://github.com/airbnb/javascript/tree/master/packages/eslint-config-airbnb</a></p>

<p><a href="https://github.com/airbnb/javascript/tree/master/packages/eslint-config-airbnb" rel="noopener" target="_blank">GitHub - airbnb/javascript: JavaScript Style Guide</a> — JavaScript Style Guide. Contribute to airbnb/javascript development by creating an account on GitHub.</p>

<p>"plugin:node/recommended" -&gt; 노드 버전 사용</p>

<p>"prettier" -&gt; prettier랑 중복 문제 해결(반드시 마지막에 기입)</p>
