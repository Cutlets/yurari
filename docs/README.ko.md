# Yurari

[Fuwari](https://github.com/saicaca/fuwari)를 기반으로 한 [Astro](https://astro.build) 정적 블로그 템플릿입니다. Node.js 26.15.0 LTS와 pnpm 12.29.0에서 검증했습니다.

[의존성 업그레이드 계획](dependency-upgrade-plan.md)

[**Yurari 데모 (Cloudflare)**](https://yurari-demo.dotguin.io/) · [**원본 Fuwari 데모**](https://fuwari.vercel.app)

![Fuwari 미리보기](https://raw.githubusercontent.com/saicaca/resource/main/fuwari/home.png)

## ✨ 특징

- [x] [Astro](https://astro.build) 및 [Tailwind CSS](https://tailwindcss.com)로 구축됨
- [x] 부드러운 애니메이션 및 페이지 전환
- [x] 라이트 모드 / 다크 모드
- [x] 사용자 정의 가능한 테마 색상 및 배너
- [x] 반응형 디자인
- [x] [Pagefind](https://pagefind.app/)를 이용한 검색 기능
- [x] [Markdown 확장 기능](../src/content/posts/markdown-extended.md)
- [x] 목차
- [x] RSS 피드

## 🚀 시작하기

1. [Yurari 저장소](https://github.com/Cutlets/yurari)를 복제하고 저장소 디렉터리를 엽니다.
2. [`.nvmrc`](../.nvmrc)에 지정된 Node.js를 사용합니다. pnpm이 필요하면 `npm install -g pnpm@12.29.0`으로 설치한 뒤 `pnpm install --frozen-lockfile`을 실행합니다.
   - 공식 Linux 바이너리는 배포판에 따라 `libatomic` 패키지가 필요할 수 있습니다. [Node.js 26 LTS 릴리스 노트](https://nodejs.org/en/blog/release/v26.13.0)
3. [`src/config.ts`](../src/config.ts)에서 블로그 설정을 수정한 뒤 `pnpm dev`를 실행합니다.
4. `pnpm new-post <filename>`으로 새 Markdown 글을 만들고 `src/content/posts/`에서 수정합니다.
5. 빌드 환경 변수 `SITE_URL`에 배포 URL을 지정합니다. `/journal/` 같은 하위 경로에 배포한다면 [`astro.config.mjs`](../astro.config.mjs)의 `base`에 해당 경로를 지정합니다. `pnpm build`를 실행하고 `dist/`를 정적 호스팅에 배포합니다. [Astro 배포 가이드](https://docs.astro.build/en/guides/deploy/)

Pagefind 검색은 `pnpm build` 후 `pnpm preview`를 실행해 확인할 수 있습니다.

## Fuwari에서 이전하기

- [`.nvmrc`](../.nvmrc)에 지정된 Node.js와 pnpm 12.29.0을 사용합니다. `pnpm install --frozen-lockfile`로 Yurari의 잠금 파일에 맞춰 설치합니다.
- 빌드 환경 변수 `SITE_URL`에 공개 주소를 지정하면 사이트맵이 생성되고 RSS 링크에 해당 도메인이 반영됩니다.
- `tailwind.config.cjs`와 `postcss.config.mjs`에서 수정한 Tailwind 3 설정을 [전역 CSS](../src/styles/global.css) 또는 Vite 설정으로 옮깁니다. Tailwind 4의 지원 브라우저는 Chrome 111+, Safari 16.4+, Firefox 128+입니다. [Tailwind 업그레이드 가이드](https://tailwindcss.com/docs/upgrade-guide)
- 직접 수정한 Astro 콘텐츠 컬렉션은 로더와 함께 `src/content.config.ts`로 옮깁니다. `entry.slug`는 `entry.id`로, `entry.render()`는 `render(entry)`로 바꿉니다. Markdown 플러그인 설정은 `astro.config.mjs`의 `unified()`에 넣습니다. [Astro 콘텐츠 컬렉션 마이그레이션](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-legacy-content-collections)
- 검색에서 `/pagefind/`를 직접 참조했다면 `/pagefind-<버전>/` 경로로 변경합니다. RSS 본문 HTML을 파싱하는 경우 새 출력에서 선택자가 동작하는지 확인합니다.

## ⚙️ 게시물의 머리말 설정

```yaml
---
title: 내 첫 블로그 게시물
published: 2023-09-09
description: 내 새로운 Astro 블로그의 첫 번째 게시물입니다!
image: ./cover.jpg
tags: [Foo, Bar]
category: Front-end
draft: false
lang: ja      # 글의 언어가 src/config.ts의 사이트 언어와 다를 때 지정합니다.
---
```

`cover.jpg`는 Markdown 파일과 같은 폴더에 둡니다. 표지 없이 글을 쓰려면 `image` 필드를 생략합니다.

## 🧩 마크다운 확장 구문

Yurari는 [GitHub Flavored Markdown](https://github.github.com/gfm/)과 다음 확장 기능을 지원합니다.

- GitHub 스타일 알림을 포함한 강조 상자. [예제](../src/content/posts/markdown-extended.md#admonitions)
- GitHub 저장소 카드. [예제](../src/content/posts/markdown-extended.md#github-repository-cards)
- Expressive Code 코드 블록. [예제](../src/content/posts/expressive-code.md) · [문서](https://expressive-code.com/)
- KaTeX 인라인·블록 수식. [예제](../src/content/posts/markdown.md)

## ⚡ 명령어

프로젝트 루트에서 실행합니다.

| Command                             | Action                                           |
|:------------------------------------|:-------------------------------------------------|
| `pnpm install --frozen-lockfile`    | 잠금 파일에 따라 의존성을 설치합니다. |
| `pnpm dev`                          | `localhost:4321`에서 로컬 개발 서버를 시작합니다.      |
| `pnpm build`                        | `dist/`에 정적 사이트와 Pagefind 색인을 생성합니다. |
| `pnpm check`                        | Astro 진단을 실행합니다. |
| `pnpm type-check`                   | Astro 타입을 생성하고 TypeScript 선언을 검사합니다. |
| `pnpm format`                       | Biome으로 코드 형식을 정리합니다. |
| `pnpm preview`                      | 배포하기 전에 로컬에서 빌드 미리보기     |
| `pnpm new-post <filename>`          | 새 게시물 작성                                |
| `pnpm astro ...`                    | `astro add`, `astro check`와 같은 CLI 명령어 실행 |
| `pnpm astro --help`                 | Astro CLI를 사용하여 도움 받기                     |

## 📄 라이선스
이 프로젝트는 MIT 라이선스에 따라 라이선스가 부여됩니다.
