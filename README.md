# Pinomaker 블로그

Astro로 만든 Markdown 블로그입니다.

## 로컬 실행

Node.js 24와 npm이 필요합니다.

```sh
npm ci
npm run dev
```

터미널에 표시된 주소에서 블로그를 열 수 있습니다. 배포용 빌드는 `npm run build`로 확인합니다.

## 글 작성

`src/content/posts/`에 `my-post.md`처럼 파일을 만듭니다. 파일 이름이 글 주소의 마지막 부분에 사용되므로 영문 소문자와 하이픈을 쓰면 관리하기 편합니다.

```md
---
title: '글 제목'
description: '목록에 표시할 한 줄 설명'
pubDate: 2026-12-29
---

Markdown으로 본문을 작성합니다.
```

영문판은 `src/content/posts-en/`에 한글판과 같은 파일 이름으로 저장합니다. 예를 들어 `my-post.md`는 `/posts/my-post/`와 `/en/posts/my-post/`에서 열립니다. 영문판에도 같은 `pubDate`와 `category`를 사용하세요.

첫 홈 방문에는 브라우저 언어와 시간대로 기본 언어를 정합니다. 상단에서 선택한 언어는 브라우저에 저장됩니다. 기존 영어 글은 [M2M-100](https://huggingface.co/facebook/m2m100_418M)으로 생성한 기계 번역이며, 글별 Markdown 파일에서 수정할 수 있습니다.

## 배포

GitHub 저장소의 **Settings → Pages → Source**를 **GitHub Actions**로 설정하면 `main`에 푸시할 때 [블로그](https://pinomaker.dev/)가 자동으로 배포됩니다. 같은 화면의 **Custom domain**은 `pinomaker.dev`로 설정합니다.
