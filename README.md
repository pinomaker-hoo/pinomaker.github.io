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

### 댓글, 방명록, 방문자 집계

정적 페이지는 GitHub Pages에서 배포하고, 댓글·방명록과 방문자 수는 Cloudflare Worker와 D1에 저장합니다. 댓글은 게시글별로 구분하며, 같은 게시글의 한글·영문 페이지와 두 언어의 방명록은 각각 같은 글을 보여 줍니다. 로그인 없이 닉네임으로 작성할 수 있습니다.

오늘 방문자 수는 한국 시간 자정에 초기화됩니다. 같은 브라우저는 하루 한 번 집계하며, 누적 방문자 수는 서비스 연결 이후의 일별 방문자 수를 더한 값입니다. 브라우저 저장소를 사용할 수 없을 때는 방문자 수만 조회합니다. 중복 확인에 사용한 브라우저 식별자는 집계 날짜가 지난 뒤 서버에서 삭제됩니다.

처음 연결할 때 다음 순서로 설정합니다.

1. `npx wrangler@4.168.0 login`을 실행한 뒤, `npx wrangler@4.168.0 d1 create pinomaker-blog-community --config worker/wrangler.toml`을 실행합니다.
2. 출력된 `database_id`를 `worker/wrangler.toml`에 넣습니다.
3. 마이그레이션을 적용하고 Worker를 배포합니다.

   ```sh
   npx wrangler@4.168.0 d1 migrations apply DB --remote --config worker/wrangler.toml
   npx wrangler@4.168.0 deploy --config worker/wrangler.toml
   ```

4. GitHub 저장소의 **Settings → Secrets and variables → Actions → Variables**에 `PUBLIC_COMMUNITY_API_URL`을 추가하고 배포된 Worker 주소를 값으로 넣습니다. Pages 배포 워크플로를 실행하면 기능이 활성화됩니다.

운영자는 Cloudflare의 D1 콘솔에서 `messages` 테이블의 글을 관리할 수 있습니다. `thread` 값은 `guestbook` 또는 `post:게시글-slug`입니다.

#### 로컬에서 기능 확인

```sh
cp .env.example .env
npx wrangler@4.168.0 d1 migrations apply DB --local --config worker/wrangler.toml
npx wrangler@4.168.0 dev --config worker/wrangler.toml --var ALLOWED_ORIGINS:http://localhost:4321
```

다른 터미널에서 `npm run dev`를 실행하고 `http://localhost:4321`에 접속합니다. 로컬 Worker는 별도의 로컬 D1 데이터베이스를 사용합니다.
