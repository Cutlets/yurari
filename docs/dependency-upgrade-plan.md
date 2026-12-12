# Yurari 의존성 업그레이드 계획

2026-12-12 기준. 목표는 정적 블로그의 기존 글 주소, Markdown 렌더링, 검색을 유지하면서 Astro 7과 Tailwind CSS 4까지 올리는 것이다. 아래 단계는 각각 독립적으로 검증하고 되돌릴 수 있는 변경 단위다.

## 출발점과 목표 버전

Yurari 초기 커밋 `4c407d8`은 Fuwari `6d39b0d`와 같은 파일 트리를 사용한다. 현재 버전은 [package.json](../package.json)과 [pnpm-lock.yaml](../pnpm-lock.yaml)의 루트 importer를 기준으로 했다. 후보 버전은 조사일의 npm 배포본이며, 적용할 때는 해당 버전의 `engines`와 `peerDependencies`를 다시 확인한다.

| 구성 요소 | 현재 | 업그레이드 후보와 제약 |
| --- | --- | --- |
| Node.js / pnpm | Node 고정값 없음 / pnpm 9.14.4 | 기준선에 사용한 Node 22.24.0을 먼저 고정한다. pnpm 12.29.0은 잠금 파일과 설치 스크립트 정책을 별도 변경에서 검증한다. |
| Astro / Svelte | Astro 5.13.10, 어댑터 7.2.3, Svelte 5.39.8 | Astro 6을 경유해 7.5.1로 이동한다. 최종 후보인 `@astrojs/svelte` 9.1.7은 Astro 7과 Svelte 5.43.6 이상(5.x)을 요구한다. Svelte 후보는 5.60.2다. |
| Tailwind / PostCSS | Tailwind 3.4.19, `@astrojs/tailwind` 6.0.2 | Tailwind와 `@tailwindcss/vite`를 4.3.5로 맞춘다. 기존 PostCSS nesting, typography, 클래스 기반 다크 모드를 이관한다. |
| Markdown / 검색 / 전환 | Expressive Code 0.41.4, Pagefind 1.4.0, `@swup/astro` 1.7.0 | 각각 0.44.4, 1.6.0, 1.8.0을 후보로 둔다. Expressive Code의 코어와 플러그인은 함께 올린다. |
| 타입 검사 / 포맷터 | TypeScript 5.9.3, `@astrojs/check` 0.9.6, Biome 2.2.5 | 우선 TypeScript 5.9.3을 유지한다. 검사기 0.9.12와 Svelte 어댑터 9.1.7은 TypeScript 6까지 지원한다. Biome 2.6.10과 설정 스키마는 별도로 검증한다. |

호환 범위는 버전별 배포 메타데이터에서 확인할 수 있다. [Astro 7.5.1](https://registry.npmjs.org/astro/7.5.1) · [Svelte 어댑터 9.1.7](https://registry.npmjs.org/@astrojs%2fsvelte/9.1.7) · [Astro 검사기 0.9.12](https://registry.npmjs.org/@astrojs%2fcheck/0.9.12)

## 업스트림에서 확인한 위험

- Fuwari에는 Astro 6과 Tailwind 4 요청이 열려 있다. 이를 참조하는 PR #763은 Astro를 7.0.2로 올리고 콘텐츠 컬렉션을 옮기지만 Tailwind는 3.4.19로 유지한다. 아직 병합되지 않았고 작성자가 제시한 검증은 개발 서버 실행이다. Yurari에서는 글 URL과 프로덕션 검색까지 비교한다. [이슈 #762](https://github.com/saicaca/fuwari/issues/762) · [PR #763 변경 내역](https://github.com/saicaca/fuwari/pull/763/files)
- `markdown.css`에서 다른 파일에 선언한 `.link`를 `@apply`할 때 간헐적인 빌드 실패가 보고됐다. PR #786의 수정안은 링크 확대 효과까지 보존하지는 않는다. Tailwind 전환 전후에 캐시 없는 빌드를 반복하고 본문 링크의 hover와 focus 상태를 확인한다. [이슈 #766](https://github.com/saicaca/fuwari/issues/766) · [PR #786](https://github.com/saicaca/fuwari/pull/786)
- PR #751은 `LightDarkSwitch`와 아카이브 목록의 타입 오류를 다루며 Svelte 어댑터를 7.2.0으로 내리는 방안을 제시한다. Yurari에서도 같은 위치에서 오류가 재현됐다. 현재 어댑터에서 props 타입을 먼저 바로잡고, 어댑터 변경 때 두 컴포넌트를 다시 검사한다. [PR #751](https://github.com/saicaca/fuwari/pull/751)

## 실행 순서

1. **기준선을 확보한다.** Node 22.24.0과 pnpm 9.14.4의 깨끗한 설치에서 `pnpm install --frozen-lockfile`, `pnpm build`, `pnpm check`를 실행한다. 이번 실측값은 정적 페이지 8개, RSS 항목 5개, Pagefind 색인 6페이지다. 타입 검사에는 `Navbar.astro`의 `client:only` props와 `archive.astro`의 nullable `category` 오류가 있다. 두 건을 고쳐 오류가 0개가 된 커밋을 다음 단계의 기준으로 삼는다.
2. **Astro 5에서 콘텐츠 컬렉션부터 이관한다.** `src/content/config.ts`의 `posts`와 `spec`을 `src/content.config.ts`의 명시적 `glob()` 로더로 옮긴다. 글 라우트의 `entry.slug`, `entry.render()`와 이전·다음 글, RSS의 링크 생성을 함께 점검한다. ID가 바뀌어도 중첩된 `guide/index.md`가 기존 `/posts/guide/`로 열리고 상대 경로 표지 이미지가 표시되는지 확인한다. [Astro 컬렉션 이관 가이드](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-legacy-content-collections)
3. **Tailwind 4로 교체한다.** 현재 통합 6.0.2의 Astro peer 범위는 3~5이므로 Astro 5에서 이 작업을 마친다. `@astrojs/tailwind`를 `@tailwindcss/vite`로 교체하고 `tailwind.config.cjs`, `postcss.config.mjs`, `src/styles/`의 중복 처리를 정리한다. 다크 모드 선택자, 폰트, typography, 중첩 규칙과 파일 간 `@apply`를 점검한다. 스타일 캐시 없이 두 번 빌드하고 모바일·데스크톱의 밝은 테마와 어두운 테마에서 본문 링크와 코드 블록을 비교한다. [Tailwind 4 전환 가이드](https://tailwindcss.com/docs/upgrade-guide)
4. **Astro 6에서 통합 패키지를 맞춘다.** 해당 메이저와 호환되는 Svelte 어댑터, RSS, sitemap, Expressive Code와 아이콘 통합을 선택한다. `astro.config.mjs`의 Vite 설정과 커스텀 코드 블록 플러그인을 점검한다. 각 조합은 peer 경고와 아래 검증 결과를 기록한다. [Astro 6 전환 가이드](https://docs.astro.build/en/guides/upgrade-to/v6/)
5. **Astro 7로 올린다.** Vite 8과 Svelte 어댑터의 지원 범위를 맞춘다. Yurari는 읽기 시간, admonition, GitHub 카드, KaTeX에 remark/rehype 플러그인을 사용하므로 `@astrojs/markdown-remark`와 `unified()`를 명시해 기존 변환을 검증한다. 대표 글에서 제목 앵커, 읽기 시간, 수식, 코드 강조가 렌더링되는지 확인한다. [Astro 7 Markdown 가이드](https://docs.astro.build/en/guides/upgrade-to/v7/#changed-s%C3%A4tteri-is-the-default-markdown-processor)
6. **나머지 의존성과 도구를 정리한다.** `pnpm outdated` 목록을 검색·페이지 전환, Markdown·이미지, 개발 도구로 나눠 갱신한다. Pagefind는 빌드와 검색 클라이언트를 함께 확인하고, Swup은 페이지를 왕복한 후 검색과 테마 전환을 확인한다. pnpm은 별도 커밋에서 `packageManager`와 잠금 파일을 갱신하고 깨끗한 설치에서 Sharp와 Pagefind 바이너리 실행을 확인한다. 보류한 패키지에는 막힌 peer 범위와 재검토 조건을 남긴다.

## 단계별 통과 기준과 복구

- 깨끗한 체크아웃에서 `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm build`가 통과해야 한다. `pnpm build`에는 Pagefind 색인이 포함된다. 검사만 할 때는 파일을 수정하는 `pnpm lint` 대신 `pnpm exec biome ci ./src`의 진단을 기준선과 비교한다.
- `pnpm preview`로 홈, 소개, 아카이브, 기존 글 경로와 표지 이미지를 연다. RSS의 글 링크와 사이트맵을 기준선과 대조한다. `Simple Guides for Fuwari`를 검색해 해당 글로 이동하고, `Draft Example`은 프로덕션 목록·RSS·검색에서 제외되는지 확인한다.
- 실패하면 해당 단계의 코드·설정·잠금 파일을 한 커밋 단위로 되돌린 뒤 같은 Node와 pnpm으로 설치·빌드를 반복한다. 다음 단계에는 통과한 조합만 넘긴다.
