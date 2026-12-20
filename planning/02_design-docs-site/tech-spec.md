# Poppang Design 2차: 문서 사이트

- 프로젝트: design-system (PopPang-DesignSystem)
- 브랜치: PopPang-DesignSystem `feature/design-docs-site` (main `d30c4ad`에서 땀, PR #1 https://github.com/team-PopPang/PopPang-DesignSystem/pull/1 로 main에 merge commit `8eb0cd5`, 합친 뒤 브랜치 지움)
- 상태: 배포 (단계 8/8, `3f8f819`, 태그 `v0.3.0` · 릴리스 노트 `v0.3.0.md`) 2026-11-29
- 작성일: 2026-11-29
- 출처: 사용자 요청(2026-11-29) "1차정리후 2차 테크스킬 이어서", 이전 요청(2026-11-28) "seed design처럼 poppang design을 문서로 만들고 렌더링해서보여주는거 … seeddesign이 문서사이트, 또 라이브러리랑 mcp 등 어떤거 지원하는지 분석해서 기획에 보강해", "AI로 코드분석하고 문서사이트에 선택적으로추가하는느낌으로갈거야", 1차 테크 스펙 로드맵 2차 행(`design-system/01_design-system-tokens`)
- 같은 내용: `tech-spec.html` · 아티팩트 https://claude.ai/artifact/L35J7A9d9fLvWnFrDMf8E7

PopPang-DesignSystem 저장소 안에 `docs/` 정적 문서 사이트(Astro + Fumadocs)를 두는 기능이에요. 토큰 값은 커밋된 `dist/json/tokens.json`, 사이트 테마는 `dist/web/poppang-tokens.css`, 지원 상태는 `STATUS.md`에서 빌드 때 읽어요. 앱 세트 69개 · 웹 세트 14개 토큰을 스와치 · 표 · 견본으로 렌더링해 보여 주고, 빌드한 사이트는 별도 공개 저장소의 GitHub Pages로 게시해요.

## 한눈에 보기: 목표 · 동작 · 구조 · 경계

PopPang-DesignSystem main `d30c4ad`(v0.2.0), seed-design `1de4a04` 기준이에요.

### ① 목표: 토큰 · 셸 테마 · 지원 상태를 읽어 9쪽을 그려요

![① 목표: 토큰 · 셸 테마 · 지원 상태를 읽어 9쪽을 그려요](images/overview-1.svg)

```text
tokens.json 83개 ──┐
poppang-tokens.css ─┼→ docs:build → docs/out
STATUS.md 9×4 ─────┘
쪽 9개: 홈 · 색 · 타이포 · 간격 · 반경 · 토큰 레퍼런스
· 통일 규칙 · 플랫폼 지원 · 설치 안내 자리
/tokens/tokens.json · /api/search.json
```

- 사이트는 YAML 원천이나 생성기를 직접 부르지 않아요(D-37).
- 토큰 미리보기는 tokens.json의 hex를 인라인으로 칠해서 셸 테마와 상관없어요.

### ② 동작: 후보 표에서 고른 값만 쪽에 나와요

![② 동작: 후보 표에서 고른 값만 쪽에 나와요](images/overview-2.svg)

```text
candidates.md 채택 · 수정
→ tokens/app · tokens/web
→ npm run generate → check
→ npm run docs:build
MDX에 hex · px를 쓰지 않아요 (content-literals 검사)
제외 행은 사이트에 없어요
후보 표는 README 링크로만
```

- 값을 바꾸면 사이트는 다시 빌드만 해요. MDX는 새 분류가 생길 때만 고쳐요(R17).
- 1차 D-30의 "AI 분석 → 사람이 고른 것만 문서에"를 MDX 쪽에도 그대로 적용해요.

### ③ 구조: 생성기 옆에 docs 워크스페이스를 둬요

![③ 구조: 생성기 옆에 docs 워크스페이스를 둬요](images/overview-3.svg)

```text
npm workspaces ["docs"]
astro 7.4.13 · @fumadocs/astro 0.3.0 · fumadocs-core 정확 고정
정적 .astro 토큰 컴포넌트 6개
검색 island 1개 (client:idle)
셸 테마 --pp-* (poppang-tokens.css)
site · base /poppang-design
```

- fumadocs-ui 없이 정적 자체 셸이에요(D-34). 브라우저 JS는 검색 하나뿐이에요.
- 하위 경로 `/PopPang-DesignSystem`은 저장소 이름에 따라요(D-120).

### ④ 경계: 보여 주기만 하고, 배포는 이 저장소의 Pages예요

![④ 경계: 보여 주기만 하고, 배포는 이 저장소의 Pages예요](images/overview-4.svg)

```text
× llms · MCP · Skill (4차)
× 설치 안내 내용 (3차)
× 컴포넌트 · 라이브 예제 (5차~)
× 다크 토글 · Sanity · Storybook · 과거 버전 · 다국어
→ 이 저장소의 GitHub Pages (소스도 공개)
```

- 저장소가 공개라서 무료 요금제로도 Pages를 써요. CI가 `docs/out`을 이 저장소의 Pages로 게시해요(D-120).
- 4차 llms 라우트는 `docs/src/pages/llms.txt.ts` 등을 더하면 붙일 수 있는 구조예요.

## 요약

Poppang Design 문서 사이트를 PopPang-DesignSystem의 `docs/` 워크스페이스로 만드는 2차 계획이에요. 사용자가 Q2(자체 셸) · Q3(웹 세트 CSS 테마) · Q4(공개 저장소 GitHub Pages) · Q8(후보 표 싣지 않음)에 답했고, 2026-11-29에 체크리스트를 승인하며 나머지 질문의 추천을 채택했어요.

### 범위

- 한다
  - `docs/` 워크스페이스에 사이트 골격, 정적 셸(머리 · 사이드바 · 목차), 정적 검색을 만들어요(D-33 · D-34).
  - 9쪽: 홈, 색, 타이포, 간격, 반경, 토큰 레퍼런스, 통일 규칙, 플랫폼 지원, 설치 안내 자리.
  - `/tokens/tokens.json`을 게시해요.
  - 빌드 결과 검사 `docs:check`와 CI 워크플로, 이 저장소의 GitHub Pages 배포를 둬요(D-120 · D-44).
  - README · STATUS를 갱신해요.
  - 1차 D-30을 문서에 적용해요: MDX에는 값을 쓰지 않고 컴포넌트가 tokens.json에서 꺼내요.
- 안 한다
  - llms.txt · MCP · Skill(4차), 설치 안내 실제 내용(3차, 2차는 자리만), 컴포넌트 · 라이브 예제(5차 이후)
  - 다크 모드 토글, Sanity, Storybook, 과거 버전 문서, 다국어
  - 토큰 상세 쪽(seed `reference/[id].astro`), 복사 버튼 · 펼침 위젯(seed `widgets.ts`)
  - 후보 표를 사이트에 싣는 일(D-40)
  - 원천 · 생성기 · dist 변경, 앱 코드(1차 D-15)
- 정하지 않은 것
  - 공개 저장소 이름과 배포 인증 방식(Q15). 이름이 사이트 하위 경로를 정해요
  - 글꼴 파일을 넣을지(Q10, 라이선스 확인 못 함)
  - 웹 색 12개와 앱 역할의 뜻 대응(디자이너 확인, 1차에서 이어짐)
  - 쪽 본문 문구를 누가 검토할지

seed 문서 사이트에서 가져올 것 · 줄일 것 · 뺄 것이에요.

| seed 파일 · 컴포넌트 | 팝팡 | 이유 | 근거 |
| --- | --- | --- | --- |
| `astro.config.ts`(site · outDir · satteri · react + fumadocs · tailwind vite) | 줄여요: `outDir ./out` · `integrations [react(), fumadocs()]` · `compressHTML: true` · `site` · `base`, Tailwind 없음 | 최소 설정, Astro 7 공백 문제 | 근거 1 주제 1, 근거 2 §3 |
| `src/content.config.ts` + `sections.ts`(10섹션) | 줄여요: 컬렉션 `docs` · `docs-meta` 하나 | 섹션이 하나 | seed `content.config.ts:5-24` |
| `src/content/source.ts`(776줄) | 줄여요: loader · page tree · 검색 문서만 | 쪽 9개 | seed `source.ts:19-25, 737-775` |
| `src/pages/[...slug].astro` | 가져와요 | 모든 쪽을 한 라우트로 | seed `[...slug].astro:15-25` |
| `DocsShell` · `DocsArticle` · `PrevNext` | 줄여요: `DocsLayout.astro` 하나 | 쪽이 적음 | seed `src/layouts/*` |
| `DocsNav.tsx`(380줄 island) · `ClientRouter` | 줄여요: 정적 `Sidebar.astro` | JS 없이 page tree | seed `DocsShell.astro:62-83` |
| `Toc.tsx`(scroll-spy island) | 줄여요: 정적 `Toc.astro` | JS 줄임 | seed `Toc.tsx:9, 44-60` |
| `global.css`(tailwind · seed CSS · `fd-*` · prose) | 줄여요: 일반 CSS + `--pp-*` | D-35 | seed `global.css:1-34` |
| `lib/rootage.ts` + `resolveToken` | 줄여요: `docs/lib/tokens.ts`가 JSON import만 | tokens.json에 `resolved` · `aliasChain`이 있음 | seed `lib/rootage.ts:1-22` |
| `token-reference` · `token-table` · `token-cell` | 줄여요: `TokenTable.astro` + `TokenPreview.astro`, 체인은 한 줄 | 체인 최대 2단계 | seed `token-cell.tsx:17-20` |
| `color-grid` · `color-swatch` | 줄여요: `ColorSwatchGrid.astro`(세트 · 분류로 거름, 라이트만) | 숫자 단계 이름이 없고 다크 값이 없음 | seed `color-grid.tsx:17-35` |
| `src/mdx/components.ts` 등록부 | 빼요: MDX마다 import(D-48) | 단계끼리 파일이 겹치지 않게 | seed `components.ts` |
| `pages/rootage/[...path].ts` | 가져와요(이름 바꿈): `docs/src/pages/tokens/tokens.json.ts` | 공통 데이터 게시 | seed `rootage/[...path].ts:8-27` |
| `api/search.json.ts` · `search/*` · `tokenizer.ts` | 줄여요: 쪽 + 토큰 색인, 작은 다이얼로그 | 문서 하나 | seed `search.json.ts:50-65` |
| `ProgressBoardTable` · Sanity | 줄여요: `PlatformStatusTable.astro` + STATUS.md | 원격 CMS 불필요 | 근거 3 |
| llms 라우트 · 룰 13개 | 빼요(4차) | 범위 | 근거 1 주제 8 |
| prod/alpha Cloudflare 워크플로 · `docs-test.yml` | 줄여요: `docs.yml` 하나, 배포는 이 저장소의 Pages | D-120 | 근거 1 주제 6 · 7 |
| (없음) 타이포 견본 · 간격 막대 · 반경 상자 | 더해요 | "렌더링해서 보여주는" 요청 | 1차 근거 5 |

### 남은 결정

없음. Q16은 사용자가 추천(A)을 골랐어요. 2026-11-29 승인 때 Q1 · Q5 · Q6 · Q7 · Q9 · Q10 · Q11 · Q12 · Q13 · Q14 · Q15의 추천을 채택했어요.

### 확인 못 한 것

| 무엇 | 왜 못 했나 | 영향 받는 곳 | 확인할 방법 |
| --- | --- | --- | --- |
| `@fumadocs/astro` 공식 지원 상태, Astro 7 릴리스 날짜와 Node 24 명시 지원 | 설치 문서에 표기가 없고 engines `>=22.23.4`만 확인했어요 | D-34, D-38, R1 | fumadocs 릴리스 노트, Astro CHANGELOG |
| Astro peer 하한이 패키지마다 달라요(`@fumadocs/astro` `^7.4.0`, `@astrojs/mdx` · Starlight `^7.2.10`) | 지금 7.4.13이라 충돌은 없어요 | D-38 | 버전을 올릴 때 확인 |
| 비공개 저장소의 Actions 분 한도(Free 조직) | 조사하지 않았어요 | D-44 | GitHub 요금 문서 · 조직 사용량 |
| S-CoreDream · Pretendard 재배포 라이선스 | 1차에서 이어져요 | Q10, R10 | 라이선스 원문 |
| 앱 굵기 번호 → CSS 숫자, 웹 굵기 숫자 대응 | 근거가 없어요(1차에서 이어짐) | Q11, R10 | 디자이너 확인 |
| 웹 색 12개와 앱 역할의 뜻 대응, 웹 brand #E8503C를 누가 정했는지 | 이름만 같은 기준이에요(1차에서 이어짐) | D-39, R13, R8(셸 강조색) | 디자이너 · 웹 담당자 확인 |
| seed가 Next → Astro, fumadocs-ui → 자체 셸로 옮긴 이유 | 문서에 없어요 | D-34 | seed 커밋 이력 |
| Astro 7 `compressHTML` 기본값이 표 · 인라인 코드에 주는 영향 | 빌드해 보지 않았어요 | D-47 | 2단계에서 비교 |

## 개념 정리

| 개념 | 한 줄 뜻 | 이 기능에서 왜 필요한가 | 자세한 곳 |
| --- | --- | --- | --- |
| 토큰 JSON | `$generated.sourceVersion` `0.2.0`, `sets`, 토큰 83개(id · set · kind · category · collection · description · values · resolved · aliasChain · platforms · names{swift, kotlin, reactNative, css})예요 | 사이트가 읽는 토큰 데이터예요 | 근거 3 |
| 앱 세트 / 웹 세트 | 69개(팔레트 13 · 역할 14 · 간격 9 · 반경 3 · 글자 크기 11 · 행간 1 · 자간 1 · 굵기 5 · 기본 굵기 11 · 글꼴 1) / 14개(역할 12 · 반경 1 · 글꼴 1)예요 | 표와 스와치 줄을 세트별로 나눠요 | 1차 D-29 |
| 이름이 같은 토큰 | `$color.role.brand`(앱 #FF7A00 · 웹 #E8503C), `$color.role.text-strong`(#000000 · #2A211B), `$font-family.base`(S-CoreDream · Pretendard). 값은 독립이에요 | 통일 규칙 쪽에서 나란히 놓을 대상이에요 | 근거 3 |
| alias 체인 | `aliasChain` 배열이에요. 앱 역할은 2단계(`brand` → `main-orange`), `tab-selected`와 웹은 1단계예요 | 펼침 위젯 없이 한 줄로 충분해요 | seed `token-cell.tsx:17-20` |
| 플랫폼 상태 값 | ready · in-progress · not-ready · deprecated · not-planned, STATUS.md 9행 × 4열(iOS · Android · React Native · 웹)이에요 | 플랫폼 지원 쪽의 값이에요 | 근거 3 |
| content collection · meta.json · page tree | `pageLoader()` · `metaLoader()`(`@fumadocs/astro/loaders`) → `toFumadocsSource` → `loader`. meta.json `pages`가 순서예요 | 사이드바 순서와 쪽 목록이에요 | 근거 2 주제 1 |
| island | 브라우저에서 hydrate되는 React 컴포넌트예요. 그 밖은 JS 없는 정적 HTML이에요 | 검색만 island예요(D-34) | 근거 1 주제 2 |
| 정적 엔드포인트 | `docs/src/pages/<이름>.json.ts`의 `GET`이 빌드 때 파일 하나를 만들어요 | `/tokens/tokens.json` · `/api/search.json` | 근거 2 주제 2 |
| site · base | 사이트 주소와 하위 경로예요. GitHub Pages 프로젝트 사이트는 `/<저장소 이름>/` 아래에 걸려요 | 이 저장소의 Pages(D-120)에서 링크가 맞아야 해요 | 근거 2 주제 4 |
| 빌드 결과 검사 | `docs/out`의 HTML · JSON을 읽어 tokens.json과 개수 · 값 · 바이트를 대조해요 | 단계 완료 조건이에요(R18) | D-46 |

## 요구사항과 동작

| 번호 | 조건 | 결과 | 예외 · 비고 | 결정 |
| --- | --- | --- | --- | --- |
| R1 | 루트에서 `npm install` 뒤 `npm run docs:build`(만들 명령) | `docs/out/`에 정적 사이트가 생겨요 | 사이트는 npm workspaces의 `docs` 패키지, Node 24 | D-33, D-25 |
| R2 | 사이트 의존성 설치 | `astro` 7.4.13 · `@fumadocs/astro` 0.3.0 · `fumadocs-core`는 정확 고정, `@astrojs/react` · `react` · `react-dom`은 캐럿 | 올릴 때 peer(`astro ^7.4.0`, `fumadocs-core ^16.18.3`)를 함께 확인. `@astrojs/mdx` · `satteri`는 `@fumadocs/astro`가 dependencies로 가져와 따로 넣지 않아요 | D-38 |
| R3 | 사이트를 더한 뒤 `npm test` · `npm run generate` · `npm run check` | 1차 42개 테스트가 그대로 통과하고 `check`는 종료 코드 0이에요. 사이트는 `dist/`를 쓰지 않아요 | 루트 `npm test`가 `docs/test/*.test.ts`도 함께 실행 | D-37, D-46 |
| R4 | 사이트가 토큰을 읽을 때 | `docs/lib/tokens.ts`가 `dist/json/tokens.json`을 빌드 때 import해요. YAML 원천 · 생성기는 import하지 않아요 | 사이트 빌드는 `npm run generate`를 돌리지 않아요 | D-37, D-23 |
| R5 | `/tokens/tokens.json`을 요청하면 | `dist/json/tokens.json`과 바이트가 같은 파일이 와요 | 다른 JSON 경로는 만들지 않아요 | D-23 |
| R6 | 토큰 레퍼런스 쪽 | 앱 세트 표(이름 · 미리보기 · 값 · alias 체인 · Swift · Kotlin · React Native · 설명) 69행과 웹 세트 표(이름 · 미리보기 · 값 · CSS 변수 · 설명) 14행. 행마다 앵커가 있어요 | `names`가 null인 칸은 "—". 모드가 하나라 첫 모드 값을 보여요 | D-39 |
| R7 | 어느 쪽이든 열면 | 왼쪽 사이드바(meta.json 순서), 본문, 오른쪽 목차(h2 · h3), 머리에 원천 버전 `0.2.0`이 보여요 | 다크 토글 없음. 목차의 현재 위치 표시는 6차 결정 33(CSS만)으로 더했어요 | D-34 |
| R8 | 사이트 셸의 색 · 글꼴 | `dist/web/poppang-tokens.css`의 `--pp-*`로 칠해요. 글꼴은 `var(--pp-font-family-base), system-ui` | 토큰 미리보기는 tokens.json의 resolved hex를 인라인으로 칠해서 셸 테마와 상관없어요 | D-35 |
| R9 | 색 쪽 | 스와치 세 줄(앱 팔레트 13 · 앱 역할 14 · 웹 역할 12, 칸마다 이름 · hex)과 앱 역할 표(역할 → 팔레트 · 설명) | `tab-selected`는 팔레트 없이 #A3172B. 1차 로드맵의 "앱 · 웹 두 줄"은 웹에 팔레트가 없어 세 줄로 바꿨어요 | D-50, D-39 |
| R10 | 타이포 쪽 | 앱 세트 11 스타일 견본을 크기 · 기본 굵기 · 행간 1.4 · 자간 0.02로 실제 렌더해요. 굵기 이름 5개 표, 글꼴 패밀리(앱 S-CoreDream · 웹 Pretendard)도 둬요 | 글꼴 파일이 없으면 대체 글꼴(D-42). 굵기 대응(D-43) | D-42, D-43 |
| R11 | 간격 · 반경 쪽 | 간격 9개는 값 길이의 막대, 반경은 앱 3 · 웹 1을 상자로 보이고 표를 둬요 | 웹 세트에는 간격이 없어요 | D-39 |
| R12 | 플랫폼 지원 쪽 | STATUS.md 표(9행 × iOS · Android · React Native · 웹)를 빌드 때 읽어 같은 값으로 보여요 | 행을 못 읽거나 상태 5개 밖 값이면 빌드가 실패해요 | D-41 |
| R13 | 통일 규칙 쪽 | 규칙 글(1차 D-14 iOS 기준 통일, 1차 D-29 웹 독립, 1차 D-30 값 고르는 절차)과, 이름이 같은 3개의 앱 · 웹 값을 나란히 보여요 | Android 차이 표는 README에만 두고 링크해요 | D-39 |
| R14 | 설치 안내 쪽 | 자리만: 플랫폼 4개(iOS · Android · React Native · 웹) 제목과 "3차에서 채워요" | 실제 내용은 3차 | D-21 |
| R15 | 머리 검색 상자에서 찾으면 | 쪽 제목 · 본문과 토큰 id(`$color.role.brand`)로 찾고, 토큰은 레퍼런스 쪽 해당 행 앵커로 가요 | 정적 `/api/search.json` 하나. 기본 토크나이저로 한글 낱말이 찾아져요. 컴포넌트가 그린 표 글자는 쪽 색인에 들어가지 않고, 토큰은 토큰 색인(id · 이름 · 설명)으로 찾아요 | D-45, D-51 |
| R16 | MDX 쪽을 쓸 때 | 토큰 값(hex · px)을 MDX에 직접 쓰지 않아요. 후보 표의 제외 행 id와 "지금 코드 값"은 사이트에 나오지 않아요 | MDX에 hex · px 리터럴이 있으면 `npm test -- content-literals` 실패. 제외 행 검사는 id 정확 일치예요(`sub-orange`와 `sub-orange2`를 구분) | D-30, D-40 |
| R17 | 후보 표 → 원천 → `npm run generate`로 값을 바꾼 뒤 | 사이트를 다시 빌드하기만 하면 쪽이 바뀌어요. MDX는 새 분류가 생길 때만 고쳐요 | | D-30, D-23 |
| R18 | `npm run docs:check`(만들 명령, 이름 필터 가능) | `docs/out`을 읽어 쪽 9개, 토큰 83개 앵커, 스와치 칸 39개(칸마다 토큰 id와 resolved hex가 tokens.json과 같음), JSON 바이트, 검색 색인의 토큰 id를 확인해요 | 빌드 뒤에만 돌려요 | D-46 |
| R19 | push · PR이 생기면 | CI가 `npm ci` → `npm test` → `npm run check` → `docs:build` → `docs:check` → `docs/out` 산출물 업로드를 해요. main push면 `docs/out`을 이 저장소의 GitHub Pages로 게시해요 | `actions/deploy-pages` | D-44, D-120 |
| R20 | README · STATUS를 열면 | README에 docs 명령 3개 · `docs/` 폴더 · 로드맵 2차 상태 · 사이트 주소 · 고친 기획 링크가 있고, STATUS의 "문서 사이트" 행이 갱신돼 있어요 | `docs-tables` 테스트는 그대로 통과 | D-36 |
| R21 | 범위 밖 | llms · MCP · Skill, 설치 내용, 컴포넌트, 다크 토글, Sanity, Storybook, 과거 버전, 다국어 | 4차 llms 라우트를 막지 않는 구조 | D-21 |
| R22 | 사이트가 하위 경로에 걸릴 때 | `site: "https://team-poppang.github.io"` · `base: "/PopPang-DesignSystem"`이고, 내부 링크 · 검색 결과 · `/tokens/tokens.json` 경로가 base를 붙여 동작해요 | 저장소 이름이 바뀌면 base도 바꿔요 | D-120 |

## 구현 설계

![Poppang Design 2차 문서 사이트 아키텍처 (안)](images/design-docs-site-arch-plan.svg)

```text
범례 (안): + 추가   ~ 변경   - 삭제   (그대로) 바꾸지 않고 씀   지운 멤버는 [-…-]

CI 7단계                             + .github/workflows/docs.yml  test · check → docs:build · docs:check · main이면 docs/out을 공개 저장소에 올림
배포 대상 7단계 · 공개               + team-PopPang/poppang-design  공개 저장소 · GitHub Pages (Q15)
저장소 루트                          ~ package.json · package-lock.json  workspaces [docs] · docs:dev · docs:build · docs:check (2단계)
                                     ~ .gitignore  docs/out · docs/.astro (2단계)
                                     ~ README.md · STATUS.md  docs 명령 · 기획 링크 · 문서 사이트 행 (8단계)
테스트                               + docs/test/tokens-lib · status-lib  1단계 · 루트 npm test가 실행
                                     + docs/test/content-literals  3단계 · MDX에 hex · px 금지
                                     + docs/test/readme-docs  8단계
                                     + docs/checks/*.check.mjs · vitest.out.config.mjs  npm run docs:check · docs/out 대조 (2~6단계)
                                     (그대로) test/ 11파일  1차 테스트 42개 그대로
문서 사이트 · 설정 2단계             + docs/package.json · astro.config.mjs  astro 7.4.13 · @fumadocs/astro 0.3.0 고정 · site · base(/poppang-design) · outDir ./out
                                     + docs/tsconfig.json · docs/src/content.config.ts  docs · docs-meta 컬렉션
문서 사이트 · pages                  + docs/src/pages/[...slug].astro  2단계 · getStaticPaths · MDX 렌더
                                     + docs/src/pages/api/search.json.ts  2단계 · 쪽 + 토큰 83 색인
                                     + docs/src/pages/tokens/tokens.json.ts  3단계 · /tokens/tokens.json
문서 사이트 · layouts · shell 2단계  + DocsLayout.astro · global.css  머리 · 사이드바 · 본문 · 목차 · --pp-* 셸 테마
                                     + SiteHeader · Sidebar · Toc (.astro)  정적 · JS 없음
                                     + SearchDialog.tsx  유일한 island · client:idle
문서 사이트 · content                + meta.json · index.mdx  2단계 · 쪽 순서 한 번에
                                     + foundations/tokens.mdx  3단계
                                     + foundations/color.mdx  4단계
                                     + typography · spacing · radius.mdx  5단계
                                     + unification · platforms · installation.mdx  6단계
문서 사이트 · components tokens      + TokenTable · TokenPreview  3단계 · 세트별 열
                                     + ColorSwatchGrid  4단계 · 스와치 세 줄
                                     + TypeSpecimen  5단계 · 11 스타일 견본
                                     + SameNameCompare · PlatformStatusTable  6단계 · 같은 이름 3 · STATUS 9×4
문서 사이트 · lib                    + docs/lib/tokens.ts  1단계 · getTokens · sameNameTokens · typographyStyles
                                     + docs/lib/status.ts  1단계 · parseStatus
                                     + docs/src/content/source.ts  2단계 · fumadocs-core loader · page tree
dist                                 (그대로) dist/json/tokens.json  83개 · 읽기만
                                     (그대로) dist/web/poppang-tokens.css  웹 세트 --pp-*
생성기                               (그대로) scripts/check.mjs  dist가 원천과 같은지
원천                                 바뀌지 않음

흐름: .github/workflows/docs.yml → team-PopPang/poppang-design(docs/out 푸시(main)), docs/src/pages/[...slug].astro → DocsLayout.astro · global.css(감쌈), DocsLayout.astro · global.css → SiteHeader · Sidebar · Toc (.astro)(배치), DocsLayout.astro · global.css → dist/web/poppang-tokens.css(--pp-* import), SiteHeader · Sidebar · Toc (.astro) → SearchDialog.tsx(island), SearchDialog.tsx → docs/src/pages/api/search.json.ts(/api/search.json), foundations/tokens.mdx → TokenTable · TokenPreview(import), foundations/color.mdx → ColorSwatchGrid(import), typography · spacing · radius.mdx → TypeSpecimen(import), unification · platforms · installation.mdx → SameNameCompare · PlatformStatusTable(import), TokenTable · TokenPreview → docs/lib/tokens.ts(getTokens()), SameNameCompare · PlatformStatusTable → docs/lib/status.ts(parseStatus()), docs/lib/tokens.ts → dist/json/tokens.json(빌드 때 import)
```

- 단계 표시가 붙은 상자는 그 단계에서 만들어요. 상자를 단계별로 나눠서 단계끼리 같은 파일을 겹쳐 고치지 않게 했어요.
- "docs/out 푸시"는 호출이 아니라 배포 파일 흐름이에요.

| 레이어 | 추가 | 변경 | 그대로 씀 |
| --- | --- | --- | --- |
| CI · 배포 대상 | `.github/workflows/docs.yml`, 공개 저장소 `team-PopPang/poppang-design`(Q15) | 없음 | 없음 |
| 저장소 루트 | 없음 | `package.json`(workspaces `["docs"]`, 만들 명령 `docs:dev` · `docs:build` · `docs:check`), `package-lock.json`, `.gitignore`(`docs/out`, `docs/.astro`), `README.md`, `STATUS.md` | `.nvmrc` 24 |
| 원천 · 생성기 · dist | 없음 | 없음 | `tokens/`, `analysis/candidates.md`, `src/`, `scripts/check.mjs`, `dist/json/tokens.json`, `dist/web/poppang-tokens.css` (`d30c4ad`) |
| 문서 사이트 · 설정 | `docs/package.json`, `docs/astro.config.mjs`, `docs/tsconfig.json`, `docs/src/content.config.ts` | 없음 | 없음 |
| 문서 사이트 · lib | `docs/lib/tokens.ts`, `docs/lib/status.ts`, `docs/src/content/source.ts` | 없음 | 없음 |
| 문서 사이트 · content | `docs/content/meta.json`, `index.mdx`, `foundations/{color,typography,spacing,radius,tokens,unification}.mdx`, `platforms.mdx`, `get-started/installation.mdx` | 없음 | 없음 |
| 문서 사이트 · components | `docs/src/components/shell/{SiteHeader,Sidebar,Toc}.astro`, `docs/src/components/search/SearchDialog.tsx`, `docs/src/components/tokens/{TokenTable,TokenPreview,ColorSwatchGrid,TypeSpecimen,SameNameCompare,PlatformStatusTable}.astro` | 없음 | 없음 |
| 문서 사이트 · pages · layouts | `docs/src/pages/[...slug].astro`, `docs/src/pages/tokens/tokens.json.ts`, `docs/src/pages/api/search.json.ts`, `docs/src/layouts/DocsLayout.astro`, `docs/src/styles/global.css` | 없음 | 없음 |
| 테스트 | `docs/test/{tokens-lib,status-lib,content-literals,readme-docs}.test.ts`, `docs/vitest.out.config.mjs`, `docs/checks/{shell,tokens,color,foundations,rules-status}.check.mjs` | 없음 | `test/` 11파일 42개, `test/helpers/candidates.mjs`(제외 행 대조) |

사이트 정보 구조예요(meta.json 순서).

| 경로(base 뒤) | 제목 | 들어갈 컴포넌트 |
| --- | --- | --- |
| `/` | 홈 | 글: 두 세트 소개, 쪽 링크 |
| `/foundations/color` | 색 | `ColorSwatchGrid`(앱 팔레트 · 앱 역할 · 웹 역할), `TokenTable set=app kind=color category=role` |
| `/foundations/typography` | 타이포 | `TypeSpecimen`, `TokenTable set=app kind=font-weight`, 글꼴 패밀리 표(세트별) |
| `/foundations/spacing` | 간격 | `TokenTable set=app kind=dimension`(막대 미리보기) |
| `/foundations/radius` | 반경 | `TokenTable set=app kind=radius`, `TokenTable set=web kind=radius`(상자 미리보기) |
| `/foundations/tokens` | 토큰 레퍼런스 | `TokenTable set=app`(69), `TokenTable set=web`(14) |
| `/foundations/unification` | 통일 규칙 | 규칙 글, `SameNameCompare`, README Android 차이 표 링크 |
| `/platforms` | 플랫폼 지원 | `PlatformStatusTable` |
| `/get-started/installation` | 설치 안내 | 글: 플랫폼 4개 제목과 "3차에서 채워요" |
| `/tokens/tokens.json` · `/api/search.json` | (엔드포인트) | `tokens.json.ts` · `search.json.ts` |

토큰 렌더링 컴포넌트 설계예요. 데이터 흐름은 `dist/json/tokens.json` →(빌드 때 import) `docs/lib/tokens.ts` → `.astro` 컴포넌트(정적 렌더) → MDX가 import해서 놓는 순서예요.

| 단위 | props · 함수 | 하는 일 |
| --- | --- | --- |
| `docs/lib/tokens.ts` | `getTokens({ set?, kind?, category?, idPrefix? })`, `getToken(set, id)`, `anchorId(token)` → `token-<set>-<id 정리>`, `displayValue(token)`, `sameNameTokens()` → 3개, `typographyStyles()` → 11개, `sourceVersion()` | tokens.json을 거르고 묶는 순수 함수예요. astro · fumadocs를 import하지 않아 루트 vitest로 검사해요 |
| `docs/lib/status.ts` | `parseStatus(md)`, `getStatus()`(STATUS.md `?raw`) | 1차 `docs-tables.test.mjs:10-17`과 같은 규칙(6칸 · 행 이름 9개). 어긋나면 throw |
| `TokenTable.astro` | `{ set; kind?; category?; idPrefix? }` | 세트별 열. 행 `id`는 `anchorId` |
| `TokenPreview.astro` | `{ token }` | color는 인라인 배경 hex, dimension은 너비 막대, radius는 둥근 상자, font-size는 그 크기의 "가" |
| `ColorSwatchGrid.astro` | `{ set; category }` | 칸마다 스와치 · 이름 끝 조각 · hex, 역할은 alias 대상까지 |
| `TypeSpecimen.astro` | 없음 | `typographyStyles()` 11행: 견본 글 · 크기 · "bold 6" · 행간 · 자간 · 세 이름 |
| `SameNameCompare.astro` | 없음 | `sameNameTokens()` 3행: 앱 값 · 웹 값 · "값은 독립" |
| `PlatformStatusTable.astro` | 없음 | `getStatus()` 9행 × 4열, 상태 배지 |
| `docs/src/pages/api/search.json.ts` | — | 쪽 문서 + 토큰 83개(id · 세 이름 → 레퍼런스 앵커) 정적 색인 |
| `SearchDialog.tsx` | `client:idle` | 정적 색인을 내려받아 검색, 입력 · 결과 목록 |

## 결정과 질문

### 결정

1차에서 이어지는 결정은 1차 번호 그대로 두고 다시 열지 않아요. 2차 결정은 D-33부터예요.

| 번호 | 결정 | 이유 | 정한 사람 · 날짜 | 반영한 곳 |
| --- | --- | --- | --- | --- |
| D-1 | (1차에서 이어짐) SDUI Spec과 별개 | 사용자 지시 | 사용자 · 2026-11-28 | 범위 |
| D-2 | (1차에서 이어짐) 새 저장소 PopPang-DesignSystem(team-PopPang, 비공개) | 1차 | 사용자 · 2026-11-28 | 구현 설계 |
| D-14 | (1차에서 이어짐) iOS · AOS(· RN)는 iOS 기준 통일, 웹은 다를 수 있음 | 1차 | 사용자 · 2026-11-28 | R13 |
| D-15 | (1차에서 이어짐) 앱 내부 아키텍처는 다루지 않음 | 1차 | 사용자 · 2026-11-28 | 범위 |
| D-16 | (1차에서 이어짐) 중심은 문서 사이트 · 라이브러리 · MCP | 1차 | 사용자 · 2026-11-28 | 이 스펙 |
| D-21 | (1차에서 이어짐) 로드맵: 2차 문서 사이트, 3차 라이브러리, 4차 llms · MCP · Skill, 5차 컴포넌트 | 1차 | 사용자 · 2026-11-28 | R14, R21 |
| D-23 | (1차에서 이어짐) 문서 사이트와 MCP는 `dist/json/tokens.json`을 공통 데이터로 씀 | 1차 | 사용자 · 2026-11-28 | R4, R5, R17 |
| D-24 | (1차에서 이어짐) 한 저장소에 원천 · 생성기 · 패키지 · 문서 사이트 · MCP | 1차 | 사용자 · 2026-11-28 | D-33 |
| D-25 | (1차에서 이어짐) 문서 사이트는 Astro + Fumadocs로 seed 구조를 줄여 따름 | 1차 | 사용자 · 2026-11-28 | R1 |
| D-26 | (1차에서 이어짐) 3차 라이브러리는 조직 안 배포 | 1차 | 사용자 · 2026-11-28 | 범위 |
| D-27 | (1차에서 이어짐) 4차 MCP 데이터는 패키지에 넣음 | 1차 | 사용자 · 2026-11-28 | 범위 |
| D-29 | (1차에서 이어짐) 앱 세트 · 웹 세트 분리, 항목마다 지원 플랫폼 | 1차 | 사용자 · 2026-11-28 | R13, D-39 |
| D-30 | (1차에서 이어짐) 값은 AI 코드 분석 후보 표에서 사람이 고른 것만 원천 · 문서에 | 1차 | 사용자 · 2026-11-28 | R16, R17 |
| D-31 | (1차에서 이어짐) React Native는 iOS · AOS 다음 플랫폼 | 1차 | 사용자 · 2026-11-29 | R6, R14 |
| D-32 | (1차에서 이어짐) React Native는 앱 세트를 씀 | 1차 | 사용자 · 2026-11-29 | R6 |
| D-33 | 루트 `package.json`에 `"workspaces": ["docs"]`를 두고 사이트는 `docs/` 패키지로 둬요 | A 루트 단일 패키지에 astro 추가: 생성기와 사이트 의존성이 섞이고 3차 패키지를 더할 때 다시 나눠야 해요 / B workspaces `docs/`: lockfile 하나, seed와 같은 배치, 3차 패키지도 같은 방식 / C 별도 `docs/package.json`만: lockfile 둘, CI 설치 둘 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q1) | R1, 2단계 |
| D-34 | fumadocs-ui 없이 정적 자체 셸(Astro 컴포넌트) + fumadocs-core(source · page tree · search)로 만들고, island는 검색 하나만 둬요 | A fumadocs-ui island: 코드는 가장 적지만 fumadocs-ui · Tailwind 4 · 엄격한 peer가 붙고 셸 전체가 hydrate돼요 / B seed 자체 셸 전체: 9쪽에 비해 커요 / C 줄인 자체 셸: 1차 D-25와 맞고 JS는 검색만, 대신 scroll-spy · 클라이언트 라우팅 없음 | 사용자 · 2026-11-29 (Q2) | R7, 2단계 |
| D-35 | 셸 색 · 글꼴은 `poppang-tokens.css`의 `--pp-*`로 칠하고 Tailwind는 2차에 쓰지 않아요 | A `--pp-*` + 일반 CSS: 웹 세트를 실제로 쓰고 의존성이 적어요 / B Tailwind v4: seed와 같지만 컴포넌트 10개 남짓이라 이득이 작고 3차 `@theme` 뒤에 써도 돼요 / C 중립 테마: 웹 세트를 쓰지 않아요 | 사용자 · 2026-11-29 (Q3) | R8, 2단계 |
| D-36 | 대체됨: D-120. (처음: 사이트는 공개로 게시해요. team-PopPang은 Free 요금제라 비공개 저장소에서 Pages를 못 쓰니, CI가 빌드한 `docs/out`만 별도 공개 저장소에 올려 GitHub Pages로 게시해요. 소스 저장소는 비공개 그대로예요) | A 공개 저장소로 배포: 소스 · 후보 표는 비공개로 두고 사이트만 공개 / B 소스 저장소를 공개: 단순하지만 후보 표(지금 앱 코드 값)까지 공개 / C 기존 `team-PopPang.github.io` 하위 경로: 기존 사이트 저장소와 섞여요 / D Cloudflare Pages + Access: 사용자가 공개 Pages를 골랐어요 | 사용자 · 2026-11-29 (Q4, Free 요금제 확인 뒤 A) | R19, R20, R22, 7단계 |
| D-37 | 커밋된 `dist/json/tokens.json`을 빌드 때 import하고, CI는 `npm run check`를 사이트 빌드보다 먼저 돌려요 | A import + check 먼저: 낡은 dist를 숨기지 않아요 / B 빌드 전 `npm run generate`: 커밋 상태와 어긋남을 숨겨요 / C YAML 직접 파싱: 1차 D-23에서 버린 중복 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q5) | R3, R4, 7단계 |
| D-38 | `@fumadocs/astro` 0.3.0 · `astro` 7.4.13 · `fumadocs-core`(설치 시점 16.19.x)를 정확 고정하고 셋을 함께 올려요 | A 세 개 정확 고정: 0.x이고 열흘에 5번 나왔고 peer가 엄격해요 / B 모두 캐럿: `npm install`로 바뀔 수 있어요 / C 전부 고정: react까지 묶을 이유가 없어요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q6) | R2 |
| D-39 | 토큰 레퍼런스는 세트별 표 두 개로 두고, 이름이 같은 3개만 통일 규칙 쪽에서 나란히 비교해요 | A 한 표에 앱 값 · 웹 값 열(1차 로드맵 문구): id 80개 중 77개가 반쪽 빈 행 / B 세트별 표 + 같은 이름 비교: 1차 D-29 "값 독립"과 맞아요 / C 한 표 + 세트 열: 세트마다 열이 달라 빈칸이 많아요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q7) | R6, R11, R13 |
| D-40 | `analysis/candidates.md`는 사이트에 싣지 않고 README 링크로만 둬요 | A 싣지 않음: "선택적으로 추가"와 맞고 지금 코드 값 · 제외 행과 헷갈리지 않아요 / B 분석 기록 쪽: 다른 수치가 나란히 보여요 | 사용자 · 2026-11-29 (Q8) | R16 |
| D-41 | 플랫폼 지원 쪽은 STATUS.md를 `?raw`로 읽어 1차 `docs-tables` 테스트와 같은 규칙으로 파싱해요 | A STATUS.md 파싱: 원천 하나, 1차 파일 · 테스트 그대로 / B `status.json`으로 옮기기: 1차 파일과 테스트가 바뀌어요 / C MDX에 손으로 표: 두 벌 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q9) | R12 |
| D-42 | Pretendard는 대체됨: 6차 결정 34(사이트에 실음). S-CoreDream 파일은 넣지 않고 `font-family: "<이름>", system-ui`로 둬요 | A 넣지 않음: 라이선스 확인 전 / B `docs/public/`에 파일: 재배포 라이선스 미확인 / C 웹폰트 CDN: 외부 요청, 라이선스 미확인 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q10) | R10 |
| D-43 | 앱 굵기 번호 n(3~7)을 견본에서 CSS `font-weight: n×100`으로 칠하고 칸에 "bold 6"처럼 이름과 번호를 함께 적어요 | A n×100: 파일 번호가 1~9 단계라 CSS 100~900과 같은 축(추정) / B 이름 기준(bold → 700): S-CoreDream bold는 6번이라 어긋나요 / C 굵기를 렌더하지 않음: "렌더링해서 보여주는" 요청과 어긋나요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q11) | R10 |
| D-44 | 2차에 `.github/workflows/docs.yml`(검사 · 빌드 · 빌드 결과 검사 · 산출물 업로드 · main 배포)을 더해요 | A 더함: 낡은 dist를 빌드 전에 막고 배포까지 자동 / B 로컬만: 사람이 기억해야 해요 / C seed처럼 브랜치 프리뷰 · PR 댓글까지: 규모 대비 커요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q12) | R19 |
| D-45 | 검색 색인에 쪽과 함께 토큰 83개를 넣어요(id · 세 이름 → 레퍼런스 앵커) | A 같은 색인에 추가: seed `indexes`와 같은 방식 / B 쪽만: 표 내용이 쪽 색인에 들어가는지 확인 못 함 / C 별도 token-search.json: 규모 대비 커요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q13) | R15 |
| D-46 | 순수 함수 테스트는 `docs/test/*.test.ts`에 두고 루트 `npm test`가 함께 돌려요. 빌드 결과 검사는 `docs/checks/*.check.mjs` + `docs/vitest.out.config.mjs`(`npm run docs:check`)로 따로 둬요 | A 둘로 나눔: 루트 `npm test`가 빌드에 기대지 않아요 / B 모두 루트 `npm test`: 1차 명령이 사이트 빌드를 먼저 요구 / C Playwright e2e: 무거워요 | 사용자 · 2026-11-29 (승인) | R3, R18 |
| D-47 | `outDir: "./out"`, `build.format` 기본값, `compressHTML: true` | `out`은 루트 `dist/`와 헷갈리지 않아요. seed `format: "file"`은 필요 없어요. Astro 7 기본 `'jsx'`는 인라인 공백을 없앨 수 있어요 | 사용자 · 2026-11-29 (승인) | R1 |
| D-48 | MDX 파일마다 컴포넌트를 import하고 전역 등록부를 두지 않아요. 안 되면 2단계에서 공식 문서 방식(설정에 MDX 컴포넌트 파일 경로 넘기기)이나 등록부로 바꿔요 | A MDX마다 import: 단계마다 다른 파일만 고쳐요 / B 공식 문서 방식: 설정 파일 하나에 모여 단계마다 겹쳐 고쳐요 / C seed 등록부: B와 같은 문제 | 사용자 · 2026-11-29 (승인) | 3~6단계 |
| D-49 | `docs/content/meta.json`은 2단계에서 최종 순서로 한 번만 써요 | 이후 단계가 meta.json을 겹쳐 고치지 않아요. 아직 없는 쪽 이름은 건너뛰어요(2단계 빌드로 확인) | 사용자 · 2026-11-29 (승인) | 2단계 |
| D-50 | 색 쪽 스와치는 세 줄(앱 팔레트 13 · 앱 역할 14 · 웹 역할 12)이에요 | A 세 줄: 웹 세트에는 팔레트가 없어 1차 로드맵의 "앱 · 웹 두 줄"을 그대로 할 수 없어요 / B 두 줄(앱 팔레트 · 웹 역할): 앱 역할 색이 스와치로 안 보여요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q14) | R9 |
| D-51 | 검색 서버는 `createSearchAPI('advanced', { indexes })` + `staticGET`으로 만들고, 색인은 `source.ts`가 쪽(`page.data.load()`의 structuredData)과 토큰 83개로 만들어요. 클라이언트는 공식 문서대로 `useStaticSearch` | A `createSearchAPI` advanced: 쪽 색인에 토큰을 더할 수 있어요(D-45) / B `createFromSource`(공식 문서): source의 쪽만 색인하고 `buildIndex`도 쪽마다 하나라 토큰 83개를 더할 수 없어요 | 메인 · 2026-11-29 (2단계, D-45를 따르려고. `fumadocs-core` 타입 선언 확인) | R15 |
| D-52 | 셸 링크는 loader `baseUrl`에 base를 넣어 `page.url`에 base가 붙게 하고, 그 밖의 셸 링크는 `docs/src/url.ts`의 `withBase`로 붙여요. MDX 본문 링크는 상대 경로(`foundations/color`)로 써요 | Markdown 링크에는 Astro가 base를 붙이지 않아요. 상대 경로는 base가 바뀌어도 그대로예요 | 메인 · 2026-11-29 (2단계) | R22 |
| D-53 | `trailingSlash: "always"`로 쪽 주소 끝에 `/`를 붙여요. fumadocs가 URL 끝 `/`를 지워서(`normalizeUrl`) 셸(Sidebar) · 검색 쪽 색인 · 토큰 색인 URL은 `withSlash`로 다시 붙이고, MDX 상대 링크도 끝을 `/`로 써요(D-52에 더함) | A trailingSlash always: Astro 표준 설정이라 dev와 배포본이 같게 풀려요 / B MDX 플러그인으로 base 붙이기: 동작 확인 못 함 / C 그대로: dev에서 홈 링크가 틀려요 | 사용자 · 2026-11-29 (Q16 A) | R22, shell.check |
| D-54 | 쪽 안 제목 앵커로 가면 고정 머리가 제목을 가려요. 8단계에서 `global.css`에 제목 `scroll-margin-top`을 더해요(2단계 파일이라 4단계 범위 밖) | 4단계 눈 확인에서 찾았어요. 토큰 행은 3단계에서 `TokenTable` 안에서 이미 고쳤어요 | 메인 · 2026-11-29 (4단계) | R7, 8단계 |
| D-120 | 저장소를 `PopPang-DesignSystem` 하나로 합쳐요. 이 저장소를 공개로 바꾸고, `docs.yml`이 `actions/deploy-pages`로 이 저장소의 GitHub Pages에 게시해요. 사이트 주소는 `https://team-poppang.github.io/PopPang-DesignSystem/`이고, `team-PopPang/poppang-design`과 secret `PAGES_DEPLOY_KEY`는 없애요 | A 저장소를 공개: 무료이고 저장소가 하나예요. 기획 문서 · 후보 표 · 커밋 기록도 공개돼요 / B GitHub Team 요금제: 비공개로 두지만 매달 비용이 들어요 / C Cloudflare Pages: 비공개로 두지만 새 계정이 필요해요 | 사용자 · 2026-12-20 | R19, R22 |

### 질문

| 번호 | 질문 | 추천 | 이유 | 답 |
| --- | --- | --- | --- | --- |
| Q1 | 루트 `package.json`에 npm workspaces `["docs"]`를 두고 문서 사이트를 `docs/` 패키지로 나눌까요? | 네 | D-33. lockfile 하나, seed와 같은 배치 | |
| Q2 | fumadocs-ui 없이 정적 자체 셸과 fumadocs-core로 만들고 브라우저 JS는 검색 하나만 둘까요? | 네 | D-34 | 줄인 자체 셸 (사용자, 2026-11-29) |
| Q3 | 사이트 셸 색 · 글꼴을 `poppang-tokens.css`의 `--pp-*`로 칠하고 Tailwind는 2차에 쓰지 않을까요? | 네 | D-35 | 웹 세트 CSS (사용자, 2026-11-29) |
| Q4 | 문서 사이트를 어디에 올려 누가 보게 할까요? | Cloudflare Pages + Access | 계획 때 추천 | GitHub Pages 공개 → Free 요금제라 공개 저장소로 배포 (사용자, 2026-11-29) → D-36 |
| Q5 | 사이트는 커밋된 tokens.json을 빌드 때 import만 하고, CI에서 `npm run check`를 사이트 빌드보다 먼저 돌릴까요? | 네 | D-37 | |
| Q6 | `@fumadocs/astro` 0.3.0 · `astro` 7.4.13 · `fumadocs-core`를 정확 고정하고 올릴 때는 셋을 함께 올릴까요? | 네 | D-38 | |
| Q7 | 토큰 레퍼런스는 앱 세트 · 웹 세트 표를 따로 두고, 이름이 같은 3개만 통일 규칙 쪽에서 나란히 비교할까요? | 네 | D-39 | |
| Q8 | `analysis/candidates.md` 후보 표를 사이트에도 보여 줄까요? | 싣지 않음 | D-40 | 싣지 않음 (사용자, 2026-11-29) |
| Q9 | 플랫폼 지원 쪽은 STATUS.md를 빌드 때 읽어서 보여 주고 별도 데이터 파일은 만들지 않을까요? | 네 | D-41 | |
| Q10 | 글꼴 파일(S-CoreDream · Pretendard)은 사이트에 넣지 않고 대체 글꼴로 보일까요?(Pretendard는 6차 결정 34로 실음) | 네 | D-42. 재배포 라이선스 확인 전이에요 | |
| Q11 | 타이포 견본에서 앱 굵기 번호 n을 CSS `n×100`으로 칠할까요(bold 6 → 600)? | 네 | D-43 | |
| Q12 | 2차에 CI 워크플로(검사 · 빌드 · 빌드 결과 검사 · 산출물 · main 배포)를 더할까요? | 네 | D-44 | |
| Q13 | 검색 색인에 쪽과 함께 토큰 83개를 넣어 토큰 id로 레퍼런스 행에 바로 가게 할까요? | 네 | D-45 | |
| Q14 | 색 쪽 스와치를 세 줄(앱 팔레트 · 앱 역할 · 웹 역할)로 둘까요? | 네 | D-50. 웹에는 팔레트가 없어요 | |
| Q15 | 공개 저장소 이름은 `team-PopPang/poppang-design`(사이트 `https://team-poppang.github.io/poppang-design/`)로 하고, CI는 공개 저장소 deploy key(쓰기 권한, 비밀 키는 소스 저장소 secret `PAGES_DEPLOY_KEY`)로 푸시할까요? | 네 | D-36. deploy key는 그 공개 저장소 하나에만 쓰기 권한이 있어요 | 네 → 저장소를 하나로 합침 (사용자, 2026-12-20) → D-120 |
| Q16 | dev 서버는 `/poppang-design/foundations/tokens`처럼 끝 `/`가 없는 주소도 그대로 열어요. 사이드바 링크(`page.url`)도 끝 `/`가 없어서, 홈 본문의 상대 링크(D-52)가 dev에서는 base를 빠뜨려요(배포본은 GitHub Pages가 `/`를 붙여 넘겨 줘서 맞아요). 어떻게 고칠까요? A `trailingSlash: "always"` + 셸 · 검색 URL 끝에 `/`(2단계 파일 `astro.config.mjs` · `source.ts` · `Sidebar.astro` 수정) / B MDX에 `/foundations/color`로 쓰고 플러그인이 base를 붙임(`astro.config.mjs` 수정, fumadocs `mdastPlugins`가 remark 플러그인을 받는지 확인 못 함) / C 그대로 둠 | A | Astro 표준 설정이라 dev와 배포본이 같게 풀려요. B는 동작을 확인 못 했어요 | A (사용자 · 2026-11-29) → D-53 |

## 개발 체크리스트

검증 명령: 지금 있는 명령은 `npm test`(`package.json:11`), `npm run generate`(`package.json:12`), `npm run check`(`package.json:13`)예요. 만들 명령(2단계에서 루트 `package.json`에 더함)은 `npm run docs:build`(`npm run build -w docs`, 곧 `astro build`), `npm run docs:check [-- <이름>]`(`vitest run -c docs/vitest.out.config.mjs`), `npm run docs:dev`(눈 확인용)예요. 7단계는 `gh run watch <id> --exit-status`와 `gh run view <id> --log-failed`로 CI 결과를 봐요.

범위 밖 요구사항: R21은 단계가 없어요.

### 1. 토큰 · 상태 읽기 함수 (R4, R12)

대상: `docs/lib/tokens.ts`, `docs/lib/status.ts`, 테스트 `docs/test/tokens-lib.test.ts` · `docs/test/status-lib.test.ts`

건드리지 않을 것: 루트 `package.json`, `tokens/`, 루트 `src/`, `scripts/`, `dist/`, `test/`, STATUS.md

완료 조건: `npm test -- tokens-lib status-lib` 종료 코드 0, `npm test` 종료 코드 0

- [x] 검사 먼저: tokens-lib(83개 = 앱 69 · 웹 14, 앱 팔레트 13, `sameNameTokens()` 3개, `typographyStyles()` 11개 display 26px · 굵기 7, 앵커 id 겹침 없음)와 status-lib(9행 × 4열, 상태 5개 밖이면 throw) 테스트를 써요. 지금은 파일이 없어 종료 코드 1이어야 해요 — 확인: 실패 `npx vitest run tokens-lib` · `npx vitest run status-lib` 종료 코드 1 → 통과 `npm test -- tokens-lib status-lib` 종료 코드 0(10개) (PopPang-DesignSystem `06fb43a`)
- [x] `tokens.ts`: JSON import, 타입, 필터, `displayValue`, `anchorId`, `sameNameTokens`, `typographyStyles`, `sourceVersion` — 확인: `npm test -- tokens-lib status-lib` 종료 코드 0 (PopPang-DesignSystem `06fb43a`)
- [x] `status.ts`: `parseStatus`(6칸 · 행 이름 9개 규칙), `getStatus` — 확인: `npm test` 종료 코드 0(52개: 1차 42 · 2차 10) (PopPang-DesignSystem `06fb43a`)

### 2. 저장소 배치 · 사이트 골격 · 셸 · 스타일 · 검색 (R1, R2, R3, R7, R8, R15, R18, R22)

대상: 루트 `package.json`(workspaces, 만들 명령 3개) · `package-lock.json` · `.gitignore`, `docs/package.json`(D-38 고정), `docs/astro.config.mjs`(`outDir ./out` · `compressHTML: true` · `site` · `base` · `react()` · `fumadocs()`), `docs/tsconfig.json`, `docs/src/content.config.ts`, `docs/src/content/source.ts`, `docs/src/pages/[...slug].astro`, `docs/src/pages/api/search.json.ts`, `docs/src/layouts/DocsLayout.astro`, `docs/src/styles/global.css`, `docs/src/components/shell/*`, `docs/src/components/search/SearchDialog.tsx`, `docs/content/meta.json`(최종 순서, D-49), `docs/content/index.mdx`, `docs/vitest.out.config.mjs`, `docs/checks/shell.check.mjs`

건드리지 않을 것: `docs/lib/`(1단계), `tokens/`, 루트 `src/`, `scripts/`, `dist/`, `test/`

완료 조건: `npm run docs:build` 종료 코드 0, `npm run docs:check -- shell` 종료 코드 0, `npm test` 종료 코드 0, `npm run check` 종료 코드 0

눈 확인: `npm run docs:dev`로 홈을 열면 왼쪽 사이드바, 머리의 "원천 버전 0.2.0", 머리 강조색이 웹 brand #E8503C로 보이고, 검색 상자에 "Poppang"을 치면 홈이 나와요

- [x] 검사 먼저: `shell.check`(`out/index.html`에 원천 버전 문구 · base가 붙은 사이드바 링크, `out/api/search.json`에 홈 제목과 `$color.role.brand`)를 써요. 지금은 `out`이 없어 종료 코드 1이어야 해요 — 확인: 실패 `npm run docs:check -- shell` 종료 코드 1(out 없음) → 통과 같은 명령 종료 코드 0(2개) (PopPang-DesignSystem `1620910`)
- [x] workspaces와 `docs/package.json`: peer 충돌 없이 `npm install` 종료 코드 0, vitest 3 · Vite 8 공존 확인 — 확인: `npm install` 종료 코드 0, `npm ls`에서 루트 vitest 3.2.4는 vite 7.3.8 · astro는 vite 8.4.0을 따로 써요, `npm test` 종료 코드 0(52개) (PopPang-DesignSystem `1620910`)
- [x] 최소 의존성 확인: MDX · satteri 패키지 없이 MDX 한 쪽이 빌드되는지 보고, 안 되면 seed처럼 더해요 — 확인: `@astrojs/mdx` 8.1.6 · `satteri`는 `@fumadocs/astro` dependencies로 들어와 따로 넣지 않고 `npm run docs:build` 종료 코드 0 (PopPang-DesignSystem `1620910`)
- [x] content collection · source · `[...slug].astro` · 정적 셸(목차는 `toc` 목록) — 확인: `npm run docs:build` 종료 코드 0, `out/index.html`에 사이드바 · 본문 · 목차(두 세트 · 쪽 안내) (PopPang-DesignSystem `1620910`)
- [x] meta.json에 아직 없는 쪽 이름이 있을 때 빌드되는지 확인하고, 안 되면 `"..."`로 둬요 — 확인: 없는 쪽 8개를 적은 meta.json으로 `npm run docs:build` 종료 코드 0, 사이드바에서 빠져요(`"..."` 안 씀). fumadocs-core `dynamic-DuFpoLBl.js:533-538`이 없는 항목을 건너뛰어요 (PopPang-DesignSystem `1620910`)
- [x] MDX 안 `import`가 되는지 확인해요(D-48). 안 되면 공식 문서 방식이나 등록부로 바꿔요 — 확인: `index.mdx`의 `getTokens` import로 세트 표 69 · 14가 그려지고, 임시 쪽에서 `.astro` 컴포넌트 import가 `<table data-probe>`로 그려진 뒤 임시 파일을 지웠어요. `npm run docs:build` 종료 코드 0 (PopPang-DesignSystem `1620910`)
- [x] `global.css`가 `dist/web/poppang-tokens.css`를 import하고 글꼴에 `system-ui` 대체를 둬요. dev 서버가 루트 파일을 읽는지 확인 — 확인: `npm run docs:dev`에서 `global.css`에 `--pp-color-role-brand: #e8503c`가 들어오고(curl), 눈 확인: 머리 강조선 · 제목이 웹 brand 색 (PopPang-DesignSystem `1620910`)
- [x] 검색: 공식 문서 방식(`createFromSource` + `staticGET` + `useStaticSearch`)으로 먼저 하고, 쪽 + 토큰 색인(D-45)을 넣어요. 한글이 안 찾아지면 seed `tokenizer.ts` 방식을 들여요 — 확인: `createFromSource`는 토큰을 더할 수 없어 `createSearchAPI` advanced로 했어요(D-51). 색인을 zbsearch로 불러 "세트" 7 · "역할" 4 · "플랫폼" 5 · "$color.role.brand" 5 · "PPColor" 28건이 찾아져 seed 토크나이저는 들이지 않았어요. 눈 확인: 헤드리스 Chrome에서 "Poppang"을 치면 홈 2건 (PopPang-DesignSystem `1620910`)

### 3. 토큰 레퍼런스 쪽 · JSON 게시 · 값 직접 쓰기 금지 (R5, R6, R16, R17)

대상: `docs/src/pages/tokens/tokens.json.ts`, `docs/src/components/tokens/TokenTable.astro` · `TokenPreview.astro`, `docs/content/foundations/tokens.mdx`, `docs/test/content-literals.test.ts`, `docs/checks/tokens.check.mjs`

건드리지 않을 것: 2단계 파일(셸 · 설정 · meta.json), `docs/lib/`, `dist/`

완료 조건: `npm test -- content-literals` 종료 코드 0, `npm run docs:build` 종료 코드 0, `npm run docs:check -- tokens` 종료 코드 0

눈 확인: `/foundations/tokens`에서 앱 표 69행(brand 행: 주황 미리보기 · `#FF7A00` · brand → main-orange · `PPTokens.Role.brand` · `PPColor.brand` · `ppTokens.color.brand`)과 웹 표 14행(brand 행: `#E8503C` · `--pp-color-role-brand`)이 보여요

- [x] 검사 먼저: `tokens.check`(`out/tokens/tokens.json`이 dist와 바이트가 같음, (세트, id) 앵커 83개, 후보 표 제외 행 id가 어느 HTML에도 id 경계 정확 일치로 없음)와 `content-literals`(고정 MDX 조각 `#FF7A00` · `16px`을 잡아내고 `docs/content/**/*.mdx`에 hex · px 리터럴 없음)를 써요. 지금은 둘 다 종료 코드 1이어야 해요 — 확인: 실패 `npm test -- content-literals` 종료 코드 1(파일 없음) · `npm run docs:check -- tokens` 종료 코드 1(JSON · 쪽 없음, 2개 실패). 임시로 `index.mdx`에 `#FF7A00` · `16px`을 넣으면 content-literals 종료 코드 1, 되돌림 → 통과 두 명령 종료 코드 0(3개 · 3개) (PopPang-DesignSystem `2e5ee7a`)
- [x] `tokens.json.ts`(`?raw` import, `content-type: application/json`) — 확인: `npm run docs:check -- tokens` 종료 코드 0(`out/tokens/tokens.json`이 dist와 바이트 같음), dev 서버 `/poppang-design/tokens/tokens.json` 200 (PopPang-DesignSystem `2e5ee7a`)
- [x] `TokenTable` · `TokenPreview`(kind별 미리보기 전부. 4 · 5단계가 다시 써요) — 확인: `npm run docs:build` 종료 코드 0, 앵커 83개(`docs:check -- tokens`). 미리보기는 color · dimension · radius · font-size · font-weight(n×100) · font-family · line-height · letter-spacing (PopPang-DesignSystem `2e5ee7a`)
- [x] `tokens.mdx` — 확인: `npm test -- content-literals` 종료 코드 0. 눈 확인: 헤드리스 Chrome에서 앱 brand 행(주황 미리보기 · `#FF7A00` · brand → main-orange, 가로 스크롤 뒤 `PPTokens.Role.brand` · `PPColor.brand` · `ppTokens.color.brand`는 HTML로 확인)과 웹 brand 행(`#E8503C` · `--pp-color-role-brand`), 앱 69행 · 웹 14행 (PopPang-DesignSystem `2e5ee7a`)

### 4. 색 쪽 (R9)

대상: `docs/src/components/tokens/ColorSwatchGrid.astro`, `docs/content/foundations/color.mdx`, `docs/checks/color.check.mjs`

건드리지 않을 것: `TokenTable` · `TokenPreview`, 2단계 파일, `docs/lib/`

완료 조건: `npm run docs:build` 종료 코드 0, `npm run docs:check -- color` 종료 코드 0, `npm test -- content-literals` 종료 코드 0

눈 확인: `/foundations/color`에 스와치 세 줄 13 · 14 · 12, `tab-selected`는 체인 없이 #A3172B, 웹 줄에 page-background #FBF7F2가 보여요

- [x] 검사 먼저: `color.check`(스와치 칸 39개, 칸마다 토큰 id와 resolved hex가 tokens.json과 같음, 줄 3개)를 써요. 지금은 쪽이 없어 종료 코드 1이어야 해요 — 확인: 실패 `npm run docs:check -- color` 종료 코드 1(쪽 없음, 2개 실패) → 통과 같은 명령 종료 코드 0(2개) (PopPang-DesignSystem `a492ad4`)
- [x] `ColorSwatchGrid`(세트 · 분류로 거름) — 확인: `npm run docs:build` 종료 코드 0, `npm run docs:check -- color` 종료 코드 0 (PopPang-DesignSystem `a492ad4`)
- [x] `color.mdx`(스와치 세 줄 + 앱 역할 표) — 확인: `npm test -- content-literals` 종료 코드 0, `npm run docs:check` 종료 코드 0(8개). 눈 확인: 헤드리스 Chrome에서 세 줄 13 · 14 · 12칸, `tab-selected`는 체인 없이 #A3172B(HTML `tab-selected #A3172B`), 웹 줄 page-background #FBF7F2 (PopPang-DesignSystem `a492ad4`)

### 5. 타이포 · 간격 · 반경 쪽 (R10, R11)

대상: `docs/src/components/tokens/TypeSpecimen.astro`, `docs/content/foundations/{typography,spacing,radius}.mdx`, `docs/checks/foundations.check.mjs`

건드리지 않을 것: `TokenTable` · `TokenPreview` · `ColorSwatchGrid`, 2단계 파일, `docs/lib/`

완료 조건: `npm run docs:build` 종료 코드 0, `npm run docs:check -- foundations` 종료 코드 0, `npm test -- content-literals` 종료 코드 0

눈 확인: 타이포 견본 11개가 26px부터 9px까지 줄어들고 display 칸에 "extra-bold 7", 간격 막대 9개(s4 … s24, screen-horizontal 15), 반경 앱 small 5 · medium 10 · large 16 · 웹 card 16이 보여요

- [x] 검사 먼저: `foundations.check`(타이포 HTML에 스타일 이름 11개 · 크기 11개, 간격 HTML에 id 9개, 반경 HTML에 id 4개)를 써요. 지금은 종료 코드 1이어야 해요 — 확인: 실패 `npm run docs:check -- foundations` 종료 코드 1(쪽 없음, 3개 실패) → 통과 같은 명령 종료 코드 0(3개) (PopPang-DesignSystem `fe0b280`)
- [x] `TypeSpecimen`(`typographyStyles()`, D-42 · D-43) — 확인: `npm run docs:build` 종료 코드 0, `foundations.check`가 행마다 `font-size:<n>px` · `font-weight:<n×100>` · "<굵기 이름> <번호>"를 확인 (PopPang-DesignSystem `fe0b280`)
- [x] MDX 3쪽 — 확인: `npm test -- content-literals` 종료 코드 0, `npm run docs:check` 종료 코드 0(11개). 눈 확인: 헤드리스 Chrome에서 견본이 display 26px "extra-bold 7"부터 줄어들고(caption3 `font-size:9px` · "regular 4"는 HTML로 확인), 간격 막대 9개(screen-horizontal → s15, 15px), 반경 앱 5 · 10 · 16px · 웹 card 16px (PopPang-DesignSystem `fe0b280`)

### 6. 통일 규칙 · 플랫폼 지원 · 설치 안내 자리 (R12, R13, R14)

대상: `docs/src/components/tokens/SameNameCompare.astro` · `PlatformStatusTable.astro`, `docs/content/foundations/unification.mdx`, `docs/content/platforms.mdx`, `docs/content/get-started/installation.mdx`, `docs/checks/rules-status.check.mjs`

건드리지 않을 것: 다른 컴포넌트, 2단계 파일, `docs/lib/`, STATUS.md

완료 조건: `npm run docs:build` 종료 코드 0, `npm run docs:check -- rules-status` 종료 코드 0, `npm test -- content-literals` 종료 코드 0

눈 확인: 통일 규칙 쪽에 brand #FF7A00 / #E8503C, text-strong #000000 / #2A211B, S-CoreDream / Pretendard가 나란히, 플랫폼 쪽 9행 × 4열이 STATUS.md와 같고, 설치 안내 쪽에 플랫폼 4개 제목과 "3차"가 보여요

- [x] 검사 먼저: `rules-status.check`(`parseStatus` 결과 36칸이 HTML 표와 같음, 같은 이름 3쌍 값이 HTML에 있음, 설치 안내 쪽 있음)를 써요. 지금은 종료 코드 1이어야 해요 — 확인: 실패 `npm run docs:check -- rules-status` 종료 코드 1(쪽 없음, 3개 실패) → 통과 같은 명령 종료 코드 0(3개) (PopPang-DesignSystem `73d422b`)
- [x] `SameNameCompare` · `PlatformStatusTable` — 확인: `npm run docs:build` 종료 코드 0, `rules-status.check`가 상태 36칸(`data-state`와 글자)과 3쌍 값 순서(앱 → 웹)를 확인 (PopPang-DesignSystem `73d422b`)
- [x] MDX 3쪽(규칙 글은 1차 D-14 · D-29 · D-30 인용, Android 차이는 README 링크) — 확인: `npm test -- content-literals` 종료 코드 0, `npm run docs:check` 종료 코드 0(14개), 빌드 결과 쪽 9개(`find docs/out -name index.html` 9). 눈 확인: 헤드리스 Chrome에서 brand #FF7A00 / #E8503C, text-strong #000000 / #2A211B, S-CoreDream / Pretendard가 나란히, 플랫폼 표 9행 × 4열, 설치 안내 제목 4개와 "3차" (PopPang-DesignSystem `73d422b`)

### 7. CI 워크플로와 공개 저장소 배포 (R19, R22)

대상: `.github/workflows/docs.yml`, 공개 저장소 `team-PopPang/poppang-design`(Q15, GitHub Pages 설정 · deploy key), 소스 저장소 secret `PAGES_DEPLOY_KEY`

건드리지 않을 것: 사이트 코드, `tokens/`, 루트 `src/`, `scripts/`, `dist/`

완료 조건: 브랜치 push에서 `gh run watch <id> --exit-status` 종료 코드 0이고 산출물 `docs-out`이 있음, main push 뒤 배포 job 종료 코드 0이고 `curl -sf https://team-poppang.github.io/poppang-design/tokens/tokens.json` 종료 코드 0

- [x] 검사 먼저: 임시 브랜치에서 `dist/json/tokens.json`의 hex 한 글자(JSON이 유효하고 개수가 그대로인 변경)를 고쳐 push해요. 워크플로가 `npm run check` 단계에서 실패해야 해요(`gh run watch --exit-status` 종료 코드 1, `gh run view <id> --log-failed`에서 실패 단계 이름 확인). 확인한 뒤 브랜치를 지워요 — 확인: 임시 브랜치 `ci-check-stale-dist`(`#FF7A00` 하나를 `#FF7A01`로, JSON 유효 · 83개)의 실행 46172382105가 `gh run watch --exit-status` 종료 코드 1, `gh run view --json jobs`에서 실패 단계 `npm run check`(뒤 단계는 skipped, deploy skipped). 확인 뒤 원격 · 로컬 브랜치를 지웠어요(`git ls-remote` 0줄). 같은 변경을 로컬에서 돌리면 `npm test` 종료 코드 0 · `npm run check` 종료 코드 1이에요. 워크플로 커밋을 push할 때 feature 브랜치 실행이 이 실패 실행보다 먼저 시작됐어요 (PopPang-DesignSystem `7230203`)
- [x] 단계: checkout → setup-node(`.nvmrc`) → `npm ci` → `npm test` → `npm run check` → `npm run docs:build` → `npm run docs:check` → upload-artifact `docs/out` — 확인: feature 브랜치 실행 46172375333 `gh run watch --exit-status` 종료 코드 0, build success · deploy skipped(main 아님), 산출물 `docs-out` 249261바이트 (PopPang-DesignSystem `7230203`)
- [x] 공개 저장소를 만들고(사용자 확인 뒤) Pages를 켜고 deploy key를 등록해요. main push에만 배포 job이 `docs/out`을 공개 저장소에 푸시해요 — 진행: 사용자 확인(2026-11-29 "승인") 뒤 `team-PopPang/poppang-design`(public, README 하나로 시작)을 만들고 Pages(main /, `https://team-poppang.github.io/poppang-design/`)를 켰어요. 쓰기 권한 deploy key "PopPang-DesignSystem docs CI"를 등록하고 비밀 키는 소스 저장소 secret `PAGES_DEPLOY_KEY`로만 넣고 로컬 키 파일은 지웠어요(`gh repo deploy-key list` · `gh secret list`로 이름 확인). 사용자가 "8단계까지 끝낸 뒤 한 번에 합치기"를 골라 PR #1을 merge commit `8eb0cd5`로 합쳤어요. 확인: main 실행 46173045189 `gh run watch --exit-status` 종료 코드 0(build · deploy success), 공개 저장소 main 커밋 "Deploy 8eb0cd5 from team-PopPang/PopPang-DesignSystem", Pages 빌드 `built`, `curl -sf https://team-poppang.github.io/poppang-design/tokens/tokens.json` 종료 코드 0이고 `cmp`로 dist와 바이트 같음, 9쪽 · `/api/search.json` 200, 끝 `/` 없는 주소는 301로 `/`를 붙여 넘겨 줘요 (PopPang-DesignSystem `8eb0cd5`)

### 8. README · STATUS · 통합 확인 (R20, R1~R19, R22)

대상: `docs/src/styles/global.css`(제목 `scroll-margin-top` 한 규칙, D-54), `README.md`(명령 표에 docs 명령 3개, 폴더에 `docs/`, 사이트 주소, 로드맵 2차 상태, 기획 링크를 `03_release/01_design-system-tokens` · `02_design-docs-site`로), `STATUS.md`("문서 사이트" 행), 테스트 `docs/test/readme-docs.test.ts`

건드리지 않을 것: 사이트 코드(`global.css` 한 규칙 빼고), `tokens/`, 루트 `src/`, `dist/`, `test/`

완료 조건: `npm test` 종료 코드 0(`docs-tables` · `readme-docs` 포함), `npm run check` 종료 코드 0, `npm run docs:build` 종료 코드 0, `npm run docs:check` 종료 코드 0(전체)

눈 확인: 공개 사이트에서 9쪽이 모두 열리고, 플랫폼 쪽 "문서 사이트" 행이 STATUS.md의 새 값과 같아요

- [x] 검사 먼저: `readme-docs` 테스트(README에 `npm run docs:build` · `docs:check` · 사이트 주소가 있고 `02_process` 링크가 없음)를 써요. 지금은 종료 코드 1이어야 해요 — 확인: 실패 `npm test -- readme-docs` 종료 코드 1(2개 실패) → 통과 `npm test` 종료 코드 0(57개) (PopPang-DesignSystem `52647c0`, main `8eb0cd5`)
- [x] README · STATUS 수정 — 확인: `npm test` 종료 코드 0(`docs-tables` · `readme-docs` 포함), `npm run docs:check -- rules-status` 종료 코드 0(문서 사이트 행 ready가 플랫폼 쪽과 같음) (PopPang-DesignSystem `52647c0`, main `8eb0cd5`)
- [x] `global.css`에 제목 `scroll-margin-top`(D-54). 목차 링크로 간 제목이 머리에 가리지 않는지 눈 확인 — 확인: `npm run docs:build` 종료 코드 0. 눈 확인: dev 서버 `/foundations/color/#웹-역할`에서 제목이 머리 아래에 보여요 (PopPang-DesignSystem `52647c0`, main `8eb0cd5`)
- [x] 네 명령 전체 실행과 눈 확인 — 확인: `npm test` 종료 코드 0(57개), `npm run check` 종료 코드 0, `npm run docs:build` 종료 코드 0, `npm run docs:check` 종료 코드 0(14개), feature CI 46172927605 · PR 검사 · main CI 46173045189 종료 코드 0. 눈 확인: 공개 사이트 9쪽 200, 헤드리스 Chrome에서 플랫폼 쪽 "문서 사이트" 행 ready × 4가 STATUS.md와 같고 검색 "역할"이 색 쪽 결과를 내요 (PopPang-DesignSystem `52647c0`, main `8eb0cd5`)

## 근거 1. seed-design 문서 사이트 구현 (`1de4a04`, 2026-11-29)

gp-research-app(sonnet) 조사예요. 경로는 `docs/` 기준이에요.

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| 핵심 의존성 | `astro` 7.4.13(정확), `@astrojs/mdx` ^8.1.5, `@astrojs/react` ^7.1.8, `@fumadocs/astro` 0.3.0(정확), `fumadocs-core` ^16.19.0, react ^19.2.3, satteri 계열 | `package.json:42-119` |
| fumadocs-ui | 쓰지 않고 자체 셸, `fd-*` 이름만 유지 | `src/styles/global.css:13-14` |
| astro.config | `site`, `outDir: "./out"`, `build.format: "file"`, `trailingSlash: "never"`, satteri 마크다운, `integrations [react(), fumadocs()]`, Tailwind vite | `astro.config.ts:120-148` |
| 콘텐츠 | 섹션마다 `pageLoader` · `metaLoader` 컬렉션, `toFumadocsSource` → `loader`, 라우트 `[...slug].astro` 하나 | `src/content.config.ts:5-24`, `src/content/source.ts:737-775`, `src/pages/[...slug].astro:15-25` |
| 셸 | `DocsShell.astro`(그리드 · 헤더 · 사이드바), island는 `SiteHeader` · `DocsNav`(`client:load`), `Toc` · `PageActions`(`client:idle`) | `src/layouts/DocsShell.astro:10-120` |
| 스타일 | Tailwind v4 + SEED CSS, `fd-*` 색을 SEED 변수에 연결 | `src/styles/global.css:1-34` |
| 토큰 표 | `TokenReference`(`groups` · `regex`) → `resolveToken` → `TokenTable`(이름 · 값) → `TokenCell`(체인 펼침은 `data-widget` 정적 HTML) | `components/token-reference.tsx:7-41`, `token-cell.tsx:12-116` |
| 색 스와치 | `ColorGrid` `{ scales }`가 `^\$color\.palette\.${prefix}-\d+$`로 거르고 light · dark를 풀어 `ColorSwatch`(인라인 배경 hex)에 넘김 | `components/color-grid.tsx:17-48`, `color-swatch.tsx:19-26` |
| MDX 사용 | import 없이 `mdxComponents` 등록부로, island 없이 정적 렌더 | `src/mdx/components.ts:106-107` |
| JSON 게시 | `pages/rootage/[...path].ts`가 `import.meta.glob(?raw)` + `getStaticPaths`로 `/rootage/**` 게시 | `src/pages/rootage/[...path].ts:8-27` |
| 검색 | `createSearchAPI("advanced")` + `staticGET`, 클라이언트 `useDocsSearch` + `staticClient({ from: "/api/search.json" })`, 한국어 토크나이저(`zbsearch`), 정렬 색인은 25 MiB 한도로 끔 | `src/pages/api/search.json.ts:50-65`, `components/search/search.tsx:175-181`, `package.json:125` |
| 빌드 · 배포 | 산출물 `docs/out`, Cloudflare Pages `wrangler pages deploy`(secret `CF_ACCOUNT_ID` · `CF_API_TOKEN`), 링크 검사 lychee | `.github/workflows/deploy-seed-design-docs-prod-pages.yml:67-184` |
| 테스트 | `bun test docs`, `typecheck:web`, `check:budget`(island 구조), 링크 검사 | 루트 `package.json:38`, `docs/package.json:9-32` |
| llms 라우트 | `llms.txt.ts` · `[section]/llms.txt.ts` · `llms/[...slug].ts`, 본문은 `page.data.getText("processed")` + 룰 정리 | `src/pages/llms.txt.ts:1-4`, `lib/llms/get-llm-text.ts:34-53` |

## 근거 2. 웹 조사: Astro · Fumadocs · 호스팅 (2026-11-29)

gp-research-web(sonnet) 조사예요.

| 주제 | 내용 | 근거 |
| --- | --- | --- |
| `@fumadocs/astro` | 최신 0.3.0(2026-11-11), 열흘 사이 5번 나옴, peer `astro ^7.4.0` · `@astrojs/react ^7.0.0` · `react ^19.2.0` · `fumadocs-core ^16.18.3` | https://registry.npmjs.org/@fumadocs/astro |
| fumadocs-ui on Astro | `DocsLayout` 등을 React island로 쓸 수 있고 Tailwind 4가 필요해요 | https://www.fumadocs.dev/docs/manual-installation/astro |
| 콘텐츠 소스 | Astro content collection(`pageLoader` · `metaLoader`) → `toFumadocsSource` → `loader`, 설정에 MDX 컴포넌트 파일 경로를 넘겨요 | 위 문서 |
| Astro | 7.4.13, engines `node >=22.23.4`(Node 24 범위 안), `@astrojs/mdx` 8.1.6 · `@astrojs/react` 7.1.9 | https://registry.npmjs.org/astro/latest |
| 정적 엔드포인트 | `x.json.ts`의 `GET` → 빌드 때 파일, `getStaticPaths`로 경로마다 | https://docs.astro.build/en/guides/endpoints/ |
| Astro 7 주의 | `compressHTML` 기본 `'jsx'`(인라인 공백 사라짐), MDX 기본 파이프라인 Sätteri | https://docs.astro.build/en/guides/upgrade-to/v7/ |
| GitHub Pages | Free 조직은 공개 저장소만, 비공개 게시(접근 제한)는 Enterprise Cloud | https://docs.github.com/en/get-started/learning-about-github/githubs-plans |
| Cloudflare Pages | Access 정책으로 `*.pages.dev` · 프리뷰 제한, Zero Trust Free 50명(검색 요약으로만 확인) | https://developers.cloudflare.com/pages/platform/known-issues/ |
| 정적 검색(공식) | `createFromSource` + `staticGET`, 클라이언트 `useStaticSearch`, 엔진은 ZBSearch로 적힘 | https://www.fumadocs.dev/docs/manual-installation/astro |

## 근거 3. PopPang-DesignSystem과 조직 설정 (main `d30c4ad`, 2026-11-29)

메인과 계획 · 검토 에이전트가 직접 확인했어요.

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| 패키지 | 단일 npm 패키지 `poppang-design-system` 0.2.0, private, type module, engines node >=24, scripts `test` · `generate` · `check`, 워크스페이스 없음, vitest 설정 파일 없음 | `package.json:1-21` |
| tokens.json | `$generated`, `sets`, 토큰 83개(앱 69 · 웹 14), 필드 11개, `names` 4종 | `dist/json/tokens.json` |
| 같은 id | 두 세트에 같은 id는 `$color.role.brand` · `$color.role.text-strong` · `$font-family.base` 3개 | `dist/json/tokens.json` |
| 팔레트 이름 | `main-orange` · `main-gray2`처럼 `-<숫자 단계>` 꼴이 없어 seed `color-grid.tsx:20` 정규식을 그대로 못 써요 | `dist/json/tokens.json` |
| STATUS.md | 9행 × 6칸(항목 · iOS · Android · React Native · 웹 · 메모) | `STATUS.md`, `test/docs-tables.test.mjs:10-17` |
| check | dist 5개를 다시 만든 결과와 비교, 다르면 종료 코드 1 | `scripts/check.mjs:6-24` |
| README 기획 링크 | 옛 경로 `02_process/01_design-system-tokens/`를 가리켜요(1차는 `03_release/`로 옮김) | `README.md:8` |
| 조직 요금제 | team-PopPang은 Free(`plan.name: free`), 소스 저장소 visibility private, Pages 없음(404) | `gh api orgs/team-PopPang`, `gh api repos/team-PopPang/PopPang-DesignSystem/pages` |

## 근거 4. 구현 중 확인 (PopPang-DesignSystem `1620910` · `2e5ee7a` · `e08f9ec` · `7230203` · `8eb0cd5`, 2026-11-29)

메인이 직접 돌려 확인했어요.

| 항목 | 명령 · 위치 | 출력 · 내용 |
| --- | --- | --- |
| 설치 버전 | `npm ls astro @fumadocs/astro fumadocs-core vitest vite react` | `astro@7.4.13` · `@fumadocs/astro@0.3.0`(→ `@astrojs/mdx@8.1.6`) · `fumadocs-core@16.19.7` · `react@19.3.1`, `@astrojs/react` 아래 `vite@8.4.0`, `@fumadocs/local-content` 아래 `vite@7.3.8` |
| 검색 서버 API | `node_modules/fumadocs-core/dist/server-CYiYlUy_.d.ts` | `createFromSource(loader, options)`의 options는 `indexes`가 없고 `buildIndex?: (page) => AdvancedIndex`(쪽마다 하나). `createSearchAPI('advanced', { indexes: AdvancedIndex[] })`는 색인을 직접 받아요 |
| meta.json 없는 쪽 | `node_modules/fumadocs-core/dist/dynamic-DuFpoLBl.js:533-538` | `buildFolder(target) ?? buildFile(...)`가 없으면 `items`에 넣지 않고 넘어가요 |
| 한글 검색 | `node scratchpad/search-probe.mjs <저장소> 세트 역할 플랫폼 '$color.role.brand' PPColor`(`out/api/search.json`을 zbsearch `load` 뒤 fumadocs `searchAdvanced`) | `"세트" 7` · `"역할" 4` · `"플랫폼" 5` · `"$color.role.brand" 5`(첫 결과 `/poppang-design/foundations/tokens#token-app-color-role-brand`) · `"PPColor" 28` |
| 사이드바 base | `grep -o '<nav[^>]*data-sidebar.*</nav>' docs/out/index.html`(임시 쪽 `foundations/tokens.mdx`가 있을 때) | `href="/poppang-design"` · `href="/poppang-design/foundations/tokens"` |
| dev 서버 끝 `/` | `curl -w '%{http_code}'`로 `/poppang-design` · `/poppang-design/` · `/poppang-design/foundations/tokens` · `…/tokens/` · `/poppang-design/tokens/tokens.json` | 다섯 주소 모두 200, 넘겨 주기 없음 |
| 표 글자 색인 | `node scratchpad/search-probe.mjs <저장소> '주요 버튼' main-orange`(3단계 빌드 뒤) | `"주요 버튼" 4`(토큰 색인 `#token-app-color-role-brand` 설명), `"main-orange" 2`(토큰 id). 쪽 색인에 표 글자는 없어요 |
| fumadocs URL 끝 `/` | `node_modules/fumadocs-core/dist/dynamic-DuFpoLBl.js:876` | `url: url ? (...args) => normalizeUrl(url(...args)) : createGetUrl(baseUrl, ...)`. loader `url` 옵션을 줘도 `normalizeUrl`을 거쳐 사이드바 `href`가 `/poppang-design/foundations/tokens`(끝 `/` 없음)로 나왔어요 |
| trailingSlash 뒤 dev 서버 | `curl -w '%{http_code}'` | `/poppang-design` 404 · `/poppang-design/` 200 · `/poppang-design/foundations/tokens` 404 · `…/tokens/` 200 · `/poppang-design/tokens/tokens.json` 200 · `/poppang-design/api/search.json` 200 |
| CI 실패 단계 | `gh run view 46172382105 --json jobs --jq '.jobs[] | {name, conclusion, steps: [...]}'` | build failure: `npm run check` failure, 그 뒤 `docs build` · `docs check` · `upload docs-out` skipped, deploy skipped |
| 공개 저장소 · 키 | `gh api repos/team-PopPang/poppang-design --jq '{visibility, default_branch}'`, `gh repo deploy-key list`, `gh secret list --repo team-PopPang/PopPang-DesignSystem` | `public` · `main`, deploy key "PopPang-DesignSystem docs CI" read-write, secret `PAGES_DEPLOY_KEY`(이름만) |
| 공개 사이트 | `curl -sf …/tokens/tokens.json` + `cmp`, `curl -w '%{http_code}'` 9쪽 · `/api/search.json`, `gh api repos/team-PopPang/poppang-design/pages/builds/latest --jq .status` | `curl` 종료 코드 0 · 바이트 같음, 모두 200, 끝 `/` 없는 `/foundations/color`는 301 → `/foundations/color/`, Pages `built` |

## 진행과 이력

### 구현 기록 (`8eb0cd5`, 2026-11-29)

구현은 PopPang-DesignSystem `feature/design-docs-site` 브랜치(main `d30c4ad`에서 땀)에서 해요. 1단계 `06fb43a`, 2단계 `1620910`, 3단계 `2e5ee7a`, Q16 수정 `e08f9ec`, 4단계 `a492ad4`, 5단계 `fe0b280`, 6단계 `73d422b`, 7단계 워크플로 `7230203`, 8단계 `52647c0`, main 합침 `8eb0cd5`(PR #1)예요.

![Poppang Design 2차 구현 (PopPang-DesignSystem 8eb0cd5)](images/design-docs-site-arch.svg)

```text
범례: + 추가   ~ 변경   - 삭제   (그대로) 바꾸지 않고 씀   지운 멤버는 [-…-]

CI                             + .github/workflows/docs.yml  build: test · check · docs:build · docs:check · docs-out · deploy(main push): 공개 저장소에 강제 푸시
배포 대상                      + team-PopPang/poppang-design (공개)  Pages main / · deploy key(쓰기) · 첫 배포 8eb0cd5
저장소 루트                    ~ package.json · package-lock.json  workspaces [docs] · docs:dev · docs:build · docs:check
                               ~ .gitignore  docs/out/ · docs/.astro/
                               ~ README.md · STATUS.md  사이트 주소 · docs 명령 · 로드맵 2차 · 문서 사이트 ready
테스트                         + docs/test/tokens-lib · status-lib · readme-docs  12개 · 83 · 69 · 14 · 같은 이름 3 · 9행 × 4열 · README 명령 · 주소
                               + docs/checks/shell · color · foundations · rules-status.check · out.mjs  링크 · 색인 · 스와치 39 · 스타일 11 · 상태 36칸 · 같은 이름 3
                               + docs/test/content-literals · checks/tokens.check  MDX hex · px 금지 · JSON 바이트 · 앵커 83 · 제외 id 없음
                               + docs/vitest.out.config.mjs  checks/*.check.mjs만 돌림
                               (그대로) test/ 11파일  1차 테스트 42개 그대로
문서 사이트 · 설정             + docs/package.json · astro.config.mjs  버전 3개 고정 · base · trailingSlash always
                               + docs/tsconfig.json · content.config.ts  docs · docs-meta 컬렉션
문서 사이트 · pages            + docs/src/pages/[...slug].astro  page.slugs → 쪽, load()로 본문 · toc
                               + docs/src/pages/api/search.json.ts  createSearchAPI advanced · staticGET
                               + docs/src/pages/tokens/tokens.json.ts  dist tokens.json ?raw 그대로
문서 사이트 · layouts · shell  + DocsLayout.astro · global.css  머리 · 사이드바 · 본문 · 목차 3열 · 제목 scroll-margin
                               + SiteHeader · Sidebar · Toc (.astro)  원천 버전 · page tree · h2 · h3
                               + SearchDialog.tsx  useStaticSearch · client:idle
문서 사이트 · content          + meta.json · index.mdx · unification · platforms · installation.mdx  9쪽 순서 · 홈 · 통일 규칙 · 플랫폼 지원 · 설치 안내 자리
                               + foundations/tokens · color · typography · spacing · radius.mdx  토큰 표 · 스와치 세 줄 · 견본 · 간격 · 반경 표
문서 사이트 · components       + TokenTable · TokenPreview (.astro)  세트별 열 · kind별 미리보기 · 행 id anchorId
                               + ColorSwatchGrid.astro  세트 · 분류로 거른 스와치 · alias 대상 · hex
                               + TypeSpecimen.astro  typographyStyles() 11행 · 굵기 n×100 · 행간 · 자간
                               + SameNameCompare · PlatformStatusTable  같은 이름 3쌍 · STATUS 9행 × 4열 배지
문서 사이트 · lib              + docs/lib/tokens.ts  getTokens · anchorId · sourceVersion
                               + docs/lib/status.ts  parseStatus · getStatus
                               + docs/src/content/source.ts · url.ts  loader · page tree · 쪽 + 토큰 색인 · withBase · withSlash
dist                           (그대로) dist/json/tokens.json  빌드 때 import · 읽기만
                               (그대로) dist/web/poppang-tokens.css  --pp-* import · 읽기만
원천                           (그대로) STATUS.md  ?raw로 읽기만

흐름: .github/workflows/docs.yml → team-PopPang/poppang-design (공개)(docs/out 푸시(main)), docs/src/pages/[...slug].astro → DocsLayout.astro · global.css(감쌈), DocsLayout.astro · global.css → SiteHeader · Sidebar · Toc (.astro)(배치), SiteHeader · Sidebar · Toc (.astro) → SearchDialog.tsx(island), SearchDialog.tsx → docs/src/pages/api/search.json.ts(/api/search.json), docs/src/pages/api/search.json.ts → docs/src/content/source.ts · url.ts(색인), docs/src/pages/[...slug].astro → docs/src/content/source.ts · url.ts(listPages), docs/src/content/source.ts · url.ts → docs/lib/tokens.ts(getTokens), DocsLayout.astro · global.css → dist/web/poppang-tokens.css(--pp-* import), docs/lib/tokens.ts → dist/json/tokens.json(import), docs/lib/status.ts → STATUS.md(?raw), foundations/tokens · color · typography · spacing · radius.mdx → TokenTable · TokenPreview (.astro)(import), TokenTable · TokenPreview (.astro) → docs/lib/tokens.ts(getTokens), docs/src/pages/tokens/tokens.json.ts → dist/json/tokens.json(?raw), foundations/tokens · color · typography · spacing · radius.mdx → ColorSwatchGrid.astro(import), foundations/tokens · color · typography · spacing · radius.mdx → TypeSpecimen.astro(import), meta.json · index.mdx · unification · platforms · installation.mdx → SameNameCompare · PlatformStatusTable(import), SameNameCompare · PlatformStatusTable → docs/lib/status.ts(getStatus)
```

| 레이어 | 추가 | 변경 | 삭제 |
| --- | --- | --- | --- |
| CI | `.github/workflows/docs.yml` | 없음 | 없음 |
| 저장소 루트 | 없음 | `package.json`, `package-lock.json`, `.gitignore`, `README.md`, `STATUS.md` | 없음 |
| 테스트 | `docs/test/tokens-lib.test.ts`, `docs/test/status-lib.test.ts`, `docs/test/content-literals.test.ts`, `docs/test/readme-docs.test.ts`, `docs/checks/shell.check.mjs`, `docs/checks/tokens.check.mjs`, `docs/checks/color.check.mjs`, `docs/checks/foundations.check.mjs`, `docs/checks/rules-status.check.mjs`, `docs/checks/out.mjs`, `docs/vitest.out.config.mjs` | 없음 | 없음 |
| 문서 사이트 · 설정 | `docs/package.json`, `docs/astro.config.mjs`, `docs/tsconfig.json`, `docs/src/content.config.ts` | 없음 | 없음 |
| 문서 사이트 · pages | `docs/src/pages/[...slug].astro`, `docs/src/pages/api/search.json.ts`, `docs/src/pages/tokens/tokens.json.ts` | 없음 | 없음 |
| 문서 사이트 · layouts · shell | `docs/src/layouts/DocsLayout.astro`, `docs/src/styles/global.css`, `docs/src/components/shell/SiteHeader.astro`, `docs/src/components/shell/Sidebar.astro`, `docs/src/components/shell/Toc.astro`, `docs/src/components/search/SearchDialog.tsx` | 없음 | 없음 |
| 문서 사이트 · content | `docs/content/meta.json`, `docs/content/index.mdx`, `docs/content/foundations/tokens.mdx`, `docs/content/foundations/color.mdx`, `docs/content/foundations/typography.mdx`, `docs/content/foundations/spacing.mdx`, `docs/content/foundations/radius.mdx`, `docs/content/foundations/unification.mdx`, `docs/content/platforms.mdx`, `docs/content/get-started/installation.mdx` | 없음 | 없음 |
| 문서 사이트 · components | `docs/src/components/tokens/TokenTable.astro`, `docs/src/components/tokens/TokenPreview.astro`, `docs/src/components/tokens/ColorSwatchGrid.astro`, `docs/src/components/tokens/TypeSpecimen.astro`, `docs/src/components/tokens/SameNameCompare.astro`, `docs/src/components/tokens/PlatformStatusTable.astro` | 없음 | 없음 |
| 문서 사이트 · lib | `docs/lib/tokens.ts`, `docs/lib/status.ts`, `docs/src/content/source.ts`, `docs/src/url.ts` | 없음 | 없음 |
| 릴리스 0.3.0(`3f8f819`) | 없음 | `dist/` 5개(원천 버전 줄), `test/expected/` 5개(버전 줄), `docs/checks/shell.check.mjs`(버전을 `package.json`에서 읽음) | 없음 |
| 바뀌지 않음 | 원천(`tokens/`) · 생성기(`src/`) · 1차 테스트 코드 | | |

계획 밖 변경이에요.

| 파일 | 이유 | 결정 번호 |
| --- | --- | --- |
| `docs/src/url.ts` | 셸 링크에 base를 붙이는 `withBase` · `BASE`를 한곳에 둬요 | D-52 |
| `docs/checks/out.mjs` | 빌드 결과 검사 파일들이 `docs/out` 경로 · base를 함께 써요(3~6단계 검사도 씀) | D-46 |

- 바꾸지 않고 쓴 것: `STATUS.md`(`PlatformStatusTable`이 `getStatus()`로 읽음), `dist/json/tokens.json`(빌드 때 import, `/tokens/tokens.json`은 `?raw`), `test/helpers/candidates.mjs`(`tokens.check`가 제외 행을 읽음), `dist/web/poppang-tokens.css`(`global.css`가 import), `STATUS.md`(`?raw`).
- 연동한 것: 공개 저장소 `team-PopPang/poppang-design`(Pages main /), 그 저장소의 쓰기 deploy key, 소스 저장소 secret `PAGES_DEPLOY_KEY`. 키 값은 어디에도 적지 않았어요.
- 검증(릴리스 0.3.0): `npm version 0.3.0 --no-git-tag-version` · `npm run generate` 뒤 `test/expected/` 5개가 새 dist와 `cmp`로 같음, `npm test` 종료 코드 0(57개), `npm run check` · `npm run docs:build` 종료 코드 0, `npm run docs:check` 종료 코드 0(14개). main 실행 build · deploy success, 공개 사이트 머리 "원천 버전 0.3.0" · `tokens.json` `"sourceVersion": "0.3.0"`.
- 검증(8단계 · 합친 뒤): `npm test` 종료 코드 0(57개), `npm run check` · `npm run docs:build` 종료 코드 0, `npm run docs:check` 종료 코드 0(14개). main 실행 46173045189 build · deploy success, 공개 `tokens/tokens.json` `curl -sf` 종료 코드 0 · dist와 바이트 같음, 9쪽 200.
- 검증(7단계): 낡은 dist 임시 브랜치 실행 종료 코드 1(실패 단계 `npm run check`), feature 브랜치 실행 종료 코드 0과 산출물 `docs-out`.
- 검증(6단계): `npm run docs:build` 종료 코드 0, `npm run docs:check -- rules-status` 종료 코드 0(3개), `npm test -- content-literals` 종료 코드 0, `npm run docs:check` 종료 코드 0(14개), `npm test` 종료 코드 0(55개), `npm run check` 종료 코드 0.
- 검증(5단계): `npm run docs:build` 종료 코드 0, `npm run docs:check -- foundations` 종료 코드 0(3개), `npm test -- content-literals` 종료 코드 0, `npm run docs:check` 종료 코드 0(11개), `npm test` 종료 코드 0(55개), `npm run check` 종료 코드 0.
- 검증(4단계): `npm run docs:build` 종료 코드 0, `npm run docs:check -- color` 종료 코드 0(2개), `npm test -- content-literals` 종료 코드 0, `npm run docs:check` 종료 코드 0(8개), `npm test` 종료 코드 0(55개), `npm run check` 종료 코드 0.
- 검증(Q16 수정): `shell.check`에 "사이드바 · 홈 본문 링크가 base 아래 끝 / 주소" 검사를 더했고, 홈 링크 하나에서 끝 `/`를 빼면 `npm run docs:check -- shell` 종료 코드 1, 되돌리면 `npm run docs:check` 종료 코드 0(6개). dev 서버에서 `/poppang-design/foundations/tokens/` 200 · 끝 `/` 없는 주소 404.
- 검증(3단계): `npm test -- content-literals` 종료 코드 0(3개), `npm run docs:build` 종료 코드 0, `npm run docs:check -- tokens` 종료 코드 0(3개), `npm run docs:check` 종료 코드 0(5개), `npm test` 종료 코드 0(55개), `npm run check` 종료 코드 0.
- 검증(2단계): `npm run docs:build` 종료 코드 0, `npm run docs:check -- shell` 종료 코드 0(2개), `npm test` 종료 코드 0(52개), `npm run check` 종료 코드 0. 눈 확인: dev 서버 홈(사이드바 · "원천 버전 0.2.0" · 웹 brand 강조선), 검색 상자 "Poppang" → 홈 2건.
- 안과 달라진 점: 검색 서버를 `createFromSource` 대신 `createSearchAPI` advanced로 만들었어요(D-51). MDX 본문 링크는 상대 경로예요(D-52). meta.json에 구분선 `---기초---` · `---규칙과 지원---`을 넣었고, 아래 쪽이 아직 없어 6단계까지는 구분선만 보여요. `typographyStyles()`가 각 스타일의 font-size 토큰(`token`)도 돌려주고, `status.ts`는 정해진 9행 순서로 돌려줘요(1단계). 앵커로 간 행이 고정 머리에 가리지 않게 `scroll-margin-top`을 줬어요(3단계). Q16 답(D-53)에 따라 2단계 파일 `astro.config.mjs` · `source.ts` · `Sidebar.astro` · `url.ts` · `index.mdx`와 `shell.check`를 고쳤어요(`e08f9ec`). 색 쪽 "앱 역할 표"는 `TokenTable`을 그대로 써서 열이 8개예요(설명은 가로 스크롤 끝). 타이포 쪽에는 굵기 5 · 스타일별 기본 굵기 11 · 행간 · 자간 · 세트별 글꼴 표를 `TokenTable`로 함께 뒀고, 견본 행간 · 자간 px는 소수 둘째 자리에서 반올림해요(5단계). 통일 규칙 쪽의 Android 차이 링크는 비공개 소스 저장소 README 앵커라 조직 밖에서는 열리지 않아요(쪽에 적음). 플랫폼 표 메모의 `코드` 표시는 code로 나눠 보여요(6단계). 배포 job은 매번 `docs/out`을 새 저장소로 만들어 공개 저장소 main에 강제 푸시하고, `_astro/` 폴더가 Jekyll에 지워지지 않게 `.nojekyll`을 넣어요. 공개 저장소는 README 하나로 시작해 첫 배포 전까지 Pages에 README가 보였어요(7단계). 1차는 main에 바로 커밋했고, 2차는 PR #1을 merge commit으로 합쳐 단계 커밋 9개를 남겼어요. feature 브랜치는 지우지 않았어요(8단계).
- 실행 메모: `npm run docs:dev -- --port N`은 포트가 astro에 넘어가지 않아 기본 4321로 떠요. Astro 7 dev 서버는 백그라운드로 떠서 `npx astro dev stop`(docs 폴더)으로 꺼요.

### 진행 기록

- 2026-11-29: 1차를 정리한 뒤 global-planning으로 2차를 시작했어요. 조사 2건(seed 문서 사이트 구현 gp-research-app · sonnet, 웹 gp-research-web · sonnet)을 띄우고 PopPang-DesignSystem은 메인이 직접 정리했어요. 웹 조사는 처음 쓰는 외부 라이브러리 버전 · 호스팅 제약이 계획을 바꿀 수 있어 띄웠어요. 조사 전후 저장소 상태는 같았어요.
- 2026-11-29: 계획(gp-plan · opus)을 받고 검토(gp-review · opus) 판정 "어긋남 9 · 애매 8 · 대조 못 함 3"을 받았어요. 검토: 어긋남 9건 중 9건 반영. 2차 결정을 D-33부터 매기고 1차 결정을 "1차에서 이어짐" 행으로 넣었어요. 한 줄 정의(입력 3개), 제외 행 id 정확 일치, 7단계 검사 먼저(유효한 hex 변경 · `--log-failed`), 그림 상자를 단계별로 나누고 설정 파일 상자 추가, `docs/src/…` 경로, 공식 문서 검색 · MDX 방식 확인 못 한 것, 스와치 세 줄 결정(D-50 · Q14), 스와치 칸 39개 검사로 고쳤어요. 애매 중 셸 글꼴 대체(`system-ui`), 웹 brand를 누가 정했는지(확인 못 한 것), Astro peer 하한 차이(확인 못 한 것)를 반영했어요.
- 2026-11-29: 사용자가 Q2(자체 셸) · Q3(웹 세트 CSS) · Q8(후보 표 싣지 않음) · Q4(GitHub Pages 공개)에 답했어요. team-PopPang이 Free 요금제라 비공개 저장소 Pages가 안 되는 것을 확인하고, 사용자가 "공개 저장소로 배포"를 골랐어요(D-36, R22, Q15).
- 2026-11-29: 사용자가 체크리스트를 승인했어요(남은 질문 11개 추천 채택). 개발을 시작해 second-brain 기능 폴더를 `01_brief/`에서 `02_process/`로 옮겼어요.
- 2026-11-29: 1단계를 구현했어요(`06fb43a`, `feature/design-docs-site` 푸시). 토큰 · 상태 읽기 함수, 테스트 52개 통과.
- 2026-11-29: 2단계를 구현했어요(`1620910`, 푸시). workspaces · 사이트 골격 · 정적 셸 · 검색. 확인 못 한 것 7건을 확인해 지웠고, 검색 서버 방식(D-51)과 base 링크 방식(D-52)을 더했어요.
- 2026-11-29: 3단계를 구현했어요(`2e5ee7a`, 푸시). 토큰 레퍼런스 쪽 · `/tokens/tokens.json` · content-literals. dev 서버에서 끝 `/` 없는 주소의 상대 링크 문제를 찾아 Q16으로 물었어요.
- 2026-11-29: 사용자가 Q16에 A(trailingSlash always)를 골라 `e08f9ec`로 고쳤어요(D-53). 4단계(색 쪽)를 구현했어요(`a492ad4`, 푸시). 눈 확인에서 제목 앵커가 고정 머리에 가리는 것을 찾아 8단계 항목으로 넣었어요(D-54).
- 2026-11-29: 5단계(타이포 · 간격 · 반경 쪽)를 구현했어요(`fe0b280`, 푸시).
- 2026-11-29: 6단계(통일 규칙 · 플랫폼 지원 · 설치 안내)를 구현했어요(`73d422b`, 푸시). 9쪽이 모두 생겼어요.
- 2026-11-29: 사용자 확인 뒤 7단계 1~4를 했어요. 워크플로(`7230203`), 낡은 dist 실패 확인, 공개 저장소 · Pages · deploy key · secret. 배포 job 확인은 main 합치기 방식을 사용자에게 묻고 기다려요.
- 2026-11-29: 사용자가 "8"(8단계까지 끝낸 뒤 한 번에 합치기)을 골랐어요. 8단계(README · STATUS · 제목 여백, `52647c0`)를 하고 PR #1을 merge commit `8eb0cd5`로 합쳤어요. 배포 job이 공개 저장소에 올렸고 공개 사이트 9쪽이 열려요. 2차 구현 완료.
- 2026-11-29: 사용자 요청("2차정리")으로 정리했어요. 원천 버전 0.3.0(`3f8f819`, 토큰 값 그대로), 태그 `v0.3.0`, 공개 사이트 재배포, 합친 feature 브랜치 삭제, 기능 폴더를 `02_process/`에서 `03_release/`로 옮기고 릴리스 노트 `v0.3.0.md`를 썼어요.

### 버전 히스토리

| 날짜 | 내용 |
| --- | --- |
| 2026-11-29 | 처음 작성. 조사 2건 · 계획 · 검토 반영, Q2 · Q3 · Q4 · Q8 답 반영 |
| 2026-11-29 | 승인 반영(남은 질문 추천 채택), 기능 폴더를 `02_process/`로 옮김 |
| 2026-11-29 | 1단계 완료(`06fb43a`) |
| 2026-11-29 | 2단계 완료(`1620910`), D-51 · D-52 추가 |
| 2026-11-29 | 3단계 완료(`2e5ee7a`), Q16 추가 |
| 2026-11-29 | Q16 답 반영(`e08f9ec`, D-53), 4단계 완료(`a492ad4`), D-54와 8단계 항목 추가 |
| 2026-11-29 | 5단계 완료(`fe0b280`) |
| 2026-11-29 | 6단계 완료(`73d422b`) |
| 2026-11-29 | 7단계 진행(워크플로 `7230203`, 공개 저장소 · 키 준비, 배포 확인 대기) |
| 2026-11-29 | 8단계 완료(`52647c0`), PR #1 합침(`8eb0cd5`), 7단계 배포 확인, 구현 완료 |
| 2026-11-29 | 배포: v0.3.0(`3f8f819`), `03_release/`로 옮김 |
| 2026-12-19 | 6차에서 바뀐 결정 표시: 글꼴 Pretendard(D-42 · Q10), 목차 현재 위치(R7) |
| 2026-12-20 | 저장소를 하나로 합친 결정 표시: 배포 위치와 주소(D-36 · Q15 → D-120) |
