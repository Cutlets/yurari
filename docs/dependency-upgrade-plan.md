# Yurari 의존성 업그레이드 계획

2026-12-12 기준. 목표는 정적 블로그의 기존 글 주소, Markdown 렌더링, 검색을 유지하면서 Astro 7과 Tailwind CSS 4까지 올리는 것이다. 아래 단계는 각각 독립적으로 검증하고 되돌릴 수 있는 변경 단위다.

## 출발점과 목표 버전

Yurari 초기 커밋 `4c407d8`은 Fuwari `6d39b0d`와 같은 파일 트리를 사용한다. 현재 버전은 [package.json](../package.json)과 [pnpm-lock.yaml](../pnpm-lock.yaml)의 루트 importer를 기준으로 했다. 후보 버전은 조사일의 npm 배포본이며, 적용할 때는 해당 버전의 `engines`와 `peerDependencies`를 다시 확인한다.

| 구성 요소 | 현재 | 업그레이드 후보와 제약 |
| --- | --- | --- |
| Node.js / pnpm | Node 26.15.0 LTS / pnpm 12.29.0 | `.nvmrc`가 로컬 Node 버전을 지정한다. Node 26 공식 Linux 바이너리는 `libatomic`에 연결된다. |
| Astro / Svelte | Astro 7.5.1, Vite 8.4.2, 어댑터 9.1.7, Svelte 5.60.2 | Astro와 어댑터는 Node 22.23.4 이상을 요구한다. Node 26.15.0에서 호환성을 확인했다. |
| RSS / 사이트맵 | `@astrojs/rss` 4.0.20, `@astrojs/sitemap` 3.7.8 | 기본 및 하위 경로에서 생성된 XML과 게시물 URL을 대조했다. |
| Tailwind CSS / Vite 플러그인 | Tailwind 4.3.5, `@tailwindcss/vite` 4.3.5 | Astro 메이저 버전을 올릴 때 Vite 플러그인 호환성을 다시 확인한다. |
| Markdown / 검색 / 전환 | Expressive Code 0.44.4, KaTeX 0.19.1, Pagefind 1.6.0, `@swup/astro` 1.8.0, Swup 4.10.0 | Pagefind의 설치 버전을 빌드 출력 및 브라우저 요청 경로에 사용한다. |
| 타입 검사 / 포맷터 | TypeScript 6.0.3, `@astrojs/check` 0.9.12, Biome 2.6.10 | 검사기 0.9.12와 Svelte 어댑터 9.1.7은 TypeScript 6까지 지원한다. Biome 설정 스키마를 2.6.10으로 이관했다. |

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
5. **Astro 7로 올린다.** Vite 8과 Svelte 어댑터의 지원 범위를 맞춘다. 현재 명시한 `unified()` 처리기를 Astro 7과 호환되는 `@astrojs/markdown-remark` 버전에서 검증한다. 대표 글에서 제목 앵커, 읽기 시간, admonition, GitHub 카드, 수식, 코드 강조가 렌더링되는지 확인한다. [Astro 7 Markdown 가이드](https://docs.astro.build/en/guides/upgrade-to/v7/#changed-s%C3%A4tteri-is-the-default-markdown-processor)
6. **나머지 의존성과 도구를 정리한다.** `pnpm outdated` 목록을 검색·페이지 전환, Markdown·이미지, 개발 도구로 나눠 갱신한다. Pagefind는 빌드와 검색 클라이언트를 함께 확인하고, Swup은 페이지를 왕복한 후 검색과 테마 전환을 확인한다. pnpm은 별도 커밋에서 `packageManager`와 잠금 파일을 갱신하고 깨끗한 설치에서 Sharp와 Pagefind 바이너리 실행을 확인한다. 보류한 패키지에는 막힌 peer 범위와 재검토 조건을 남긴다.

## 사용자 동작에 영향을 주는 버그와 개선

2026-12-12에 Fuwari의 이슈·PR을 Yurari `934c019`의 소스와 빌드 산출물에 대조했다. 아래에 인용한 PR은 모두 미병합 상태다. 재현용 글과 설정은 임시 복사본에만 추가했다. 단계 번호는 위의 실행 순서를 따른다.

### 배포 전에 막아야 할 회귀

- **공개 글 누락 · 1단계부터 검사.** 큰 이미지와 수식이 있는 글을 한꺼번에 배포할 때 일부 글의 HTML이 빠졌다는 보고가 있다. Yurari 기본 빌드에서는 공개 글 5개의 HTML과 RSS 항목 5개를 확인했다. 보고자가 추정한 메모리 부족은 확인되지 않았다. 컬렉션 이관 전에 공개 예정 URL 목록을 저장하고, 중첩 글·큰 이미지·수식·초안을 포함한 빌드에서 URL별로 HTML과 RSS 링크를 대조한다. 공개 글 하나라도 빠지거나 초안이 노출되면 배포를 중단한다. [이슈 #757](https://github.com/saicaca/fuwari/issues/757)
- **전역 CSS 누락 · 3단계 Tailwind 교체 전 수정.** `ImageWrapper.astro`의 파일 탐색 범위만 이미지 확장자로 좁히자 빌드는 성공했지만 결과 CSS에서 `.card-base`, `.float-panel-closed`, `--radius-large` 선언이 사라졌다. 공통 레이아웃에서 CSS와 Stylus를 명시적으로 불러온 뒤 이미지 탐색 범위를 좁힌다. 깨끗한 빌드와 미리보기에서 카드·닫힌 메뉴·본문 링크·코드 복사 버튼·글 표지를 확인한다. 기존 #766의 파일 간 `@apply` 문제도 같은 변경에서 재검사한다. [이슈 #775](https://github.com/saicaca/fuwari/issues/775) · [PR #783](https://github.com/saicaca/fuwari/pull/783)
- **재방문자의 검색 중단 · 6단계에서 수정.** 기존 `Navbar.astro`는 고정 경로 `/pagefind/pagefind.js`를 읽었다. 업스트림에서는 브라우저에 남은 구버전 런타임과 새 색인이 섞이면 검색 결과가 나오지 않았다. 빌드 출력과 로더·워커·색인 경로를 설치된 Pagefind 버전에서 함께 파생한다. 이전 빌드에서 검색한 브라우저의 캐시를 유지한 채 새 빌드를 제공하고, 루트와 하위 경로 배포 양쪽에서 글을 검색해 열 수 있어야 한다. [이슈 #774](https://github.com/saicaca/fuwari/issues/774) · [PR #785](https://github.com/saicaca/fuwari/pull/785)

### 기능별 수정과 통과 기준

| 시점 | 확인한 동작 | 작업과 통과 기준 |
| --- | --- | --- |
| 2단계 · 글 사이의 링크 | 테스트 글의 `./markdown.md#overview`가 HTML에 그대로 남아 브라우저가 현재 글 아래의 존재하지 않는 파일을 가리킨다. | 상대 Markdown 링크를 컬렉션의 실제 공개 URL로 변환한다. 같은 폴더와 중첩 `index.md` 대상, 쿼리·앵커, 하위 경로 배포를 검사한다. 외부 링크와 같은 페이지 앵커도 기존 목적지로 이동해야 한다. [이슈 #744](https://github.com/saicaca/fuwari/issues/744) · [PR #784](https://github.com/saicaca/fuwari/pull/784) |
| 2단계 · 누락된 표지 이미지 | 없는 표지를 지정하면 경로를 로그에 남긴 뒤 `await file()`을 호출해 빌드가 `file is not a function`으로 끝났다. | 이미지 조회에 실패한 지점에서 글과 누락 경로를 식별할 수 있는 오류로 종료한다. 표지를 생략한 글은 빌드되고, 잘못된 경로를 고친 글은 표지가 표시돼야 한다. [이슈 #788](https://github.com/saicaca/fuwari/issues/788) · [PR #789](https://github.com/saicaca/fuwari/pull/789) |
| 3단계 · 키보드 탐색 | 닫힌 메뉴를 투명하게 하고 포인터 입력을 끄는 CSS가 Yurari에도 있다. 업스트림은 데스크톱과 모바일에서 Tab 초점이 보이지 않는 컨트롤로 이동하는 것을 확인했다. | 닫힌 패널을 `inert`로 처리하고 버튼의 열림 상태를 동기화한다. 두 화면 폭에서 Tab이 닫힌 패널을 건너뛰고, 열린 패널의 항목에 접근하며, Escape로 닫으면 초점이 버튼으로 돌아와야 한다. Swup으로 글을 왕복한 뒤 반복한다. [이슈 #777](https://github.com/saicaca/fuwari/issues/777) · [PR #782](https://github.com/saicaca/fuwari/pull/782) |
| 5단계 · Markdown 경고문 | 테스트 글에서 `[!IMPORTANT]`가 WARNING으로 표시되고 `[!CAUTION]`은 제목 없는 `<danger>`로 출력됐다. | GitHub 경고문 다섯 종류를 각각 대응하는 directive에 연결한다. Astro 7 전환 전후에 NOTE·TIP·IMPORTANT·WARNING·CAUTION의 제목과 클래스, 기존 `:::note`의 사용자 정의 제목을 비교한다. [이슈 #742](https://github.com/saicaca/fuwari/issues/742) · [PR #746](https://github.com/saicaca/fuwari/pull/746) |

### 렌더링 개선

- **RSS 본문 · 5단계 Markdown 처리기 확정 후.** 사이트와 RSS가 각각 Astro와 `markdown-it`으로 같은 글을 렌더링한다. 현재 `markdown-extended` 글의 RSS 본문에는 `:::note`와 `::github`가 원문 그대로 보인다. Astro가 렌더링한 본문을 피드에서 재사용하고 기존 HTML 정제를 유지한다. 피드 리더에서 경고문 본문·코드·링크가 읽히고, 루트와 하위 경로 배포에서 상대 이미지와 링크가 올바른 절대 URL로 풀리며, RSS가 유효한 XML이어야 한다. [이슈 #426](https://github.com/saicaca/fuwari/issues/426) · [PR #712](https://github.com/saicaca/fuwari/pull/712)
- **수식 없는 페이지의 로딩 비용 · 5단계 이후.** 공통 레이아웃에서 KaTeX CSS를 불러와 홈과 `video` 글도 KaTeX 폰트 정의가 든 스타일시트를 참조한다. 렌더링된 콘텐츠에 수식이 있는 페이지에서만 수식 스타일을 로드하도록 개선한다. 홈·일반 글·수식 글의 CSS 요청과 전송량을 같은 조건에서 비교하고, 일반 글에서 수식 글로 Swup 이동한 뒤에도 인라인·블록 수식이 정상 표시되는지 확인한다. [PR #778](https://github.com/saicaca/fuwari/pull/778)

## 1–6단계 실행 결과

- **1단계 완료.** `.nvmrc`에 Node 22.24.0을 고정했다. Svelte 어댑터 7.2.3에서 테마 버튼과 아카이브 props를 정리해 `pnpm check`의 오류·경고·힌트를 모두 해소했다.
- **2단계 완료.** `posts`와 `spec`을 Content Layer로 이관했다. 이관 전후 정적 페이지 8개, 공개 글 5개, RSS 항목 5개, Pagefind 색인 6개를 대조했다. 공개 글 경로는 `/posts/expressive-code/`, `/posts/guide/`, `/posts/markdown-extended/`, `/posts/markdown/`, `/posts/video/`이며 RSS와 사이트맵도 일치했다.
- 기본 주소와 `/journal/` 하위 경로에서 Chromium으로 실제 검색을 확인했다. 하위 경로 빌드에 중첩 글, 사용자 지정 slug, 2.4 MB 표지, 본문 이미지, 인라인·블록 수식, 초안을 넣어 공개 글 7개의 HTML·RSS·사이트맵이 일치하는지 확인했다. 쿼리·앵커를 포함한 상대 링크로 대상 글을 열었고, 표지를 일부러 누락했을 때 오류에 이미지와 원본 글 경로가 함께 출력됐다.
- **3단계 완료.** Tailwind CSS와 Vite 플러그인 4.3.5로 전환했다. 공통 레이아웃이 전역 CSS와 Stylus를 직접 불러오며 이미지 탐색은 이미지 파일만 읽는다. 캐시가 없는 두 빌드에서 검색 색인 6페이지를 확인했고, 이미지 컴포넌트가 없는 별도 검증 페이지에도 카드·메뉴·Markdown 스타일이 로드됐다.
- Chromium의 데스크톱(1280px)과 모바일(390px)에서 닫힌 메뉴를 Tab으로 건너뛰고, 열린 메뉴에서 Escape를 누르면 초점이 버튼으로 돌아오는 것을 확인했다. 밝은·어두운 테마, Pagefind 검색, Swup 이동, 글 표지와 본문 링크, 코드 복사도 검증했다.
- **4단계 완료.** Astro 6.4.8과 호환되는 Svelte, RSS, 사이트맵, Expressive Code를 설치했다. 기존 `astro-icon` 1.1.5와 `@swup/astro` 1.7.0의 동작도 확인했다. Astro 6.4에서 지원을 중단하기로 한 Markdown 플러그인 옵션은 `@astrojs/markdown-remark` 7.2.0의 `unified()` 설정으로 옮겼다. [Astro 6.4 릴리스](https://astro.build/blog/astro-640/)
- 두 개의 깨끗한 체크아웃에서 잠금 파일로 설치하며 peer 검사를 통과했다. 기본 빌드의 정적 페이지 8개와 Pagefind 색인 6페이지를 확인했고 RSS·사이트맵·`robots.txt`도 이전 산출물과 일치했다. `/journal/`에서는 테스트 글을 포함한 공개 글 7개의 주소를 RSS·사이트맵과 대조했고 `robots.txt`가 하위 경로의 사이트맵을 가리키도록 수정했다. Vite는 Zod 4.6.7의 `@__PURE__` 주석 두 곳을 제거한다는 경고를 냈으며 두 빌드 모두 완료됐다.
- 기본 주소와 `/journal/`을 Chromium의 데스크톱·모바일 화면에서 열어 Svelte 메뉴와 테마, 아카이브 필터, Pagefind 검색과 Swup 이동을 확인했다. Expressive Code의 줄 번호, 코드 접기, 언어 배지와 복사 버튼도 실제로 동작했다.
- **5단계 완료.** Astro 7.5.1, Vite 8.4.2, Svelte 어댑터 9.1.7, Tailwind Vite 플러그인 4.3.5 조합을 확인했다. Markdown은 `@astrojs/markdown-remark` 7.4.0의 `unified()`를 사용하며 GitHub 경고문 다섯 종류와 기존 directive 제목이 표시된다. [Astro 7 전환 가이드](https://docs.astro.build/en/guides/upgrade-to/v7/)
- RSS 본문은 Astro Container로 렌더링한 HTML을 정제해 사용한다. 하위 경로의 글 링크와 최적화된 본문 이미지가 절대 URL로 바뀌고, 경고문·코드·MathML이 피드에 포함되는 것을 확인했다. 잠금 파일 설치, peer 검사, 타입 검사 및 기본·하위 경로 빌드가 통과했다.
- 렌더링된 수식이 있는 글과 소개 페이지에서만 KaTeX 스타일을 요청한다. 기본 홈이 참조하는 CSS 총량은 압축 전 기준 약 29 kB 줄었다. Chromium의 데스크톱·모바일에서 Swup으로 수식이 있는 글에 들어갔다가 홈으로 돌아올 때 KaTeX 스타일이 추가·제거되는 것과 수식 폰트 로딩을 확인했다.
- **6단계 완료.** Pagefind 1.6.0, `@swup/astro` 1.8.0과 Swup 4.10.0, Sharp 0.35.6, Biome 2.6.10을 적용했다. 호환 범위에서 글꼴, Material Symbols, Tailwind typography, OverlayScrollbars, HTML 정제와 AST 관련 패키지도 갱신했다. Biome 설정은 기존 검사 범위를 보존하기 위해 새로 지원하는 Markdown을 제외한다.
- Chromium 데스크톱·모바일에서 루트와 `/journal/` 양쪽을 검증했다. 같은 주소에서 5단계 빌드의 Pagefind 1.4.0으로 검색하고 브라우저 HTTP 캐시를 유지한 채 6단계 빌드로 교체했다. 구버전 파일이 캐시에 남아 있는 동안 새 런타임·워커·색인이 모두 `pagefind-1.6.0/` 경로에서 로드됐다. 검색 결과로 글을 연 뒤 Swup으로 홈에 돌아와 다시 검색했고 테마 유지와 초안 제외도 확인했다. 두 빌드 모두 기존 정적 페이지 8개, RSS 항목 5개, 사이트맵 주소와 Pagefind 색인 6페이지를 확인했다.
- pnpm 12.29.0을 별도 커밋으로 올렸다. 24시간 출시 유예에는 5단계 잠금 파일에 있던 8개 버전만 예외로 두었고, 의존성 설치 스크립트는 `@parcel/watcher`, `esbuild`, `sharp`에 허용했다. 잠금 파일로 새로 설치해 peer 검사, `pnpm check`, Biome 검사, Sharp 이미지 최적화, Pagefind 바이너리 실행을 확인했다. [pnpm 출시 유예 설정](https://pnpm.io/settings/dependency-resolution#minimumreleaseage) · [설치 스크립트 설정](https://pnpm.io/settings/build#allowbuilds)
- TypeScript, 아이콘, HTML 파서, Markdown 플러그인과 KaTeX의 별도 호환성 검증은 아래 후속 검토에 기록했다.

## 보류한 의존성 후속 검토

| 패키지 | 검토 결과 |
| --- | --- |
| TypeScript | 6.0.3을 적용했다. 6.0에서 폐기 예정인 `baseUrl`을 제거하고 별칭 대상 경로를 `tsconfig.json` 기준으로 명시했다. 게시물의 라이선스 설정 import도 기존 `@/` 별칭으로 옮겼다. 7.0.2는 `@astrojs/check`, `@astrojs/svelte`, Volar, `svelte2tsx`가 peer 검사에서 거부했다. 각 도구가 안정판 TypeScript 7에 대한 지원을 선언하면 다시 검증한다. [TypeScript 6.0 릴리스](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/) |
| `parse5` | 8.1.1을 적용했다. 글 사이의 Markdown 링크와 RSS 본문을 처리하는 HTML 파서 API는 그대로 쓸 수 있다. [parse5 API](https://parse5.js.org/) |
| `remark-directive` | 4.0.0을 적용했다. 기존 커스텀 파서로 GitHub 스타일 경고문, 제목이 있는 directive, GitHub 카드, 인라인 스포일러를 렌더링한다. |
| `remark-directive-rehype` | 패키지를 제거했다. Astro 설정에서 불러오는 것은 같은 이름의 저장소 내부 파일이며 커스텀 라벨 처리도 그 파일에 있다. |
| `@rollup/plugin-yaml` | 패키지를 제거했다. Rollup·Vite 설정이나 소스에서 플러그인을 호출하는 곳이 없다. `pagefind.yml`은 Pagefind CLI가 직접 읽는다. |
| `@iconify/svelte` | 5.2.5를 적용했다. 현재 Svelte 5가 peer 범위를 충족하며 기존 아이콘 속성을 그대로 쓴다. |
| `astro-icon` | 1.2.0을 적용했다. 기본 `src/icons/` 디렉터리를 저장소에 포함하고 실제 설치된 Material Symbols 컬렉션 이름을 설정에 명시했다. [Astro Icon 설정](https://www.npmjs.com/package/astro-icon#configuration) |
| KaTeX | 0.19.1을 적용했다. pnpm 카탈로그에서 버전을 관리하고 `rehype-katex` 및 `micromark-extension-math`의 KaTeX만 지정해 렌더러와 CSS·폰트를 같은 버전으로 맞췄다. 두 패키지가 0.19를 정식 지원하면 해당 재지정을 제거한다. [KaTeX 0.19.1 릴리스](https://github.com/KaTeX/KaTeX/releases/tag/v0.19.1) · [rehype-katex 호환성 논의](https://github.com/remarkjs/remark-math/issues/121) |

- Node 22.24.0과 pnpm 12.29.0으로 두 검증 복사본의 잠금 파일 설치, peer 검사, `pnpm build`, `pnpm check`, Biome 검사를 통과했다. 기본 빌드에서 정적 페이지 8개, RSS 항목 5개, Pagefind 색인 6페이지를 확인했다. 하위 경로 검증에는 상대 링크·본문 이미지·경고문·수식이 있는 공개 테스트 글 두 개를 추가했다.
- Chromium 데스크톱·모바일의 루트 및 `/journal/` 미리보기에서 Astro와 Svelte 아이콘, 메뉴 키보드 조작, 검색, Swup 이동, 코드 복사, GitHub 카드와 스포일러를 확인했다. 외부 아이콘 및 GitHub 응답은 테스트 데이터로 제공했다. RSS와 사이트맵의 글 경로를 대조했고, KaTeX는 수식이 있는 글·소개 페이지에서 스타일과 폰트가 로드되고 Swup으로 수식 없는 페이지를 열면 스타일이 제거됐다.
- 새 잠금 파일에서 빠진 `@parcel/watcher`와 `esbuild`의 설치 스크립트 허용 항목을 제거했다. 별도 `pnpm type-check` 명령의 `--isolatedDeclarations` 진단 15건은 TypeScript 5.9 기준선과 일치했다.
- 후속 작업에서 내보내는 상수, 함수, 콘텐츠 컬렉션에 명시적인 선언 타입을 추가해 진단 15건을 해소했다. `pnpm type-check`는 먼저 `astro sync`로 콘텐츠 타입을 생성한다. 새 체크아웃에서 단독 실행, `.d.ts` 생성과 프로덕션 빌드를 확인했다. Chromium 데스크톱·모바일의 루트와 `/journal/`에서 검색, 키보드 메뉴, 테마, Swup 이동, 코드 복사와 수식 렌더링을 다시 검증했다.

### Peer 의존성 확인

`peerDependencies`에 선언된 호스트 패키지의 허용 버전과 잠금 파일에서 실제로 선택된 버전을 대조한다. 현재 TypeScript 6.0.3 조합은 `pnpm peers check`를 통과한다. 임시 복사본의 TypeScript만 7.0.2로 바꾸고 `pnpm install --lockfile-only --strict-peer-dependencies`를 실행하면 Astro 검사기와 Svelte 어댑터, Volar, `svelte2tsx`의 TypeScript 범위를 벗어나 `ERR_PNPM_PEER_DEP_ISSUES`로 실패한다. 변경 없이 잠금 파일에서 설치할 때는 의존성 해석을 건너뛸 수 있으므로 `pnpm peers check`를 따로 실행한다. [pnpm peer 설정](https://pnpm.io/settings/peer-dependencies#strictpeerdependencies)

### 2026-12-12 안정판 재점검

- TypeScript는 6.x 최신 안정판인 6.0.3으로 유지했다. 나머지 직접 의존성 47개와 pnpm 12.29.0은 npm 최신 안정판과 일치했다.
- 잠금 파일에서 상위 패키지의 허용 범위에 해당하는 간접 의존성을 갱신했다. Babel 코어 7.29.17, Terser 5.51.4, Swup 접근성 플러그인 5.3.0, Markdown 파서 `micromark` 4.0.3 등이 포함된다. TypeScript와 Node 타입은 해석 대상에서 제외했다. Vite 8.4.2의 Rolldown 범위 `~1.4.0`에 맞춰 1.4.0을 사용한다. [pnpm update](https://pnpm.io/cli/update)
- Node 22.24.0에서 잠금 파일 설치, peer 검사, `pnpm type-check`, `pnpm check`, Biome, `pnpm build`를 통과했다. Chromium 데스크톱·모바일의 루트와 `/journal/`에서 검색과 초안 제외, Swup 전환 후 키보드 초점, Markdown·KaTeX 렌더링을 확인했다. RSS와 사이트맵의 글 주소 및 Pagefind 색인 페이지 수를 이전 빌드와 대조했다.

### Node.js 26 LTS 전환

- `.nvmrc`를 Node 26.15.0 LTS로 올리고 Node 내장 모듈의 타입 검사용으로 `@types/node` 26.x를 개발 의존성에 명시했다. TypeScript 6.0.3과 pnpm 12.29.0 조합으로 엄격한 엔진·peer 검사와 잠금 파일 설치를 통과했다. [Node.js 26.15.0 릴리스](https://nodejs.org/en/blog/release/v26.15.0)
- 루트와 `/journal/`을 새로 설치하고 `pnpm type-check`, `pnpm check`, Biome, 프로덕션 빌드를 통과했다. Sharp 이미지 최적화와 Pagefind 색인 생성도 실행됐다. Node 22 빌드와 게시물·RSS·사이트맵을 대조하고 Chromium 데스크톱·모바일에서 검색, Swup, 메뉴·테마, Markdown·KaTeX를 확인했다.

## 단계별 통과 기준과 복구

- 깨끗한 체크아웃에서 `pnpm install --frozen-lockfile`, `pnpm peers check`, `pnpm type-check`, `pnpm check`, `pnpm build`가 통과해야 한다. `pnpm build`에는 Pagefind 색인이 포함된다. 검사만 할 때는 파일을 수정하는 `pnpm lint` 대신 `pnpm exec biome ci ./src`의 진단을 기준선과 비교한다.
- `pnpm preview`로 홈, 소개, 아카이브, 기존 글 경로와 표지 이미지를 연다. RSS의 글 링크와 사이트맵을 기준선과 대조한다. `Simple Guides for Fuwari`를 검색해 해당 글로 이동하고, `Draft Example`은 프로덕션 목록·RSS·검색에서 제외되는지 확인한다.
- 실패하면 해당 단계의 코드·설정·잠금 파일을 한 커밋 단위로 되돌린 뒤 같은 Node와 pnpm으로 설치·빌드를 반복한다. 다음 단계에는 통과한 조합만 넘긴다.
