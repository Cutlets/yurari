# Yurari 의존성 업그레이드 계획

2026-12-12 기준으로 1–6단계와 호환되는 후속 업데이트를 완료했다. [이전 단계별 기록](https://github.com/Cutlets/yurari/blob/80c83c52fbc65da7dc807798a91a0e6eeb737732/docs/dependency-upgrade-plan.md)

## 현재 상태

| 구성 | 적용 버전 |
| --- | --- |
| 런타임·도구 | Node.js 26.15.0 LTS, pnpm 12.29.0, TypeScript 6.0.3, Biome 2.6.10 |
| 프레임워크·스타일 | Astro 7.5.1, Vite 8.4.2, Svelte 5.60.2, Svelte 어댑터 9.1.7, Tailwind CSS 4.3.5 |
| 통합 | RSS 4.0.20, 사이트맵 3.7.8, Expressive Code 0.44.4, KaTeX 0.19.1 |
| 검색·전환 | Pagefind 1.6.0, `@swup/astro` 1.8.0, Swup 4.10.0 |

- 콘텐츠 컬렉션을 이관하고 기존 글 주소를 유지했다. 글 사이의 상대 링크, 누락된 표지 오류, 전역 CSS 로딩과 키보드 메뉴 탐색을 개선했다.
- GitHub 스타일 경고문을 지원하고 RSS에 Astro 렌더링 결과를 사용한다. KaTeX는 수식이 있는 페이지에서 로드하고 Pagefind는 버전별 경로를 사용한다.
- 잠금 파일 설치, peer 검사, 타입 검사와 빌드를 통과했다. Chromium 데스크톱·모바일에서 루트와 하위 경로의 검색, 페이지 전환과 렌더링을 확인했다.

## 보류

- **TypeScript 7 업그레이드**. 현재 조합의 Astro 검사기, Svelte 어댑터, Volar, `svelte2tsx`가 선언한 호환 범위를 벗어난다.
- **KaTeX 버전 재지정 제거**. `rehype-katex`와 `micromark-extension-math`의 의존성 범위에 KaTeX 0.19가 포함되면 재지정을 제거할 수 있다.
- **Rolldown 1.4.x 유지**. Vite 8.4.2가 `~1.4.0`을 요구한다.
- **일부 공개 글이 빌드에서 누락되는 문제**. Yurari 검증 빌드에서 재현되지 않았다. [Fuwari 이슈 #757](https://github.com/saicaca/fuwari/issues/757)
