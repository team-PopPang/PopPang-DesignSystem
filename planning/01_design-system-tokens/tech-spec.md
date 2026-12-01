# Poppang Design: 로드맵과 1차 토큰 원천

- 프로젝트: design-system (PopPang-iOS · PopPang-AOS · PopPang-FE 공통)
- 브랜치: 새 저장소 PopPang-DesignSystem `main` (https://github.com/team-PopPang/PopPang-DesignSystem, 비공개, 로컬 `~/develop/PopPang/PopPang-DesignSystem`)
- 상태: 배포 (단계 8/8, `d30c4ad`, 태그 `v0.2.0` · 릴리스 노트 `v0.2.0.md`) 2026-11-29
- 작성일: 2026-11-28
- 출처: 사용자 요청(2026-11-28) "팝팡용으로 https://github.com/daangn/seed-design 이런 디자인 시스템만들고싶어 ios, aos, web용으로. 한번 저링크로 내부 파악하고 팝팡용으로 계획해서 secondbrain에 파일 만들어볼래 기획?", "sdui spec랑 별개로 판단할거야", 고쳐 달라는 요청 "디자인도 ios, aos다르더라도 ios기준으로 색상, 크기, 폰트 통일할거고, 웹이랑 ios는 다를 수 있어 … seed design처럼 poppang design을 문서로 만들고 렌더링해서보여주는거, 그리고 이를 라이브러리화하려는거야 … 그리고 mcp화하는거지. seeddesign이 문서사이트, 또 라이브러리랑 mcp 등 어떤거 지원하는지 분석해서 기획에 보강해"
- 같은 내용: `tech-spec.html` · 아티팩트 https://claude.ai/artifact/LWDfjqaa4efJxuTgfY9kGh

Poppang Design을 당근 SEED Design처럼 문서 사이트 · 라이브러리(iOS · Android · 웹) · MCP로 만드는 로드맵이고, 이 테크 스펙은 그중 1차를 다뤄요. 1차는 새 저장소 PopPang-DesignSystem에 앱 토큰 세트(iOS · AOS 공통)와 웹 토큰 세트를 따로 두고, 생성기로 Swift · Kotlin · CSS · JSON 파일 4개를 만들어요. 토큰 값은 지금 앱 코드에서 스크립트로 가져오지 않고, AI가 iOS · AOS · 웹 코드를 분석해 만든 후보 중 사람이 고른 것만 원천과 문서에 더해요. 그래서 지금 코드와 수치가 조금 다를 수 있어요. iOS와 AOS는 iOS 기준으로 색 · 크기 · 글꼴을 통일하고, 웹은 iOS와 달라도 돼요. React Native(PopPang-RN)는 iOS · AOS 다음 플랫폼으로, 앱 세트를 따라요(8단계).

## 한눈에 보기: 로드맵 · 통일 규칙 · 1차 구조 · 경계

seed-design `1de4a04`, PopPang-iOS `36c5d09`, PopPang-AOS `26831e2`, PopPang-FE `d5d746d` 기준이에요.

### ① 로드맵: 원천 하나에서 문서 사이트 · 라이브러리 · MCP로 키워요

![① 로드맵: 원천 하나에서 문서 사이트 · 라이브러리 · MCP로 키워요](images/overview-1.svg)

```text
1차  토큰 원천 · 생성기 5 (Swift · Kotlin · RN · CSS · JSON) · 8단계  ← 이 스펙
2차  문서 사이트 (Astro + Fumadocs)
3차  라이브러리 SPM · Maven · npm (조직 안 배포)
4차  llms.txt · MCP tool 5개 · Skill
5차~ 컴포넌트
```

- 2차 이후는 각각 다음 테크 스펙이에요(D-21).
- 각 차수가 seed의 무엇에 대응하는지는 요약의 로드맵 표에 있어요.

### ② 통일 규칙: 앱은 iOS 값 하나, 웹은 따로 정의해요

![② 통일 규칙: 앱은 iOS 값 하나, 웹은 따로 정의해요](images/overview-2.svg)

```text
코드 분석(AI) → 후보 표 → 사람이 고름 → 원천 · 문서
앱 세트 (iOS · AOS · RN 공통) = iOS 코드를 기준으로 고른 값
웹 세트 (따로 정의) = 웹 코드를 기준으로 고른 값
지금 코드와 수치가 조금 다를 수 있음
항목마다 지원 플랫폼 iOS · AOS · RN · 웹
```

- 스크립트로 앱 코드 값을 가져오지 않아요. 후보 표에서 채택 · 수정한 것만 원천에 들어가요(D-30, R17).
- 웹 세트는 앱 세트와 이름이 같아도 값이 독립이고, Swift · Kotlin 출력은 앱 세트에서만 나와요(D-29, R15).

### ③ 1차 구조: 원천 → 검사 → 생성기 4 → dist 4개

![③ 1차 구조: 원천 → 검사 → 생성기 4 → dist 4개](images/overview-3.svg)

```text
analysis/candidates.md → tokens/app/*.yaml 7 · tokens/web/*.yaml → validate → 생성기 4
→ PPTokens.swift · PPTokens.kt · poppang-tokens.css · tokens.json
analysis/candidates.md에서 고른 행만 원천으로 · check · 태그 v0.1.0
앱 세트: 팔레트 13 · 역할 14 · 간격 9 · 반경 3 · 글자 11
```

- `tokens.json`은 2차 문서 사이트와 4차 MCP가 함께 읽는 데이터예요(D-23).
- Swift · Kotlin 출력은 앱 코드에 기대지 않는 독립 코드예요(D-22).

### ④ 경계: 1차는 앱 코드를 건드리지 않아요

![④ 경계: 1차는 앱 코드를 건드리지 않아요](images/overview-4.svg)

```text
× iOS · AOS 앱 내부 (D-15)
× 웹 앱 적용 (D-20)
× 다크 모드 값 (D-8)
× Figma MCP · Rootage CDN · CLI registry
× SDUI Spec 연동 (D-1)
```

- 앱 · 웹이 토큰을 쓰는 방법은 3차 라이브러리와 문서 설치 안내로 다뤄요.
- 컴포넌트는 5차 이후예요.

## 요약

Poppang Design 로드맵과 그 1차 계획이에요. 2026-11-28에 사용자가 체크리스트를 승인했고, 남은 질문은 모두 추천을 채택했어요. 새 저장소 PopPang-DesignSystem(team-PopPang, 비공개)에서 1단계를 끝냈어요. 후보 표 판정은 AI 제안을 사용자가 그대로 승인했어요. 앱 저장소 코드는 고치지 않았어요.

### 범위

- 한다 (1차, 이번 테크 스펙)
  - AI가 iOS(`36c5d09`) · AOS(`26831e2`) · 웹(`d5d746d`) 코드를 분석해 토큰 후보 표(`analysis/candidates.md`)를 만들고, 사람이 행마다 채택 · 수정 · 제외를 정해요(D-30).
  - 새 저장소에 Rootage 형식 YAML 원천을 둬요. 후보 표에서 고른 값만 앱 세트 `tokens/app/`(iOS · AOS 공통)와 웹 세트 `tokens/web/`에 따로 넣어요.
  - 원천 검사기와 생성기 4종(Swift · Kotlin · CSS · JSON), 생성물 최신 검사(`check`)를 둬요.
  - README에 통일 표(AOS가 iOS를 따르려면 바꿀 값 · 새로 따를 값, 웹 세트 값)를 두고, STATUS.md에 항목별 iOS · AOS · 웹 지원 상태 표를 둬요.
  - React Native(PopPang-RN)를 iOS · AOS 다음 플랫폼으로 더해요. 앱 세트에서 `dist/react-native/tokens.ts`를 만들고 지원 플랫폼에 `react-native`를 넣어요(8단계, D-31 · D-32).
  - 2차 이후 목표 기능을 아래 로드맵 표에 적어요.
- 안 한다
  - SDUI Spec과의 통합 · 연동 · 토큰 공유 (D-1)
  - iOS · AOS 앱 내부에 붙이는 일: DSKit 확장, AOS `ui/theme` 교체 (D-15)
  - 웹 앱(PopPang-FE)에 생성 CSS를 넣는 일 (D-20)
  - 2차 문서 사이트 · 3차 라이브러리 배포 · 4차 llms · MCP · Skill · 5차 이후 컴포넌트: 다음 테크 스펙 (D-21)
  - 화면 하드코딩 값 이관(iOS `.padding(숫자)` 약 315~335곳, AOS `N.dp` 756건 등) (D-15)
  - 지금 앱 코드에서 값을 스크립트로 추출 · 동기화하는 일, 앱 코드와 원천 값을 같게 유지하는 검사 (D-30)
  - 그림자 · 모션 · 햅틱 · 그라디언트 토큰, 다크 모드 값 (D-8)
  - Figma 동기화 · Figma MCP(Q12), codemod, Rootage CDN, CLI registry
- 정하지 않은 것
  - PopPang-RN과 PopPang-Admin을 대상에 넣을지
  - 아이콘 체계(seed 아이콘은 저장소 밖 `@karrotmarket/*`)
  - 새 저장소의 CI 구성(릴리스 워크플로는 3차)
  - 문서 사이트 호스팅 위치와 공개 여부(2차, seed는 Cloudflare Pages)
  - Swift 모듈 이름 · Maven group · npm 이름(3차). 1차 생성물에는 Kotlin 패키지 이름만 들어가요(D-22)
  - 글꼴 파일을 패키지 · 문서 사이트에 넣을지(라이선스 확인 못 함)

로드맵이에요.

| 차수 | 목표 | 주요 산출물(seed 대응 근거) | 테크 스펙 |
| --- | --- | --- | --- |
| 1차 | 토큰 원천 · 통일 규칙 · 생성기 | 앱 세트 YAML 7개 · 웹 세트 YAML, `validate`, 생성기 4, `check`, 태그 `v0.1.0`, README 통일 표, STATUS.md (seed `packages/rootage/color.yaml:1-8`, `docs/lib/rootage.ts:1-20`, `docs/lib/platform-status.ts:7-24`) | 이 스펙 (8단계, 8단계는 React Native 출력 · 플랫폼 추가) |
| 2차 | 문서 사이트에서 토큰을 렌더링해 보여 주기 | AI 코드 분석 → 후보 표 → 사람이 고른 것만 쪽에 더하는 절차(D-30), Astro + Fumadocs 정적 사이트(seed `docs/astro.config.ts:1-30`). Foundations: 팔레트 스와치 앱 · 웹 두 줄(`color-grid.tsx:12-40`), 역할 표, 토큰 레퍼런스 표(`token-reference.tsx:1-42`, 열은 이름 · 앱 값 · 웹 값 · alias 체인 · Swift · Kotlin · CSS 이름), 타이포 11 스타일 견본, 간격 · 반경 표(`spacing.mdx`), 통일 규칙 쪽, 플랫폼 지원 표(`progress-board.mdx`, STATUS 데이터), 설치 안내 자리, `/tokens/*.json` 게시(`src/pages/rootage/[...path].ts:1-25`), 문서 검색(`src/pages/api/search.json.ts:1-25`) | 다음 `02_design-docs-site`(안) |
| 3차 | 라이브러리화 | iOS SPM(저장소 루트 `Package.swift`, git 태그, 선례 iOS `Tuist/Package.swift:147`), Android GitHub Packages Maven(선례 AOS `settings.gradle.kts:14-40`), 웹 npm 토큰 패키지(CSS 변수 · Tailwind v4 `@theme` · tokens.json, seed `css` · `tailwind4-theme` · `rootage-artifacts`), 원천 version 하나로 세 레지스트리 릴리스(seed `release-publish.yml`을 lockstep으로 줄임), React Native npm 토큰 패키지(앱 세트 `tokens.ts`, GitHub Packages npm, D-31), 문서 설치 안내 4쪽(seed `installation/vite.mdx`), CHANGELOG 쪽, 생성 Swift · Kotlin 컴파일 확인 | 다음 `03_design-libraries`(안) |
| 4차 | AI 에이전트가 쓰게 | `/llms.txt` · `/llms/<경로>.txt` · `llms-full.txt`(seed `src/pages/llms.txt.ts`, `scripts/generate-llms-full.ts`), 쪽마다 "LLM용 마크다운"(`DocsArticle.astro:54`), 문서 MCP tool 5개(`discover` · `list_docs` · `get_doc` · `get_full_docs` · `get_tokens`, seed `packages/docs-mcp/src/tools/`), stdio + `npx`, 데이터는 패키지에 넣음(D-27), `poppang-design` Skill(seed `skills/seed-design/SKILL.md:1-25`, 플랫폼은 iOS · Android · 웹으로 판별) | 다음 `04_design-ai`(안) |
| 5차 이후 | 컴포넌트 | 컴포넌트 스펙(seed `components/*.yaml`), 버튼 · 칩 · 토스트 · 시트 · 다이얼로그, 컴포넌트마다 iOS · AOS · React Native · 웹 지원을 따로 가짐(D-29 · D-31), RN 컴포넌트는 PopPang-RN `src/PopPangDesignSystem/components/` 4개가 출발 후보, 문서 컴포넌트 쪽(웹은 라이브 예제 `ComponentExample.astro:1-45`, iOS · AOS는 캡처), CLI registry 재판단 | 이후 |
| 범위 밖 | 하지 않음 | Figma MCP · Figma 동기화 · codegen · 위젯, Rootage CDN, Storybook · Chromatic, Sanity, codemod, 과거 버전 문서, 번들러 플러그인 | 없음 |

seed에서 가져올 것 · 줄일 것 · 뺄 것이에요.

| 영역 | seed가 하는 것 | 팝팡 | 차수 | 이유 | 근거 |
| --- | --- | --- | --- | --- | --- |
| 토큰 원천 | Rootage YAML(`kind: Tokens`, `values.<mode>`, `$` alias) | 가져와요 | 1차 | 사람이 읽는 원천 | seed `packages/rootage/color.yaml:1-8` |
| 컬렉션 · 모드 | global · color(light · dark) · motion · viewport-width | 줄여요: `global(default)` · `color(theme-light)` | 1차 | 다크 모드 자리만(D-8) | seed `collections.yaml:5-33` |
| 플랫폼별 값 | 플랫폼 축이 없어요 | 더해요: 앱 세트 · 웹 세트 | 1차 | iOS · AOS는 같고 웹은 다를 수 있어요(D-14, D-29) | seed `collections.yaml` |
| 생성 엔진 | rootage-core · cli(`private` `0.0.0`, Swift · Kotlin 없음) | 빼고 직접 작성해요 | 1차 | npm으로 못 받고 네이티브 출력이 없어요 | seed `ecosystem/rootage/core/package.json:2-4` |
| 토큰 JSON | `rootage-artifacts` JSON을 문서가 import하고 `/rootage/**`로 게시 | 가져와요: `dist/json/tokens.json` | 1차(게시는 2차) | 문서 · MCP 공통 데이터 | seed `docs/lib/rootage.ts:1-20` |
| 생성물 규칙 | 직접 수정 금지, 출력 전체 일치 테스트 | 가져와요 | 1차 | 원천과 어긋남 방지 | seed `AGENTS.md:35` |
| 문서 사이트 기술 | Astro + Fumadocs(`@fumadocs/astro@0.3.0`), React island | 가져와요(D-25) | 2차 | 토큰 표 · llms 라우트를 옮기기 쉬워요 | seed `docs/astro.config.ts:1-30` |
| Foundations | color · typography · spacing · radius 외 12종 | 줄여요: 색 · 역할 · 토큰 레퍼런스 · 타이포 · 간격 · 반경 · 통일 규칙 | 2차 | 토큰이 있는 종류만 | seed `docs/content/foundations/` |
| 색 스와치 · 토큰 표 | `ColorGrid` · `TokenReference`(이름 · 값 · 참조 체인) | 가져와요 + 앱 · 웹 두 값, 세 플랫폼 이름 열 | 2차 | 통일 규칙을 눈으로 봐요 | seed `color-grid.tsx:12-40`, `token-reference.tsx:1-42` |
| 타이포 미리보기 | 전용 컴포넌트가 없어요 | 더해요: 11 스타일 견본 | 2차 | "렌더링해서 보여주는" 요청 | seed `typography.mdx:37-85` |
| 라이브 예제 · 컴포넌트 가이드 | `ComponentExample`(React island), 컴포넌트 약 55쪽, `ComponentSpecBlock` | 빼요(5차 이후) | 5차 이후 | 컴포넌트가 없어요 | seed `ComponentExample.astro:1-45` |
| 플랫폼 상태 | `ProgressBoardTable`(Figma · React · Lynx · iOS · Android), 값은 Sanity | 줄여요: STATUS.md(iOS · AOS · 웹), Sanity 없이 | 1차 표 · 2차 쪽 | 원격 CMS가 필요 없는 규모 | seed `platform-status.ts:7-24` |
| 검색 | Orama 색인(문서 · changelog · 컴포넌트 · 토큰), 한국어 토크나이저 | 줄여요: 문서 검색 하나 | 2차 | 문서가 적어요 | seed `search.json.ts:1-25` |
| 다크 모드 토글 · 과거 버전 문서 · Storybook | 있음 | 빼요 | 범위 밖 | 다크 값이 없고 규모 대비 비용이 커요 | seed `root-attributes.ts:6-12`, `docs-version-switcher.tsx:1-40` |
| 변경 이력 | CHANGELOG 파싱 뷰어, 업그레이드 가이드 | 줄여요: CHANGELOG 한 쪽 | 3차 | 버전이 하나(D-26) | seed `docs/components/changelog-viewer/` |
| llms.txt | 전체 · 섹션 · 쪽별 `.txt`, `llms-full`, MDX AST 룰 13개 | 줄여요: 전체 · 쪽별 · full 하나, 룰은 토큰 표 하나 | 4차 | 커스텀 MDX 태그가 적어요 | seed `docs/lib/llms/AGENTS.md:1-30` |
| 문서 MCP | `@seed-design/docs-mcp` tool 8개, stdio, 런타임 fetch(LRU 5분 · 100개 · 50MB) | 줄여요: tool 5개(아이콘 3개는 아이콘 체계가 없어 뺌), stdio, 데이터는 패키지에 넣음 | 4차 | 설치한 버전과 답이 맞아요(D-27) | seed `packages/docs-mcp/src/tools/`, `fetch.ts:8-10` |
| Figma MCP | `@seed-design/mcp` tool 13개 + 실험 5개, WebSocket 플러그인 | 빼요 | 범위 밖 | Figma 변수 확인 못 함(Q12) | seed `packages/mcp/src/tools.ts:167-714` |
| Skill | `seed-design` Skill(탐색 · 판정, Doctor) | 줄여요: `poppang-design` Skill, Doctor 뺌 | 4차 | 판정할 컴포넌트가 없어요 | seed `skills/seed-design/SKILL.md:1-25` |
| 웹 패키지 | 최상위 20개 + headless · utils 약 84개, 모두 public | 줄여요: 토큰 npm 하나 | 3차 | 웹은 Tailwind v4 `@theme`만 써요 | 근거 5 주제 6, 웹 `globals.css:18-35` |
| 번들러 플러그인 · Tailwind 3 | vite · webpack · rsbuild, tailwind3-plugin | 빼요 | 범위 밖 | 웹이 쓰지 않아요 | seed `installation/vite.mdx:114-126` |
| 네이티브 라이브러리 | 공개 저장소에 없음(`.swift` · `.kt` 0개) | 더해요: SPM · Maven | 3차 | seed 선례가 없어 팝팡 선례를 따라요 | iOS `Tuist/Package.swift:147`, AOS `settings.gradle.kts:14-40` |
| CLI registry | `@seed-design/cli add ui:<id>` | 빼요(5차 이후 재판단) | 5차 이후 | 복사할 스니펫이 없어요 | seed `docs/registry/schema.ts:1-40` |
| codemod · Rootage CDN | transform 19개 · R2 + Worker | 빼요 | 범위 밖 | 이관은 앱 일이고 `/tokens/*.json` · npm JSON으로 충분해요 | seed `tools/rootage-cdn/README.md:3-11` |
| 릴리스 | changesets 독립 버전 | 줄여요: 원천 version 하나 lockstep + git 태그 | 3차 | 원천이 하나예요 | seed `.changeset/config.json:5-8` |

### 남은 결정

없음. 2026-11-28 승인 때 Q2 · Q4 · Q5 · Q12 · Q13 · Q15 · Q16 · Q17 · Q19 · Q20 · Q21 · Q22 · Q25, 2026-11-29 승인 때 Q26의 추천을 채택했어요.

### 확인 못 한 것

| 무엇 | 왜 못 했나 | 영향 받는 곳 | 확인할 방법 |
| --- | --- | --- | --- |
| seed의 iOS · Android 구현 위치와 컴포넌트별 네이티브 상태 값 | 저장소에 `.swift` · `.kt`가 0개이고, 상태 값은 Sanity 원격 데이터예요(`component.ts:80-90`) | D-26, 3차 네이티브 패키지 형태 | 사용자 동의 후 seed-design.io progress-board 쪽 열기 |
| docs-mcp tool 이름이 문서와 코드에서 달라요 | 문서 `docs-mcp.mdx`는 `discover_tools` · `list_react_*` 등, 코드 `registerTool`은 8개예요 | 4차 tool 목록(코드 기준) | npm `@seed-design/docs-mcp@0.7.1`과 대조 |
| seed react-headless · lynx-react-headless · utils의 공개 여부 | 근거 5 조사에서 확인 못 했고, 검토가 `private` 없는 패키지 104개를 셌어요 | 웹 패키지 비교 표 | 패키지별 `package.json` 확인 |
| Rootage CDN의 대상 사용자, seed가 Next에서 Astro로 옮긴 이유, `@fumadocs/astro@0.3.0` 안정성, seed `docs:generate` 루트 스크립트 | 문서에 없거나 depth 1 clone이라 이력이 없어요 | D-25, 2차 | 2차 조사 |
| S-CoreDream · Pretendard 재배포 라이선스 | 라이선스 문서를 보지 않았어요 | D-26, 3차 글꼴 등록, 2차 타이포 견본 | 글꼴 라이선스 원문 확인 |
| SPM 루트 `Package.swift` · 태그 형식(`v0.1.0` · `0.1.0`) · 비공개 저장소의 `tuist install` 인증 | 확인하지 않았어요 | D-24, D-26, 6단계 태그 | `git ls-remote --tags https://github.com/team-PopPang/PopPangListKit.git` |
| GitHub Packages npm 범위 이름 규칙과 토큰 필요 여부 | GitHub 문서를 보지 않았어요 | D-26, D-28(MCP `npx` 설정) | GitHub Packages 문서 확인 |
| 생성 Swift · Kotlin이 컴파일되는지 | 1차 완료 조건은 출력 전체 일치뿐이에요 | R4, R5 | 3차 첫 단계 패키지 빌드 |
| 웹 색 12개의 쓰임과 iOS 역할의 대응 | 웹 세트는 앱 세트와 독립이라 1차에는 필요 없지만, 문서 표에서 두 값을 나란히 놓을 기준이 이름뿐이에요 | 2차 토큰 표 | 디자이너 · 웹 담당자 확인 |
| 웹 brand(#e8503c)를 누가 왜 정했는지 | 웹 `docs/superpowers/` 12개를 읽지 않았어요 | 웹 세트 값 | 그 문서 읽기 또는 웹 담당자 확인 |
| 웹 굵기 숫자 대응(light~extra-bold → 숫자) | 근거가 없어요(웹은 bold 13회 · semibold 4회) | R6, 2차 타이포 견본 | 디자이너 확인 |
| AOS `RenewalBold` scdream7 · `Black20` scdream9의 의도 | 이름과 파일이 달라요(`RenewalUi.kt:50`, `Type.kt:9-10`) | R11 통일 표 | 디자이너 확인 |
| Figma "팝팡 리뉴얼 최종"에 변수가 있는지 | iOS `design-system.md:28`과 `:49`가 어긋나요 | R2, Q12 | 사용자 동의 후 Figma 변수 조회 |
| 웹 `AGENTS.md` "첫 수직 단위" 제한이 지금도 유효한지 | 문서에 없어요 | 3차 웹 npm 설치(D-20) | 웹 담당자 확인 |
| 하드코딩 개수(정규식에 따라 iOS `.padding` 315~335, AOS Toast 31~46), AOS `Vendor/` · ktlint, `colors.xml` 참조, 토스트 · 칩 다른 이름, seed 토큰 계층 | 1판에서 확인 못 했고 앱 적용이 범위 밖이 됐어요 | 3차 설치 안내, 5차 컴포넌트 | 그 차수 조사 |
| 새 저장소를 만들 권한과 조직 설정 | 조사 범위 밖이에요 | D-2, 1단계 | 사용자 확인 |

## 개념 정리

| 개념 | 한 줄 뜻 | 이 기능에서 왜 필요한가 | 자세한 곳 |
| --- | --- | --- | --- |
| 토큰 원천(seed: Rootage) | `kind: Tokens` · `data.collection` · `tokens.$이름.values.<모드>` YAML이에요 | 모든 출력이 여기서 나와요 | 근거 1 주제 2 |
| 코드 분석 후보 표 | `analysis/candidates.md`. AI가 앱 · 웹 코드를 읽어 행마다 세트 · 토큰 이름 · 지금 코드 값 · 코드 위치 · 제안 값 · 판정(채택 · 수정 · 제외)을 적어요 | 원천은 이 표에서 채택 · 수정한 행만 받아요. 값이 지금 코드와 달라도 돼요(D-30) | R17 |
| 앱 세트 | `tokens/app/`. iOS 코드를 기준으로 고른 값이고 iOS · AOS가 같이 써요. React Native도 8단계부터 같이 써요(D-32) | iOS 기준 통일의 원천이에요(D-14) | 근거 2 |
| 웹 세트 | `tokens/web/`. 웹 코드를 기준으로 고른 값이고 앱 세트와 이름이 같아도 값은 독립이에요 | 웹은 iOS와 다를 수 있어요(D-29) | 근거 4 |
| 지원 플랫폼 | 항목마다 iOS · AOS · 웹 지원을 따로 가져요. 한 플랫폼에만 있는 항목도 있어요 | 토큰과 나중 컴포넌트가 플랫폼마다 다를 수 있어요(D-29) | seed `platform-status.ts:7-24` |
| 팔레트 / 역할(seed: Scale / Semantic) | `$color.palette.main-orange` → `$color.role.brand` | 화면은 역할 이름만 써요 | seed `design-token/index.mdx:19-25` |
| alias | `$`로 시작하는 값은 같은 세트의 다른 토큰을 가리켜요. 없으면 생성이 실패해요(R3) | 역할 → 팔레트 연결을 검사해요 | seed `color.yaml` |
| 컬렉션 · 모드 | `global(default)`, `color(theme-light)` | 다크 모드 자리예요(D-8) | seed `collections.yaml:5-12` |
| 굵기 이름 → 글꼴 | light 3 · regular 4 · medium 5 · bold 6 · extra-bold 7. PostScript 이름은 `S-CoreDream-6Bold`, 파일은 `SCDream6`이에요 | 독립 Swift · Kotlin이 글꼴을 가리켜요(D-22) | iOS `UIFont+SCDream.swift:6-28` |
| 단위 변환 | `4px` → Swift `4`, Kotlin `4.dp`, 글자 `.sp`, CSS rem(÷16) | 플랫폼마다 단위가 달라요 | 웹 `globals.css:32-33` |
| 생성 파일 | `PPTokens.swift` · `PPTokens.kt` · `poppang-tokens.css` · `tokens.json`. 머리에 원천 버전 | 손으로 고치면 어긋나요(R7, R12) | seed `AGENTS.md:35` |
| 토큰 JSON(seed: rootage-artifacts) | 토큰마다 세트 · 값 · alias 체인 · 지원 플랫폼 · 세 플랫폼 이름 | 문서 표와 MCP가 같은 데이터를 읽어요(D-23) | seed `docs/lib/rootage.ts:1-20` |
| 플랫폼 상태 값 | ready · in-progress · not-ready · deprecated · not-planned | STATUS.md와 2차 지원 표의 값이에요 | seed `platform-status.ts:7-24` |
| llms.txt | `/llms.txt`(인덱스), `/llms/<경로>.txt`(쪽별, 줄 1 제목 · 줄 2 URL · 줄 3 Source), `llms-full.txt` | 4차에 에이전트가 문서를 텍스트로 읽어요 | seed `generate-llms-full.ts:13-22` |
| MCP tool · stdio | 에이전트가 부르는 함수이고, `npx -y <패키지>`로 띄워 표준 입출력으로 통신해요 | 4차 범위와 배포 방식이에요(D-27, D-28) | seed `docs-mcp/src/stdio.ts:1-12` |
| Skill | `SKILL.md`에 탐색 · 판정 절차만 두고 문서는 복사하지 않아요. `npx skills add <저장소> --skill <이름>` | 4차 `poppang-design` Skill 형태예요 | seed `skills/seed-design/SKILL.md:1-25` |
| lockstep 버전 | 원천 `package.json` version 하나를 세 패키지 · MCP가 같이 써요 | 앱 셋의 토큰 버전이 같아야 통일이 확인돼요(D-26) | seed `.changeset/config.json:5-8` |

## 요구사항과 동작

| 번호 | 조건 | 결과 | 예외 · 비고 | 결정 |
| --- | --- | --- | --- | --- |
| R1 | 새 저장소에서 `npm run generate`를 실행하면 | `dist/ios/PPTokens.swift`, `dist/android/PPTokens.kt`, `dist/web/poppang-tokens.css`, `dist/json/tokens.json` 4개가 나와요 | 명령은 만들 명령이에요 | D-2, D-3, D-4, D-5, D-23 |
| R2 | 앱 세트(`tokens/app/`)에 넣는 토큰 | 팔레트 13, 역할 14(`tab-selected`는 팔레트 없이 #A3172B 직접 값), 간격 9, 반경 3, 글자 크기 11, 굵기 이름 5, 스타일별 기본 굵기 11, 행간 1.4 · 자간 0.02, 글꼴 패밀리 1(`$font-family.base` S-CoreDream) | 종류와 수는 iOS `36c5d09` 분석의 출발 후보예요. 값은 후보 표에서 확정하고 지금 코드와 다를 수 있어요. `color` 모드는 `theme-light` 하나예요 | D-7, D-8, D-14, D-18, D-19, D-30 |
| R3 | 다음 중 하나라도 있으면: 같은 세트에 없는 토큰을 가리키는 alias, 모드 값 빠짐, `$<종류>.`로 시작하지 않는 이름, 지원 플랫폼 값이 iOS · AOS · 웹 밖임 | `npm run generate`가 0이 아닌 종료 코드로 끝나고 `dist/`를 쓰지 않아요 | 다크 값이 없어도 실패하지 않아요 | D-3, D-8, D-29 |
| R4 | Swift 생성기 | 앱 세트에서 `PPTokens`를 내요: 팔레트 · 역할 색(SwiftUI `Color(red:green:blue:)`), 간격 · 반경(`CGFloat`), 글자 크기 · 기본 굵기, 굵기 → PostScript 이름(`S-CoreDream-6Bold`)과 파일 이름(`SCDream6`) | `import SwiftUI`만 쓰고 DSKit에 기대지 않아요. 웹 세트 값은 들어가지 않아요 | D-22, D-15 |
| R5 | Kotlin 생성기 | 앱 세트에서 `com.poppang.design.tokens` 패키지의 `PPPalette` · `PPColor` · `PPSpacing` · `PPRadius` · `PPFontSize`(Compose `Color` · `Dp` · `TextUnit`)와 굵기 → 글꼴 파일 이름 문자열(`scdream3`~`scdream7`)을 내요 | 앱 패키지와 앱 `R.font`에 기대지 않아요. 웹 세트 값은 들어가지 않아요 | D-22, D-7 |
| R6 | CSS 생성기 | 웹 세트에서 `:root`에 `--pp-<종류>-<분류>-<이름>`을 내요(예: `--pp-color-role-brand: #e8503c`). 웹 색 12개와 `--pp-font-family-base`(Pretendard)가 들어가요. 크기는 rem(÷16)이에요 | 굵기 숫자는 내지 않아요(확인 못 함) | D-7, D-19, D-29 |
| R7 | `dist/`가 원천에서 다시 만든 결과와 다르면 | `npm run check`가 종료 코드 1로 끝나요 | 머리 주석과 `$generated`의 원천 버전도 비교해요 | D-13, D-23 |
| R8 | iOS DSKit에 생성 파일을 넣는 일 | 범위 밖(D-15) | 앱이 쓰는 방법은 3차 문서 설치 안내로 다뤄요 | D-15 |
| R9 | AOS `ui/theme`에 생성 파일을 넣는 일 | 범위 밖(D-15) | AOS 코드와 원천의 차이는 R11 참고 표에 둬요 | D-15 |
| R10 | 웹 `globals.css`에 생성 파일을 넣는 일 | 범위 밖(D-20) | 웹이 쓰는 방법은 3차 npm과 설치 안내로 다뤄요 | D-20 |
| R11 | README를 열면 | 통일 표 세 부분이 보여요. (1) 앱 세트 값은 후보 표에서 고른 값 (2) 분석 시점 AOS 코드와의 차이(참고, 앱 코드는 사람이 UI를 구현하며 맞춰요): 같은 이름 · 값 9개는 그대로, mainRed #E06B00 → #DD0000, 이름 mainGray1 → mainGray, AOS에 이름이 없는 iOS 역할 팔레트 3개(subOrange2 #FFF6ED · subBlack #000000 · subWhite #FFFFFF)를 새로 따름, 간격 9 · 반경 3을 새로 따름, 글자 스타일 26 → 11(AOS에만 있는 24 · 8 · 7sp, iOS에만 있는 26pt), `RenewalBold` scdream7 → bold 6, 리뉴얼 Inter · Noto Sans KR → S-CoreDream, `Black20`(scdream9)은 굵기 이름 밖 (3) 웹 세트 값: 색 12 · Pretendard | AOS의 apple(#000000) · google(#FFFFFF)은 값이 같지만 로그인 브랜드 색이라 앱 세트와 따로 둬요. 원천 밖 AOS 색(kakao · mainGray9 등)은 넣지 않아요. (2)의 값은 1판 조사(`26831e2`) 기준이고, 원천 값이 바뀌면 함께 고쳐요 | D-14, D-18, D-30 |
| R12 | 생성 파일 4개의 머리 | Swift · Kotlin · CSS는 "생성 파일. 직접 고치지 않는다"와 원천 버전(`0.1.0`)을 주석으로 적어요. JSON은 `$generated: { note, sourceVersion }` 필드로 적어요 | 통합 확인에서 네 파일의 원천 버전이 같아야 해요 | D-13 |
| R13 | 웹 세트(`tokens/web/`)에 넣는 토큰 | 출발 후보는 웹 `d5d746d` `globals.css`의 색 12개(page-background · surface · surface-muted · text-strong · text-muted · brand · brand-strong · brand-deep · border-soft · focus · state-open · state-upcoming), 반경 `card` 1rem, `$font-family.base` Pretendard | 값은 후보 표에서 확정하고 지금 웹 코드와 다를 수 있어요. 이름이 앱 세트와 같아도(brand · text-strong) 값은 독립이에요 | D-29, D-30 |
| R14 | `dist/json/tokens.json` | 토큰마다 id · 세트(app · web) · 종류 · 컬렉션 · 모드별 값 · alias 체인 · 지원 플랫폼(iOS · AOS · 웹) · Swift 이름 · Kotlin 이름 · CSS 변수 이름이 있어요 | 2차 문서 표와 4차 MCP `get_tokens`가 이 파일을 읽어요 | D-23, D-29 |
| R15 | 통일 검사 | Swift · Kotlin 출력의 토큰 이름 · 값이 앱 세트와 하나하나 같고, 둘이 서로 같아요 | 다르면 `npm test -- unify`가 실패해요 | D-14, D-22 |
| R16 | STATUS.md를 열면 | 행(토큰 원천 · 앱 세트 · 웹 세트 · iOS 패키지 · Android 패키지 · npm 패키지 · 문서 사이트 · MCP)마다 iOS · AOS · 웹 열을 따로 가진 지원 상태 표가 보여요. 값은 seed 상태 5개예요 | 한 플랫폼에만 있는 행은 다른 열이 not-planned예요(예: 웹 세트는 iOS · AOS가 not-planned) | D-29 |
| R17 | 원천에 토큰을 더하거나 값을 바꾸려면 | 먼저 `analysis/candidates.md` 후보 표에 행(세트 · 토큰 이름 · 지금 코드 값 · 코드 위치 · 제안 값 · 판정)을 두고, 판정이 채택 · 수정인 행만 원천에 들어가요. 원천의 토큰 · 값은 후보 표의 채택 · 수정 행과 하나하나 같고, 제외 행은 원천에 없어요 | 후보 표는 AI가 코드를 분석해 쓰고 사람이 판정해요. 앱 코드에서 값을 자동으로 가져오는 스크립트는 두지 않아요. 다르면 `npm test -- candidates-sync`가 실패해요 | D-30 |
| R18 | React Native 생성기(8단계) | 앱 세트에서 `dist/react-native/tokens.ts`를 내요: `export const ppTokens = { palette, color, spacing, radius, fontSize, lineHeightRatio, letterSpacingRatio, fontFamily, fontWeight, defaultWeight } as const`. 색은 hex 문자열, 크기는 숫자(dp), 굵기는 글꼴 파일 이름(`scdreamN`)이에요. 앱 세트 `platforms`에 `react-native`를 넣고, 통일 검사(R15)가 RN 출력도 같은 값인지 보고, STATUS.md에 React Native 열을 더해요 | 웹 세트 값은 들어가지 않아요. 후보 표에 RN 지금 값(PopPang-RN `colors.ts` 10색) 열을 더해요. RN 컴포넌트 · 앱 적용은 범위 밖(D-15)이에요 | D-31, D-32 |

## 구현 설계

![Poppang Design 로드맵과 1차 아키텍처 (안)](images/design-system-tokens-arch-plan.svg)

```text
범례 (안): + 추가   ~ 변경   - 삭제   (그대로) 바꾸지 않고 씀   지운 멤버는 [-…-]

소비자 앱 · 웹 · 에이전트           (그대로) PopPang-iOS  앱 내부는 다루지 않음(D-15)
                                    (그대로) PopPang-AOS  iOS 값을 따름(D-14)
                                    (그대로) PopPang-RN  앱 세트를 따름(D-32)
                                    (그대로) PopPang-FE  웹 세트를 씀(D-29)
                                    (그대로) AI 에이전트  4차부터 MCP · Skill
AI 연동 4차                         + 문서 MCP  (4차) tool 5개 · stdio · 데이터는 패키지에 넣음(D-27)
                                    + poppang-design Skill  (4차) 탐색 · 판정 절차
문서 사이트 2차 · Astro + Fumadocs  + Foundations 쪽  (2차) 스와치 · 토큰 표 · 타이포 견본 · 통일 규칙 · 지원 표
                                    + llms.txt 라우트  (4차) 인덱스 · 쪽별 · full
플랫폼 패키지 3차 · 조직 안 배포    + Package.swift  (3차) SPM · git 태그
                                    + Android 라이브러리  (3차) GitHub Packages Maven
                                    + npm 토큰 패키지  (3차) CSS · Tailwind v4 · JSON
                                    + RN 토큰 패키지  (3차) GitHub Packages npm
dist · 문서 1차                     + dist/ios/PPTokens.swift  앱 세트 · DSKit 의존 없음
                                    + dist/android/PPTokens.kt  앱 세트 · com.poppang.design.tokens
                                    + dist/react-native/tokens.ts  (8단계) 앱 세트 · as const
                                    + dist/web/poppang-tokens.css  웹 세트 · --pp-* · rem
                                    + dist/json/tokens.json  두 세트 · alias · 지원 플랫폼 · 세 이름
                                    + README.md  통일 표
                                    + STATUS.md  iOS · AOS · 웹 지원 상태 표
생성기 1차 · Node 24                + scripts/generate  검사 실패 시 dist 안 씀
                                    + scripts/check  다시 만든 결과와 dist 4개 비교
                                    + src/generators/swift  앱 세트만
                                    + src/generators/kotlin  앱 세트만 · 통일 검사(R15)
                                    + src/generators/react-native  (8단계) 앱 세트만
                                    + src/generators/css  웹 세트 · px → rem
                                    + src/generators/json  두 세트 · $generated
                                    + src/model/load · validate  alias · 모드 · 이름 · 지원 플랫폼 검사
토큰 원천 1차 · Rootage 형식 YAML   + tokens/app/  iOS · AOS 공통 · iOS 코드 기준으로 고른 값 · 출발 후보: 팔레트 13 · 역할 14 · 간격 9 · 반경 3 · 글자 11
                                    + tokens/web/  웹 코드 기준으로 고른 값 · 출발 후보: 색 12 · 반경 1 · Pretendard
                                    + analysis/candidates.md  AI 코드 분석 후보 · 사람 판정 · 채택 · 수정 행만 원천으로(D-30)

흐름: PopPang-iOS → Package.swift(설치(3차)), PopPang-AOS → Android 라이브러리(설치(3차)), PopPang-FE → npm 토큰 패키지(설치(3차)), AI 에이전트 → 문서 MCP(tool 호출), AI 에이전트 → poppang-design Skill(읽음), poppang-design Skill → llms.txt 라우트(문서 탐색), 문서 MCP → dist/json/tokens.json(번들), Foundations 쪽 → dist/json/tokens.json(읽음), llms.txt 라우트 → Foundations 쪽(쪽에서 생성), Package.swift → dist/ios/PPTokens.swift(포함), Android 라이브러리 → dist/android/PPTokens.kt(포함), npm 토큰 패키지 → dist/web/poppang-tokens.css(포함 · tokens.json), scripts/check → scripts/generate(다시 만듦), scripts/generate → src/generators/swift(호출), scripts/generate → src/generators/kotlin(호출), scripts/generate → src/generators/css(호출), scripts/generate → src/generators/json(호출), scripts/generate → src/model/load · validate(읽고 검사), src/generators/swift → dist/ios/PPTokens.swift(씀), src/generators/kotlin → dist/android/PPTokens.kt(씀), src/generators/css → dist/web/poppang-tokens.css(씀), src/generators/json → dist/json/tokens.json(씀), src/model/load · validate → tokens/app/(읽음), src/model/load · validate → tokens/web/(읽음), tokens/app/ → analysis/candidates.md(채택 · 수정 행), tokens/web/ → analysis/candidates.md(채택 · 수정 행), PopPang-RN → RN 토큰 패키지(설치(3차)), RN 토큰 패키지 → dist/react-native/tokens.ts(포함), src/generators/react-native → dist/react-native/tokens.ts(씀), scripts/generate → src/generators/react-native(호출)
```

- (n차)가 붙은 상자는 다음 테크 스펙에서 만들어요. 1차에서 만드는 것은 표시가 없는 상자예요.
- "씀" · "포함" · "번들" 화살표는 호출이 아니라 코드 생성 · 배포의 파일 흐름이에요.

| 레이어 | 추가 | 변경 | 그대로 씀 |
| --- | --- | --- | --- |
| 소비자(iOS `36c5d09` · AOS `26831e2` · 웹 `d5d746d` · AI 에이전트) | 없음 | 없음 | 전부(D-15, D-20). 설치는 3차 이후 |
| AI 연동(4차) | 다음 스펙: 문서 MCP, `poppang-design` Skill | 없음 | 없음 |
| 문서 사이트(2차) | 다음 스펙: Foundations 쪽, `/tokens/*.json`, llms 라우트(4차) | 없음 | 없음 |
| 플랫폼 패키지(3차) | 다음 스펙: 루트 `Package.swift`, Android 라이브러리 모듈, npm 토큰 패키지 | 없음 | 없음 |
| 새 저장소 · dist · 문서(1차) | `dist/ios/PPTokens.swift`, `dist/android/PPTokens.kt`, `dist/web/poppang-tokens.css`, `dist/json/tokens.json`, `README.md`, `STATUS.md` | 없음 | 없음 |
| 새 저장소 · 생성기(1차) | `src/model/load`, `src/model/validate`, `src/generators/swift`, `src/generators/kotlin`, `src/generators/css`, `src/generators/json`, `scripts/generate`, `scripts/check`, `package.json`(version `0.1.0`, 만들 명령 `test` · `generate` · `check`), 테스트, fixture(iOS `36c5d09` · 웹 `d5d746d` 값) | 없음 | 없음 |
| 새 저장소 · 토큰 원천(1차) | `tokens/app/` 7개(`collections` · `color` · `dimension` · `radius` · `font-size` · `font-weight` · `font-family`), `tokens/web/` 4개(`collections` · `color` · `radius` · `font-family`) | 없음 | 없음 |

원천 형식(안)이에요. 앱 세트와 웹 세트는 같은 형식이고, 파일마다 `platforms`로 지원 플랫폼을 적어요(`platforms`는 seed에 없는 팝팡 확장이에요). 이름은 iOS 이름을 kebab-case로 바꾼 것(`mainOrange` → `main-orange`)이에요(D-7).

```yaml
# tokens/app/color.yaml
kind: Tokens
metadata:
  id: color
  set: app
  platforms: [ios, android]
data:
  collection: color
  tokens:
    $color.palette.main-orange:
      values:
        theme-light: "#FF7A00"
    $color.role.brand:
      values:
        theme-light: $color.palette.main-orange
    $color.role.tab-selected:
      values:
        theme-light: "#A3172B"
```

```yaml
# tokens/web/color.yaml
kind: Tokens
metadata:
  id: color
  set: web
  platforms: [web]
data:
  collection: color
  tokens:
    $color.role.brand:
      values:
        theme-light: "#e8503c"
    $color.role.page-background:
      values:
        theme-light: "#fbf7f2"
```

## 결정과 질문

### 결정

| 번호 | 결정 | 이유 | 정한 사람 · 날짜 | 반영한 곳 |
| --- | --- | --- | --- | --- |
| D-1 | 디자인 시스템은 PopPang-SDUI-Spec(및 SDUI-iOS · Android SDK)과 별개로 판단해요. 조사 · 통합 · 연동하지 않아요 | 사용자 지시 | 사용자 · 2026-11-28 | 범위, 카드 ④ |
| D-2 | team-PopPang에 새 저장소 PopPang-DesignSystem을 둬요 | A 새 저장소: 세 앱 어디에도 속하지 않는 주인이 생기고 PopPangListKit처럼 별도 저장소 관례가 있어요 / B iOS 저장소 안: AOS · 웹이 iOS 저장소에 기대요 / C 각 앱 따로: 값이 갈려요 | 사용자 · 2026-11-28 (Q1) | R1, 1단계 |
| D-3 | 토큰 원천은 seed Rootage 형식 YAML이에요 | A Rootage YAML: `$` alias · 모드를 그대로 쓰고 읽기 쉬워요 / B 같은 구조의 JSON: 주석과 가독성이 떨어져요 / C 플랫폼 코드 그대로: 원천이 셋이 돼요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q2) | R1, R3 |
| D-4 | 생성기는 팝팡이 직접 써요 | A 직접 작성: 토큰 수가 적고 Swift · Kotlin 출력이 필요해요 / B seed `ecosystem/rootage` 포크: bun 모노레포 유지비가 들고 Swift · Kotlin 언어가 없어요 / C npm 패키지: `private` `0.0.0`이라 불가예요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q2) | R4~R6 |
| D-5 | 생성기 도구는 Node 24 · npm · vitest예요 | A Node: 웹 저장소와 같은 도구예요(`.nvmrc` 24, vitest) / B bun: seed와 같지만 팀에서 쓰는 곳이 없어요 / C Swift 스크립트: AOS · 웹 담당자가 다루기 어려워요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q2) | R1, 1단계 |
| D-6 | 대체됨: D-16 · D-26. (1판: 생성 파일을 앱 PR로 복사하고 패키지 배포는 하지 않음) | 라이브러리화가 기획의 중심이 됐어요 | 사용자 · 2026-11-28 | 로드맵 3차 |
| D-7 | 이름은 `$color.palette.<iOS 팔레트 이름 kebab>` · `$color.role.<iOS PPColor 이름 kebab>`, `$dimension.s4`, `$radius.small`, 접두사 `pp`예요 | A iOS 이름: `PPColor.` 21곳을 그대로 쓰고 문서도 있어요 / B seed 이름(`bg.brand-solid`): 세 플랫폼 모두 이름을 바꿔야 해요 / C Material3 이름(primary · surface): iOS 21곳과 웹 12색 이름을 바꿔야 해요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q4) | R2, R5, R6 |
| D-8 | 원천에 모드 축을 두되 `color` 컬렉션은 `theme-light` 하나만 둬요 | A 구조만: 나중에 모드와 값만 더하면 돼요 / B 지금 다크 값까지: 세 플랫폼 모두 라이트 고정이라 쓸 곳이 없어요 / C 모드 축 없이: 나중에 원천 형식부터 바꿔야 해요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q5) | R2, R3 |
| D-9 | 대체됨: D-15. (1판: iOS DSKit 확장) | 앱 내부 아키텍처는 다루지 않아요 | 사용자 · 2026-11-28 | R8 |
| D-10 | 대체됨: D-14 · D-19. (1판: 글꼴은 플랫폼별 유지, 원천에 패밀리 없음) | AOS는 iOS 글꼴을 따르고 웹만 다를 수 있어요 | 사용자 · 2026-11-28 | R2, R13 |
| D-11 | 대체됨: D-14 · D-29. (1판: 원천은 앱 값, 차이는 표로만) | 목적이 통일이 됐어요 | 사용자 · 2026-11-28 | R11 |
| D-12 | 대체됨: D-21. (1판: 1차 토큰 / 2차 컴포넌트) | 2~4차가 문서 · 라이브러리 · AI가 됐어요 | 사용자 · 2026-11-28 (Q18) | 로드맵 |
| D-13 | 생성 파일 머리 주석에는 원천 버전(`package.json` version)을 적어요. JSON은 `$generated` 필드예요 | A 원천 버전: 커밋해도 값이 그대로라 `check`가 결정적이에요 / B git 커밋: dist를 커밋하면 HEAD가 바뀌어 `check`가 계속 어긋나요 / C 머리 주석을 비교에서 빼기: 버전이 어긋나도 못 잡아요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q13) | R7, R12 |
| D-14 | 통일: iOS 기준으로 색 · 크기 · 글꼴을 맞추고 AOS가 따라요. 웹은 다를 수 있어요 | 사용자 지시 | 사용자 · 2026-11-28 | R2, R11, R15 |
| D-15 | iOS · Android 앱 내부 아키텍처는 다루지 않아요 | 사용자 지시 | 사용자 · 2026-11-28 | R8, R9, 범위 |
| D-16 | 중심은 seed처럼 문서 사이트 · 라이브러리화 · MCP화예요 | 사용자 지시 | 사용자 · 2026-11-28 | 로드맵 |
| D-17 | 대체됨: D-29. (계획 2판 안: 웹 값은 앱 원천 위의 오버라이드 파일) | 사용자가 플랫폼별로 따로 정의하는 방식을 골랐어요 | 사용자 · 2026-11-28 (Q14) | R13 |
| D-18 | AOS가 따를 iOS 값은 앱 세트에 든 범위예요. 색: 역할 14 + 그 팔레트 13 / 크기: 간격 9 · 반경 3 · 글자 스타일 11 / 글꼴: S-CoreDream과 굵기 대응 light 3 ~ extra-bold 7 | 색 A 앱 세트 범위 / B iOS 팔레트 약 40개 전체: onboarding* · register* 같은 기능 전용 색까지 시스템이 돼요 / C A + AOS와 짝이 있는 색(kakao 등): 이름과 값이 엇갈려(AOS mainGray9 #999999 · iOS mainGray9 #666666) 디자이너 판단이 필요해요. 크기 A iOS 11 스타일 / B AOS에만 있는 크기 추가: 통일 목적과 어긋나요. 글꼴 A S-CoreDream / B 리뉴얼 Inter · Noto 유지: 통일 목적과 어긋나요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q15) | R2, R11 |
| D-19 | 두 세트에 각각 `$font-family.base`를 둬요. 앱 세트는 S-CoreDream, 웹 세트는 Pretendard예요 | A 원천 토큰: 문서 · MCP가 글꼴도 원천에서 답해요 / B 원천 밖: "글꼴 통일"을 원천이 표현하지 못해요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q16) | R2, R6, R13 |
| D-20 | 웹 앱에 생성 CSS를 넣는 일도 범위 밖이에요. 웹 소비는 3차 npm과 설치 안내로 다뤄요 | A 범위 밖: D-15와 같은 기준이고 웹 `AGENTS.md`의 승인 조건을 3차 dependency 추가 때 한 번에 다뤄요 / B 1차에 적용: 웹만 앱 적용이 남아 기준이 갈려요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q17) | R10 |
| D-21 | 이 스펙은 Poppang Design 로드맵 + 1차(7단계)예요. 2 · 3 · 4 · 5차는 각각 다음 테크 스펙이에요 | A 나눔: 서로 기대지 않는 기능(문서 · 배포 · AI)이 섞이고 한 스펙이면 8단계를 넘어요 / B 1차에 문서 사이트까지: 9단계 이상 / C 로드맵 스펙을 따로 두기: 이미 만든 폴더를 옮기지 않는 규칙과 번호 유지에 비해 이득이 없어요 | 사용자 · 2026-11-28 (Q18) | 로드맵, 체크리스트 |
| D-22 | Swift · Kotlin 생성물은 앱 코드에 기대지 않는 독립 코드예요. Kotlin 패키지는 `com.poppang.design.tokens`예요 | A 독립: 3차 패키지에 그대로 들어가요 / B 1판처럼 DSKit · 앱 `R`에 기댐: 패키지로 옮길 때 생성기를 다시 써야 해요. Maven group은 3차에 정해요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q19) | R4, R5 |
| D-23 | 생성기가 `dist/json/tokens.json`을 내고 문서 사이트와 MCP가 이것을 공통 데이터로 써요 | A JSON 산출물(seed rootage JSON과 같은 역할) / B 문서 · MCP가 YAML을 직접 파싱: alias · 세트 해석이 세 곳에 중복돼요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q20) | R1, R14 |
| D-24 | 한 저장소에 원천 · 생성기 · 플랫폼 패키지 · 문서 사이트 · MCP를 함께 두고 SPM `Package.swift`는 저장소 루트에 둬요 | A 모노레포(seed 방식): 원천 version 하나로 모두 맞춰요 / B 플랫폼별 저장소: CI가 생성물을 여러 저장소에 밀어 넣어야 해요 / C 문서 사이트만 분리: 문서가 원천 버전과 어긋날 수 있어요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q21) | 로드맵 |
| D-25 | (2차) 문서 사이트는 Astro + Fumadocs로 seed 구조를 줄여 따라요 | A Astro + Fumadocs: seed `TokenReference` · `ColorGrid`와 llms · `/rootage` 라우트를 옮기기 쉽고 정적 빌드예요 / B Next.js(웹 저장소와 같음): 익숙하지만 seed는 Next에서 Astro로 옮겼고(이유 미확인) 웹 `AGENTS.md`가 Next 16이 예전과 다르다고 경고해요 / C Storybook만: 네이티브 토큰 문서 · llms 라우트가 없어요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q22) | 로드맵 2차 |
| D-26 | (3차) iOS는 SPM(이 저장소 git 태그), Android는 GitHub Packages Maven, 웹 · MCP는 GitHub Packages npm으로 조직 안에서만 배포하고, 세 패키지가 원천 version 하나를 같이 써요 | A 조직 안 배포: AOS가 GitHub Packages를 이미 인증해 쓰고 iOS가 team-PopPang git SPM을 쓰는 선례가 있고, 글꼴 라이선스를 확인하기 전이에요 / B 공개(npmjs · Maven Central): 인증 없이 설치되지만 서명 · 네임스페이스 준비가 들고 글꼴 · 브랜드가 공개돼요 / C JitPack · git URL: 버전 관리가 약해요 | 사용자 · 2026-11-28 | 로드맵 3차 |
| D-27 | (4차) MCP는 같은 버전의 `tokens.json`과 문서 텍스트를 패키지에 넣어 답해요 | A 번들: 설치한 버전과 답이 맞고 문서 사이트 공개 여부에 기대지 않아요 / B seed처럼 런타임 fetch(LRU 5분): 늘 최신이지만 사이트가 비공개면 실패해요 / C 번들 + fetch 전환: 시험이 늘어요 | 사용자 · 2026-11-28 | 로드맵 4차 |
| D-28 | (4차) MCP는 npm 패키지 + stdio(`npx`)로 배포해요 | A npm + stdio(seed 두 MCP와 같음) / B 원격 HTTP MCP: 정적 사이트 밖 서버가 필요해요 / C 저장소 clone 후 `node` 실행: 버전 고정과 배포가 없어요. D-26과 겹쳐 에이전트 설정에 GitHub 토큰이 필요해요 | 사용자 · 2026-11-28 (승인 때 추천 채택, Q25) | 로드맵 4차 |
| D-29 | iOS · AOS 코드와 웹 코드는 따로예요. 토큰은 앱 세트(iOS · AOS 공통)와 웹 세트를 각각 정의하고 같은 이름이어도 값은 독립이에요. 항목마다 지원 플랫폼(iOS · AOS · 웹)을 따로 가져서, 한 플랫폼에만 있는 항목(예: 앱에만 있는 버튼, 웹에만 있는 색)도 표현해요 | 사용자 답: "ios코드랑 aos코드랑 웹코드 각각 별개로 아닐까 예를들어 특정 버튼이있으면 ios, aos만 코드가 있을수도있고 어떤건 웹만 있을수도 있고" | 사용자 · 2026-11-28 (Q14) | R3, R6, R13, R14, R16 |
| D-30 | 토큰 값은 지금 앱 코드에서 스크립트로 가져오지 않아요. AI가 iOS · AOS · 웹 코드를 분석해 후보 표를 만들고, 사람이 고른 것만 원천과 문서 사이트에 선택적으로 더해요. 원천 값은 지금 코드와 조금 다를 수 있고, 앱 UI는 사람이 이 저장소와 앱 코드를 참고해 구현해요 | 사용자 지시: "지금 코드에서 스크립트같은걸로 가져오는 그런건 하는게아니야 AI로 코드분석하고 문서사이트에 선택적으로추가하는느낌" | 사용자 · 2026-11-28 | R2, R11, R13, R17, 1 · 2단계 |
| D-31 | React Native(PopPang-RN)를 iOS · AOS 다음 플랫폼으로 더해요 | 사용자 지시: "react native용도 추가하자 ios, aos 다음", "기획에넣어 react native" | 사용자 · 2026-11-29 | 범위, R18, 로드맵 3 · 5차, 8단계 |
| D-32 | React Native는 앱 세트(iOS 기준)를 쓰고, 출력은 `dist/react-native/tokens.ts`(TypeScript 상수 객체)예요 | A 앱 세트 + TS 상수: RN 화면은 Nativepiece로 iOS · AOS 앱 안에 들어가고, PopPang-RN `colors.ts`가 이미 iOS 값(red #DD0000 등)을 써요 / B RN 전용 세트: 같은 앱 안에서 값이 갈려요 / C 웹 세트 CSS 사용: RN은 CSS 변수를 못 써요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q26) | R18, 8단계 |

### 질문

| 번호 | 질문 | 추천 | 이유 | 답 |
| --- | --- | --- | --- | --- |
| Q1 | team-PopPang에 새 저장소 PopPang-DesignSystem을 만들까요? | 네 | D-2 | 새 저장소 (사용자, 2026-11-28) |
| Q2 | 원천은 Rootage 형식 YAML로 쓰고, 생성기는 Node 24 · npm · vitest로 직접 만들까요? | 네 | D-3~D-5. seed 엔진은 비공개이고 Swift · Kotlin 출력이 없어요 | |
| Q3 | 1차는 생성 파일을 각 앱 PR로 복사할까요? | 네 | 1판 D-6 | 대체됨(D-16 · D-26). 3차 패키지로 가요 |
| Q4 | 토큰 이름은 iOS 이름의 kebab-case로 쓰고 접두사는 `pp`로 할까요? | 네 | D-7. iOS 21곳을 바꾸지 않아요 | |
| Q5 | 다크 모드는 모드 자리만 두고(`theme-light` 하나) 다크 값과 출력은 넣지 않을까요? | 네 | D-8. 세 플랫폼 모두 라이트만 써요 | |
| Q6 | (1판) iOS 앱의 기존 디자인 모듈 DSKit이 생성 파일을 읽게 할까요? | 네 | 1판 D-9 | 대체됨(D-15 · D-30). 앱 코드에 생성 파일을 연결하지 않아요. 더 답하지 않아도 돼요 |
| Q7 | 글꼴은 플랫폼별로 유지할까요? | 네 | 1판 D-10 | 플랫폼별 유지 (사용자, 2026-11-28). AOS 부분은 대체됨(D-14) |
| Q8 | 값이 다른 색은 앱 값 + 차이 표로 남길까요? | 네 | 1판 D-11 | 앱 값 + 차이 표 (사용자, 2026-11-28). 대체됨(D-14 · D-29) |
| Q9 | 테크 스펙을 1차(토큰)와 2차(컴포넌트)로 나눌까요? | 네 | 1판 D-12 | 대체됨(D-21, 사용자 Q18 답) |
| Q10 | 웹 1차 적용(CSS 한 파일 + vitest 하나)을 승인할까요? | 네 | 웹 `AGENTS.md:14,16` | 대체됨(D-20, Q17 승인 때 추천 채택) |
| Q11 | AOS `PopPangAOSTheme` colorScheme 연결을 미룰까요? | 네 | 1판 | 대체됨(D-15). 범위 밖 |
| Q12 | 1차 토큰 값은 지금 코드 값으로 두고 Figma 대조 · 동기화는 나중에 할까요? | 네 | Figma 변수가 있는지 확인 못 했고 iOS 문서 안에서도 서술이 어긋나요 | |
| Q13 | 생성 파일 머리 주석에 git 커밋 대신 원천 버전을 적을까요? | 네 | D-13. `check`가 커밋마다 어긋나지 않아요 | |
| Q14 | 웹이 iOS와 다른 값을 원천에 어떻게 담을까요? | 웹 오버라이드 파일 | 계획 2판 안 D-17 | iOS · AOS 코드와 웹 코드는 따로, 플랫폼별 정의 (사용자, 2026-11-28) → D-29 |
| Q15 | AOS가 따를 iOS 값은 앱 세트에 든 범위(색 역할 14 + 팔레트 13, 간격 9 · 반경 3 · 글자 스타일 11, S-CoreDream과 굵기 대응)로 할까요? | 네 | D-18. 기능 전용 색과 이름 · 값이 엇갈리는 AOS 색은 디자이너 판단이 필요해요 | |
| Q16 | 두 세트에 각각 글꼴 패밀리 토큰 `$font-family.base`를 두고 앱은 S-CoreDream, 웹은 Pretendard로 둘까요? | 네 | D-19. 문서 · MCP가 글꼴도 원천에서 답해요 | |
| Q17 | 웹 앱(PopPang-FE)에 생성 CSS를 넣는 일도 이 스펙에서 빼고, 웹 소비는 3차 npm과 문서 설치 안내로 다룰까요? | 네 | D-20. iOS · AOS와 같은 기준이에요 | |
| Q18 | 이 테크 스펙을 로드맵 + 1차(7단계)로 두고 2~5차를 각각 다음 테크 스펙으로 둘까요? | 네 | D-21 | 로드맵 + 1차 (사용자, 2026-11-28) |
| Q19 | Swift · Kotlin 생성물은 앱 코드에 기대지 않는 독립 코드로 내고, Kotlin 패키지 이름은 `com.poppang.design.tokens`로 할까요? | 네 | D-22. 3차 패키지에 그대로 들어가요 | |
| Q20 | 생성기가 `dist/json/tokens.json`도 내서 문서 사이트와 MCP의 공통 데이터로 쓸까요? | 네 | D-23. seed rootage JSON과 같은 역할이에요 | |
| Q21 | PopPang-DesignSystem 한 저장소에 원천 · 생성기 · 플랫폼 패키지 · 문서 사이트 · MCP를 함께 두고 SPM `Package.swift`는 저장소 루트에 둘까요? | 네 | D-24. 버전 하나로 모두 맞춰요 | |
| Q22 | 문서 사이트(2차)는 seed처럼 Astro + Fumadocs로 만들고 토큰 표 · 색 스와치 · llms 라우트 구조를 줄여 가져올까요? | 네 | D-25. 2차 테크 스펙에서 다시 확인해요 | |
| Q23 | 라이브러리(3차)는 조직 안에서만 배포하고 세 패키지가 원천 version 하나를 같이 쓸까요? | 네 | D-26 | 조직 안 배포 (사용자, 2026-11-28) |
| Q24 | MCP(4차)는 문서 사이트를 런타임에 받지 않고 같은 버전의 데이터를 패키지에 넣어 답할까요? | 네 | D-27 | 패키지에 넣기 (사용자, 2026-11-28) |
| Q25 | MCP(4차)는 npm 패키지 + stdio(`npx`)로 배포할까요? | 네 | D-28. seed 두 MCP와 같은 방식이에요 | |
| Q26 | React Native는 앱 세트(iOS 기준)를 쓰고 `dist/react-native/tokens.ts`(TypeScript 상수 객체)로 낼까요? | 네 | D-32. RN 화면은 iOS · AOS 앱 안에 들어가고 PopPang-RN `colors.ts`가 이미 iOS 값을 써요 | 승인 때 추천 채택 (사용자, 2026-11-29) |

## 개발 체크리스트

검증 명령: 새 저장소(만들 명령, 1단계에서 `package.json`에 만들어요) `npm test`(vitest), `npm run generate`, `npm run check`. 도구 근거는 웹 `.nvmrc:1`, `package.json:11`이에요. 앱 저장소 명령은 쓰지 않아요(D-15, D-20).

범위 밖 요구사항: R8 · R9(D-15), R10(D-20)은 단계가 없어요.

### 1. 저장소 골격 · 코드 분석 후보 표 · 앱 세트 원천 검사 (R2, R3, R17)

대상: `package.json`(version `0.1.0`, 스크립트 `test` · `generate` · `check`), `analysis/candidates.md`(앱 세트 행), `tokens/app/` YAML 7개, `src/model/load`, `src/model/validate`, 테스트 `validate` · `candidates-sync`

건드리지 않을 것: `tokens/web/`, `src/generators/`, `scripts/`, `dist/`

완료 조건: `npm test -- validate` 종료 코드 0, `npm test -- candidates-sync` 종료 코드 0

- [x] 검사 먼저: 깨진 alias · 빠진 모드 · 잘못된 이름 · 잘못된 지원 플랫폼 · alias 순환 fixture에서 `validate`가 실패해야 하는 테스트와, 원천 토큰 · 값이 후보 표의 채택 · 수정 행과 같고 제외 행은 없어야 하는 `candidates-sync` 테스트를 써요. 지금은 둘 다 실패해야 해요 — 확인: 실패 `npx vitest run validate` 종료 코드 1 · `npx vitest run candidates-sync` 종료 코드 1 → 통과 `npm test -- validate` 종료 코드 0 · `npm test -- candidates-sync` 종료 코드 0 (PopPang-DesignSystem `ac1bab6`)
- [x] AI가 iOS `36c5d09` · AOS `26831e2` 코드를 분석해 앱 세트 후보 행을 써요 — 확인: 눈 확인 `analysis/candidates.md` 93행(채택 69 · 제외 24, 판정은 AI 제안) (PopPang-DesignSystem `ac1bab6`)
- [x] 사용자가 후보 표의 판정(채택 · 수정 · 제외)을 확인해요 — 확인: 사용자 승인(2026-11-28, AI 제안 그대로), `npm test` 종료 코드 0 (PopPang-DesignSystem `69df272`)
- [x] `collections.yaml`: `global(default)`, `color(theme-light)` — 확인: `npm test -- validate` 종료 코드 0 (PopPang-DesignSystem `ac1bab6`)
- [x] `color.yaml`: 후보 표에서 고른 팔레트 · 역할(출발 후보 팔레트 13 · 역할 14), `platforms: [ios, android]` — 확인: `npm test -- candidates-sync` 종료 코드 0 (PopPang-DesignSystem `ac1bab6`)
- [x] `dimension` · `radius` · `font-size`(11 · 행간 1.4 · 자간 0.02) · `font-weight`(이름 5 · 스타일별 기본 굵기 11) · `font-family`(S-CoreDream) — 확인: `npm test -- candidates-sync` 종료 코드 0 (PopPang-DesignSystem `ac1bab6`)
- [x] `validate`: 같은 세트 안 alias 해석, 모드 값 빠짐, 이름 규칙, 지원 플랫폼 값 — 확인: `npm test -- validate` 종료 코드 0(6개 통과) (PopPang-DesignSystem `ac1bab6`)

### 2. 웹 세트 후보와 원천 (R3, R13, R17)

대상: `analysis/candidates.md`(웹 세트 행), `tokens/web/` YAML 4개(`collections` · `color` · `radius` · `font-family`), 테스트 `candidates-sync`의 웹 세트 경우

건드리지 않을 것: `tokens/app/`, `src/model/`, `src/generators/`, `package.json`

완료 조건: `npm test -- candidates-sync` 종료 코드 0, `npm test -- validate` 종료 코드 0

- [x] 검사 먼저: `candidates-sync`에 웹 세트 행을 넣고, 웹 세트 alias가 앱 세트 이름을 가리키면 실패해야 하는 테스트를 써요. 지금은 실패해야 해요 — 확인: 실패 `npx vitest run validate` 종료 코드 1 · `npx vitest run candidates-sync` 종료 코드 1 → 통과 `npm test -- validate` 종료 코드 0 · `npm test -- candidates-sync` 종료 코드 0 (PopPang-DesignSystem `03df3a8`)
- [x] AI가 웹 `d5d746d` 코드를 분석해 웹 세트 후보 행을 써요 — 확인: 눈 확인 `analysis/candidates.md` 웹 세트 16행(채택 14 · 제외 2: `--container-content` 레이아웃 폭, `--shadow-card` 그림자) (PopPang-DesignSystem `03df3a8`)
- [x] 사용자가 웹 세트 후보 행의 판정을 확인해요 — 확인: 사용자 승인(2026-11-29, AI 제안 그대로), `npm test` 종료 코드 0 (PopPang-DesignSystem `164bcdc`)
- [x] `color.yaml`: 후보 표에서 고른 웹 색(출발 후보 12개), `platforms: [web]` — 확인: `npm test -- candidates-sync` 종료 코드 0 (PopPang-DesignSystem `03df3a8`)
- [x] `radius.yaml`: `card` 1rem(원천 `16px`), `font-family.yaml`: Pretendard — 확인: `npm test -- candidates-sync` 종료 코드 0, `npm test` 종료 코드 0(10개) (PopPang-DesignSystem `03df3a8`)

### 3. Swift · Kotlin 생성기와 통일 검사 (R4, R5, R12, R15)

대상: `src/generators/swift`, `src/generators/kotlin`, 테스트 `generator-swift` · `generator-kotlin` · `unify`

건드리지 않을 것: `tokens/`, `src/model/`, `src/generators/css`, `src/generators/json`, `dist/`

완료 조건: `npm test -- generator-swift`, `npm test -- generator-kotlin`, `npm test -- unify` 각각 종료 코드 0

- [x] 검사 먼저: 기대 출력 전체 일치 테스트 두 개와 `unify` 테스트를 써요. `unify`는 두 출력의 이름 · 값이 앱 세트와 같고 웹 세트 값(#e8503c 등)이 없어야 해요. 지금은 실패해야 해요 — 확인: 실패 `npx vitest run generator-swift` · `generator-kotlin` · `unify` 각각 종료 코드 1(생성기 없음) → 통과 `npm test -- generator-swift` · `npm test -- generator-kotlin` · `npm test -- unify` 각각 종료 코드 0. 기대 출력(`test/expected/PPTokens.swift` · `.kt`)은 생성기 결과를 사람이 읽어 확정했어요 (PopPang-DesignSystem `0b77e8a`)
- [x] Swift: `import SwiftUI`만, `Color(red:green:blue:)`, `CGFloat`, 굵기 → `S-CoreDream-NName` · `SCDreamN`, 머리 주석에 원천 버전 — 확인: `npm test -- generator-swift` 종료 코드 0, `xcrun swiftc -typecheck … test/expected/PPTokens.swift` 종료 코드 0 (PopPang-DesignSystem `0b77e8a`)
- [x] Kotlin: `package com.poppang.design.tokens`, `Color(0xFF…)`, `.dp`, `.sp`, 굵기 → `"scdreamN"`, 머리 주석에 원천 버전 — 확인: `npm test -- generator-kotlin` 종료 코드 0 (Kotlin 컴파일은 하지 않음, 3차에서 확인) (PopPang-DesignSystem `0b77e8a`)

### 4. CSS 생성기 (R6, R12)

대상: `src/generators/css`, 테스트 `generator-css`

건드리지 않을 것: `tokens/`, `src/model/`, `src/generators/swift` · `kotlin` · `json`, `dist/`

완료 조건: `npm test -- generator-css` 종료 코드 0

- [x] 검사 먼저: 기대 출력 전체 일치 테스트를 써요(`--pp-color-role-brand: #e8503c`, 웹 색 12개, `--pp-radius-card`, `--pp-font-family-base`, rem, 머리 주석). 지금은 실패해야 해요 — 확인: 실패 `npx vitest run generator-css` 종료 코드 1(생성기 없음) → 통과 `npm test -- generator-css` 종료 코드 0. 기대 출력 `test/expected/poppang-tokens.css`는 생성기 결과를 사람이 읽어 확정했어요 (PopPang-DesignSystem `1d055d4`)
- [x] 웹 세트에서 `:root`의 `--pp-*`를 내요. 굵기 숫자는 내지 않아요 — 확인: `npm test -- generator-css` 종료 코드 0(5개), `npm test` 종료 코드 0(24개) (PopPang-DesignSystem `1d055d4`)

### 5. JSON 생성기 (R12, R14)

대상: `src/generators/json`, 테스트 `generator-json`

건드리지 않을 것: `tokens/`, `src/model/`, 다른 생성기, `dist/`

완료 조건: `npm test -- generator-json` 종료 코드 0

- [x] 검사 먼저: 기대 출력 전체 일치 테스트를 써요. 토큰마다 id · 세트 · 종류 · 컬렉션 · 값 · alias 체인 · 지원 플랫폼 · Swift · Kotlin · CSS 이름과 `$generated.sourceVersion` `0.1.0`을 봐요. 지금은 실패해야 해요 — 확인: 실패 `npx vitest run generator-json` 종료 코드 1(생성기 없음) → 통과 `npm test -- generator-json` 종료 코드 0. 기대 출력 `test/expected/tokens.json`은 생성기 결과를 사람이 읽어 확정했고, 적힌 이름이 실제 Swift · Kotlin · CSS 출력에 있는지도 대조해요 (PopPang-DesignSystem `e982c3d`)
- [x] 앱 세트와 웹 세트를 JSON 하나로 내요 — 확인: 토큰 83개(앱 69 · 웹 14), `npm test` 종료 코드 0(29개) (PopPang-DesignSystem `e982c3d`)

### 6. generate 진입 · check · 첫 태그 (R1, R3, R7)

대상: `scripts/generate`, `scripts/check`, 테스트 `generate` · `check`, `dist/` 4개 커밋, git 태그 `v0.1.0`

건드리지 않을 것: `package.json`, `tokens/`, `src/`, README · STATUS

완료 조건: `npm run generate` 종료 코드 0이고 `dist/` 파일 4개가 생김, 깨끗한 상태에서 `npm run check` 종료 코드 0, `npm test -- generate` · `npm test -- check` 종료 코드 0

- [x] 검사 먼저: 깨진 원천 fixture로 `generate`를 돌리면 종료 코드가 0이 아니고 `dist/`가 그대로여야 하는 테스트와, 임시 폴더에서 `dist/` 파일 하나를 손으로 고치면 `check`가 종료 코드 1이어야 하는 테스트를 써요. 지금은 실패해야 해요 — 확인: 실패 `npx vitest run generate` · `npx vitest run check` 종료 코드 1(스크립트 없음) → 통과 `npm test -- generate` 종료 코드 0(2개) · `npm test -- check` 종료 코드 0(4개: 고친 파일 · 원천 버전 바뀜 · 파일 없음 포함) (PopPang-DesignSystem `5e36352`)
- [x] `generate`: 검사가 실패하면 파일을 쓰지 않아요 — 확인: `npm run generate` 종료 코드 0, dist 4개가 `test/expected/` 기대 출력과 같음(`cmp`) (PopPang-DesignSystem `5e36352`)
- [x] `check`: 다시 만든 결과와 `dist/`를 머리 주석 · `$generated`까지 비교 — 확인: 깨끗한 상태에서 `npm run check` 종료 코드 0 (PopPang-DesignSystem `5e36352`)
- [x] 태그 `v0.1.0` — 확인: `git ls-remote --tags origin v0.1.0` 종료 코드 0, `refs/tags/v0.1.0` → `5e36352` (PopPang-DesignSystem `5e36352`)

### 7. README 통일 표 · STATUS.md · 통합 확인 (R11, R16, R1~R15)

대상: `README.md`(통일 표 세 부분, 로드맵 요약, 생성 파일 규칙), `STATUS.md`(R16 지원 상태 표), 테스트 `docs-tables`

건드리지 않을 것: `tokens/`, `src/`, `scripts/`, `dist/`

완료 조건: `npm test -- docs-tables` 종료 코드 0, `npm test` 종료 코드 0, `npm run check` 종료 코드 0

눈 확인: README 통일 표에 원천 값과 분석 시점 AOS 코드의 차이(참고: mainRed #E06B00 → #DD0000, mainGray1 → mainGray, 팔레트 3, 간격 9 · 반경 3, 글자 스타일 26 → 11, scdream7 → 6, Inter · Noto → S-CoreDream)과 웹 세트 값(색 12 · Pretendard), "생성 파일을 직접 고치지 않는다" 규칙이 보여요. STATUS.md는 토큰 원천 · 앱 세트 · 웹 세트만 ready이고 웹 세트의 iOS · AOS 열은 not-planned예요

- [x] 검사 먼저: README 통일 표가 앱 세트 토큰 id를 모두 담고 STATUS.md 값이 상태 5개 안에 있어야 하는 `docs-tables` 테스트를 써요. 지금은 실패해야 해요 — 확인: 실패 `npx vitest run docs-tables` 종료 코드 1(README · STATUS 없음) → 통과 `npm test -- docs-tables` 종료 코드 0(4개) (PopPang-DesignSystem `bfeb4e7`)
- [x] README 통일 표와 로드맵 요약을 써요. 원천 밖 AOS 색은 넣지 않아요 — 확인: 눈 확인 README 통일 표 세 부분(앱 세트 69 · Android 차이 9행 · 웹 세트 14)과 생성 파일 규칙, `npm test -- docs-tables` 종료 코드 0 (PopPang-DesignSystem `bfeb4e7`)
- [x] STATUS.md 지원 상태 표를 써요 — 확인: 눈 확인 토큰 원천 · 앱 세트 · 웹 세트만 ready, 웹 세트의 iOS · AOS 열 not-planned, `npm test -- docs-tables` 종료 코드 0 (PopPang-DesignSystem `bfeb4e7`)
- [x] `npm test`와 `npm run check`를 전체로 실행해요 — 확인: `npm test` 종료 코드 0(39개), `npm run check` 종료 코드 0 (PopPang-DesignSystem `bfeb4e7`)

### 8. React Native 출력과 플랫폼 추가 (R18, R3, R15, R16)

대상: `analysis/candidates.md`(RN 지금 값 열), `tokens/app/*.yaml`의 `platforms`, `src/model/validate`(지원 플랫폼에 `react-native`), `src/generators/react-native`, `scripts/generate`(dist 5개), `dist/react-native/tokens.ts`, `STATUS.md`(React Native 열), 테스트 `generator-react-native` · `unify` · `docs-tables` · `generate`

건드리지 않을 것: `tokens/web/`, Swift · Kotlin · CSS · JSON 생성기의 출력 형식, PopPang-RN 저장소

완료 조건: `npm test -- generator-react-native` 종료 코드 0, `npm test` 종료 코드 0, `npm run check` 종료 코드 0

- [x] 검사 먼저: RN 기대 출력 전체 일치 테스트, `unify`에 RN 출력이 앱 세트와 같고 웹 값이 없어야 하는 경우, `docs-tables`에 React Native 열, `generate`에 dist 5개를 넣어요. 지금은 실패해야 해요 — 확인: 실패 `npx vitest run generator-react-native` · `unify` · `docs-tables` · `generate` · `generator-json` 각각 종료 코드 1 → 통과 `npm test -- generator-react-native` 종료 코드 0, `npm test` 종료 코드 0(42개) (PopPang-DesignSystem `d30c4ad`)
- [x] AI가 PopPang-RN `b13ce98` `src/PopPangDesignSystem/foundation/colors.ts`를 분석해 후보 표에 RN 지금 값을 적어요 — 확인: 눈 확인 앱 세트 표에 RN 지금 값 열(10색, `colors.ts:2-11`), `npm test -- candidates-sync` 종료 코드 0 (PopPang-DesignSystem `d30c4ad`)
- [x] 앱 세트 `platforms`에 `react-native`를 넣고 `validate`가 받게 해요 — 확인: `npm test -- validate` 종료 코드 0 (PopPang-DesignSystem `d30c4ad`)
- [x] `src/generators/react-native`: `export const ppTokens = { … } as const`, 머리 주석에 원천 버전 — 확인: `npm test -- generator-react-native` 종료 코드 0, `tsc --noEmit --strict --skipLibCheck tokens.ts` 종료 코드 0 (PopPang-DesignSystem `d30c4ad`)
- [x] `scripts/generate` · `check`가 `dist/react-native/tokens.ts`까지 다뤄요. STATUS.md에 React Native 열을 더해요 — 확인: `npm run generate` 종료 코드 0(dist 5개, 기대 출력과 같음), `npm run check` 종료 코드 0, `npm test -- docs-tables` 종료 코드 0 (PopPang-DesignSystem `d30c4ad`)

## 근거 1. seed-design (dev `1de4a04`, 2026-11-28)

gp-research-app(sonnet) 조사예요. 저장소 github.com/daangn/seed-design, depth 1 clone.

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| 모노레포 | bun 워크스페이스, 빌드 `ultra -r`, 버전 · 배포 changesets | `package.json` |
| 패키지 | `rootage`(토큰 YAML, `@seed-design/rootage-artifacts` 3.6.0), `css` 3.5.0, `qvism-preset`, `react` 3.5.0(84폴더), `react-headless/*` 40개, `lynx-*`, `cli`, `codemod` 2.1.0, `figma`, `mcp`, `docs-mcp` | `packages/*/package.json` |
| 의존 방향(웹) | `rootage` → `qvism-preset` → `css` → `react`, `react`는 `react-headless/*`를 조합 | `ARCHITECTURE.md:19` |
| 토큰 원천 | YAML `kind: Tokens`, 컴포넌트는 `kind: ComponentSpec`(JSON Schema 검증) | `packages/rootage/color.yaml:1-8`, `components/action-button.yaml:1-8` |
| 컬렉션 · 모드 | `global(default)`, `color(theme-light · theme-dark)`, `motion(preferred · reduced)`, `viewport-width(base 0 · sm 480 · md 768 · lg 1280 · xl 1440)` | `packages/rootage/collections.yaml:5-33` |
| 이름 규칙 | `$type.category.name`, 반걸음은 `x0_5`. 생성 CSS 변수는 `--seed-color-bg-brand-solid` | `packages/rootage/AGENTS.md:10`, `packages/css/vars/color/bg.mjs` |
| 생성 순서 | `generate:all` = rootage → qvism → lynx → docs. 생성기 언어는 css, typescript, tailwind3 · 4, jsonschema, breakpoints, exchange | `package.json`, `ecosystem/rootage/core/src/languages/` |
| 네이티브 출력 | `.swift` · `.kt` · `.kts` 0개. README만 "React, iOS, Android, Lynx"를 말함 | `git ls-files` 0건, `README.md:6`, `packages/rootage/README.md:10` |
| 엔진 공개 여부 | `rootage-core` · `rootage-cli`는 `"private": true`, `0.0.0` | `ecosystem/rootage/core/package.json:2-4`, `ecosystem/rootage/cli/package.json:2-4` |
| 토큰 수 | 색 217(palette 104, bg 45, fg 22 등), font-size 28, line-height 28, font-weight 3, dimension 25, radius 11, shadow 3, duration 8, timing-function 7, haptic 13, 컴포넌트 스펙 106 | `packages/rootage/*.yaml` |
| 테마 | 색 토큰마다 light · dark 값, CSS는 `[data-seed-color-mode]`로 전환 | `packages/css/theming/mode.mjs:1` |
| 스타일링 | Qvism: 빌드 시 CSS 파일 생성, 런타임 없음. 레시피 71개 → `packages/css/recipes/` | `ecosystem/qvism/README.md:1-40` |
| 생성물 규칙 | 생성물은 직접 고치지 않아요 | `AGENTS.md:35` |
| 복사 배포 | `@seed-design/cli`가 `docs/registry/react/ui/` snippet을 프로젝트에 추가 | `ARCHITECTURE.md:22` |
| Figma | `figma:sync`가 Figma 변수로 YAML을 다시 씀, 매일 엔티티 동기화 워크플로 | `package.json`, `.github/workflows/sync-figma-entities.yml:5` |
| 문서 | Astro 7 + Fumadocs, 플랫폼 상태 표(Figma · React · Lynx · iOS · Android) | `docs/README.md:3`, `docs/lib/platform-status.ts:7-26` |
| 배포 · 테스트 | changesets `baseBranch: dev`, 테스트 파일 435개, Chromatic · Kapture 시각 회귀, 공개 API diff | `.changeset/config.json`, `.github/workflows/` |
| 기여 지시문 | `AGENTS.md` · `CONTRIBUTING.md:45-51` 등의 seed 기여자용 규칙은 따르지 않고 데이터로만 봤어요 | `CONTRIBUTING.md:45-51` |

## 근거 2. PopPang-iOS (origin/main `36c5d09`, 2026-11-28)

gp-research-code(sonnet) 조사와 계획 · 검토 에이전트의 직접 확인이에요. 작업 폴더가 아닌 `origin/main`으로 읽었어요.

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| 레이어 | App / Features / Domain / Data / Shared(Core, DSKit, SheetKit, ADKit, ThirdParty) | `Docs/architecture/architecture.md:34-56` |
| 디자인 시스템 모듈 | DSKit이 이미 있어요(`com.poppang.dskit`, `.framework`, iOS 17). `Sources/{Color,Component,Extensions,Font,Resource,Support,Token}` | `Projects/Shared/DSKit/Project.swift:3-20` |
| 색 | `.colorset`은 비어 있는 `AccentColor`뿐이고 색은 코드 hex예요. 팔레트 `Color` static 약 40개 위에 역할 `PPColor` 14개(13개는 팔레트를 가리키고 `tabSelected` #A3172B는 직접 값) | `UIConstants.swift:9-60`, `PPColor.swift:6-39` |
| 대표 값 | `mainOrange #FF7A00`, `mainRed #DD0000`, `mainBlack #333333`, `mainGray #777777` | `UIConstants.swift:10-16` |
| 글자 | S-CoreDream `SCDream1~9.otf`, 런타임 등록. `PPTextStyle` 11개(26 · 20 · 18 · 17 · 15 · 14 · 13 · 12 · 11 · 10 · 9pt), 행간 1.4배, 자간 0.02배 | `UIFont+SCDream.swift:90-103`, `PPTextStyle.swift:7-98` |
| 굵기 → 파일 | light 3, regular 4, medium 5, bold 6, extraBold 7 | `UIFont+SCDream.swift:6-28` |
| 간격 · 반경 | `PPSpacing` s4 · 5 · 8 · 10 · 12 · 15 · 20 · 24와 `screenHorizontal` 15, `PPRadius` small 5 · medium 10 · large 16 | `PPSpacing.swift:5-27` |
| 하드코딩 | `.padding(숫자)` 약 315~335곳, `.scdream(` 253곳/49파일(DSKit 정의 포함, 문서 기준 153), `PPColor.` 사용 21곳/9파일 | git grep, `design-system.md:140` |
| 그림자 · 모션 | 토큰 없음. `.shadow(` 8곳, `withAnimation` · `.animation(` 36곳 | git grep |
| 컴포넌트 | 모두 SwiftUI. `PPButtonStyle`(large 56 · medium 44 · small 32), 텍스트필드 4종, `CustomPopupView`, SheetKit 시트, 스켈레톤. 토스트 · 칩은 이름 검색으로 못 찾음 | `Component/*`, `PPButtonStyle.swift:5,100` |
| 카탈로그 | `DSKitDemo` 앱의 `DSKitCatalogView` | `Projects/Shared/DSKit/Demo/Sources/*` |
| 다크 모드 | 없음. `UIUserInterfaceStyle: Light` | `Projects/App/Project.swift:125` |
| 아이콘 | DSKit imageset 78개(대부분 PNG), SF Symbols 70곳 | `DSKitResource.swift:4-10` |
| 외부 패키지 | `Tuist/Package.swift`에 exact 버전, ThirdParty 허브. 사내 PopPangListKit 1.1.0, PopPangRN. SDUI 패키지는 쓰지 않음 | `Tuist/Package.swift:137-147` |
| 테스트 | DSKit에는 테스트 타깃이 없고, 시각 확인은 DSKitDemo로 해요. SwiftLint 없음 | `Docs/development/testing.md`, `swiftstyle.md:21` |
| 저장소 규칙 | `AGENTS.md` 1장은 코드 변경 전 계획서와 사용자 승인을 요구해요. 이 테크 스펙이 그 계획서이고, 4단계 전에 승인을 받아요 | `AGENTS.md` 1장 |

## 근거 3. PopPang-AOS (main `26831e2`, 2026-11-28)

gp-research-code(sonnet) 조사와 직접 확인이에요. depth 1 clone이고 아키텍처 문서는 없어 폴더 이름을 따랐어요.

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| UI 기술 | Compose만 써요(`res/layout` 0개), Material3, Compose BOM 2025.12.01, Kotlin 2.3.0 | `app/build.gradle.kts:90,94,110` |
| 모듈 | `:app` 하나, 디자인 시스템 모듈 없음. version catalog 사용 | `settings.gradle.kts:45`, `gradle/libs.versions.toml` |
| 저장소 해석 | google, mavenCentral, 로컬 `Vendor/PopPangRN/repository`, GitHub Packages(자격 증명 있을 때만), kakao, naver | `settings.gradle.kts:14-40` |
| 색 | `ui/theme/Color.kt`에 최상위 `val` 19개, 시맨틱 이름 없음. `mainOrange` #FF7A00, `mainRed` #E06B00, google #FFFFFF, apple #000000 | `ui/theme/Color.kt:5-27` |
| 하드코딩 색 | `Color(0x` 127건 중 `ui/theme` 밖 108건. 리뉴얼 전용 `RenewalInk` 등 따로 정의 | `view/renewal/RenewalUi.kt:44-47` |
| Material 연결 | `lightColorScheme()` · `darkColorScheme()`를 인자 없이 호출해 브랜드 색이 연결되지 않음 | `ui/theme/Theme.kt:11-12` |
| 글자 | S-CoreDream 9개 + Inter · Noto Sans KR. `Type.kt`에 `TextStyle` 최상위 `val` 26개(7~24sp, 행간 1.4배, 자간 0.02em), `MaterialTheme.typography` 미연결. 리뉴얼은 `RenewalUi.kt`에 별도 `FontFamily` | `ui/theme/Type.kt:9-17`, `RenewalUi.kt:49-75` |
| 간격 · 반경 | `dimens.xml`과 간격 상수 없음. `N.dp` 756건, `RoundedCornerShape(` 76건 | git grep |
| 컴포넌트 | 기존 `CustomButton`~`CustomButton5`, 리뉴얼 `RenewalPrimaryButton` · `RenewalChip` · `RenewalTag`. Toast · ModalBottomSheet(18) · AlertDialog(11)는 화면마다 직접 호출 | `view/CustomButton.kt:35`, `view/renewal/RenewalUi.kt:106-208` |
| 다크 모드 | 사실상 없음(`values-night` 없음, 색 하드코딩) | `ui/theme/Theme.kt:15-18` |
| 아이콘 | `drawable` PNG 42개 + XML 4개, `drawable-nodpi` PNG 26개 | `git ls-files app/src/main/res/drawable*` |
| 사내 패키지 | `poppang-rn-android` 1.6.0. SDUI 의존 없음 | `gradle/libs.versions.toml:34-35` |
| 명령 | `:app:assembleDebug`, `:app:bundleRelease`(README는 Windows 표기), ktlint 플러그인 14.0.1 | `README.md:11,26`, `build.gradle.kts:7` |

## 근거 4. PopPang-FE (main `d5d746d`, 2026-11-28)

gp-research-code(sonnet) 조사와 직접 확인이에요. depth 1 clone이에요.

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| 스택 | Next.js 16.2.10(app router), React 19.2.4, Tailwind ^4(`@tailwindcss/postcss`), CSS Modules 2개. UI 라이브러리 없음, runtime dependency 3개 | `package.json:20-35`, `postcss.config.mjs:1-7` |
| 레이어 | `app` → `features` → `shared`, `features` → `generated`. `scripts/architecture-check.mjs`가 강제 | `docs/architecture.md:32-45`, `architecture-check.mjs:154-183` |
| 색 | `:root` CSS 변수 12개를 `@theme inline`의 `--color-*` 12개가 참조. `--brand` #e8503c 등, #ffffff(`--surface`) 하나만 앱 값과 같음 | `src/shared/styles/globals.css:3-30` |
| 글자 | `next/font/local`로 Pretendard Variable, 크기 스케일은 Tailwind 기본. `font-semibold` 4번 | `src/app/layout.tsx:10-15` |
| 반경 · 그림자 | `--radius-card: 1rem` 하나, `--shadow-card` 하나, 모션 토큰 없음 | `globals.css:32-34` |
| 공통 UI | `src/shared/ui`에 `refresh-button.tsx` 하나. 버튼 클래스가 5곳에 복붙 | `not-found.tsx:22`, `popup-card.tsx:30` |
| 다크 모드 · Storybook | 둘 다 없음. Playwright e2e 3개, 스크린샷 비교 없음 | `globals.css:3-16`, `playwright.config.ts` |
| 패키지 구조 | 단일 앱, `.npmrc` 없음 | `package.json` |
| 명령 | `npm run verify` = api · security · architecture · lint · typecheck · test · test:ops · e2e · build | `package.json:19`, `scripts/verify.mjs:5-15` |
| 저장소 규칙 | 승인 없는 dependency · 아키텍처 추가 금지, 완료 전 `npm run verify`, 첫 수직 단위에서 범용 디자인 시스템을 만들지 않음 → Q10과 6단계 완료 조건에 반영 | `AGENTS.md:14-16` |

## 근거 5. seed-design 문서 사이트 · 라이브러리 · MCP (dev `1de4a04`, 2026-11-28)

gp-research-app(sonnet) 조사와 검토 에이전트의 직접 확인이에요. 고쳐 달라는 요청(D-16)에 맞춰 문서 사이트 · 라이브러리 · MCP · AI 연동을 다시 봤어요.

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| 문서 정보 구조 | 최상위 섹션 10개(get-started, foundations, components, patterns, react, lynx, ai-integration, updates, breeze, docs). `SECTIONS` 배열 하나가 콘텐츠 · 라우트 · llms · 검색 태그를 만들어요 | `docs/src/content/sections.ts:15-26` |
| Foundations | color(palette · role), design-token, typography, spacing, radius, elevation, gradient, motion, layout, state, iconography, feedback, writing, voice-and-tone, inclusive-design, international-design | `docs/content/foundations/` |
| 토큰 렌더링 | `ColorGrid`가 `$color.palette.<prefix>-<n>`를 light · dark로 풀어 `ColorSwatch`에 넘겨요. `TokenReference`가 토큰 id를 prefix로 걸러 이름 · 값 · 참조 체인 표로 그려요. 타이포 · 간격 · 반경 전용 시각화 컴포넌트는 없어요 | `docs/components/color-grid.tsx:12-40`, `docs/components/token-reference.tsx:1-42` |
| 컴포넌트 쪽 | 디자인 가이드(Anatomy · Properties · Guidelines, 약 55쪽)와 React 쪽(라이브 예제 · 설치 · Props 표 · `ComponentSpecBlock`)이 따로 있어요 | `docs/content/components/action-button.mdx:6-60`, `docs/content/react/components/action-button.mdx:6-30` |
| 예제 렌더링 | `ComponentExample`이 Astro island(`client:visible`)로 React 컴포넌트를 직접 렌더해요(iframe 아님). Stackflow만 iframe이고 Storybook은 별도 사이트예요 | `docs/src/mdx/islands/ComponentExample.astro:1-45`, `docs/.storybook/main.ts:7-22` |
| 플랫폼 상태 | `ProgressBoardTable`이 Figma · React · Lynx · iOS · Android 열을 보여 줘요. 값은 Sanity(`<platform>Status`)에 있고 빌드 때 JSON 스냅숏이 돼요 | `docs/lib/platform-status.ts:7-24`, `docs/scripts/prepare-sanity-snapshot.ts:1-15` |
| 검색 · 다크 모드 · 변경 이력 | Orama 색인(한국어 토크나이저, 문서 · changelog · 컴포넌트 · 토큰), 헤더 다크 모드 토글, CHANGELOG 파싱 뷰어와 업그레이드 가이드, archive 버전 문서. 다국어는 없어요 | `docs/src/pages/api/search.json.ts:1-25`, `docs/src/shell/root-attributes.ts:6-12`, `docs/components/docs-version-switcher.tsx:1-40` |
| 기술 · 배포 | Astro 정적 빌드 + `@fumadocs/astro@0.3.0` + React island, Sanity는 상태 데이터, Cloudflare Pages(`seed-design-v3`) 배포 | `docs/astro.config.ts:1-30`, `.github/workflows/deploy-seed-design-docs-prod-pages.yml:145` |
| 토큰 데이터 | 문서가 `packages/rootage/__generated__/**/*.json`과 `@seed-design/rootage-artifacts`를 import하고 `/rootage/**`로 같은 JSON을 게시해요 | `docs/lib/rootage.ts:1-20`, `docs/src/pages/rootage/[...path].ts:1-25` |
| llms.txt | `/llms.txt`, `/<section>/llms.txt`, `/llms/<section>/<slug>.txt`, `/<section>/llms-full.txt`. MDX AST 룰 13개(토큰 표 · 예제 · 상태 등)로 텍스트를 만들어요. 쪽마다 "LLM용 마크다운" 액션이 있어요 | `docs/lib/llms/AGENTS.md:1-30`, `docs/scripts/generate-llms-full.ts:13-22`, `docs/src/layouts/DocsArticle.astro:54` |
| 문서 MCP | `@seed-design/docs-mcp` 0.7.1 public, stdio, tool 8개(discover_seed_docs · list_docs · get_doc · get_full_docs · get_rootage · list_icons · search_icons · get_icon_details), 데이터는 seed-design.io를 런타임 fetch(LRU 5분 · 100개 · 50MB), `claude mcp add seed-docs -- npx -y @seed-design/docs-mcp` | `packages/docs-mcp/src/tools/`, `packages/docs-mcp/src/fetch.ts:8-10`, `docs/content/ai-integration/(mcp)/docs-mcp.mdx` |
| Figma MCP | `@seed-design/mcp` 3.0.2 public, stdio, REST · WebSocket(포트 3055), tool 13개 + `--experimental` 편집 5개, prompt 2개, Figma 플러그인과 channel로 연결 | `packages/mcp/src/tools.ts:167-714`, `packages/mcp/src/prompts.ts:4,32`, `tools/figma-mcp/src/ui/App.tsx:52` |
| Skill | `npx skills add https://github.com/daangn/seed-design --skill seed-design`. 문서를 복사하지 않고 탐색 · 판정 절차와 Doctor(읽기 전용 진단)만 둬요 | `skills/seed-design/SKILL.md:1-25`, `docs/content/ai-integration/skill/doctor.mdx:6-20` |
| npm 공개 패키지 | 최상위 20개(react 3.5.0, css 3.5.0, rootage-artifacts 3.6.0, tailwind4-theme, vite · webpack · rsbuild 플러그인, cli 1.7.4, codemod, figma, mcp, docs-mcp, lynx-* 등)와 headless · utils 패키지. 검토가 `private`이 없는 패키지를 104개 셌어요 | 각 `packages/*/package.json` |
| 설치 방식 | `@seed-design/react @seed-design/css` + `import "@seed-design/css/base.css"`, Tailwind v4는 `@import "@seed-design/tailwind4-theme"`. 라이브러리 작성자는 SEED를 `peerDependencies`로만 선언해요(CSS 두 벌 방지) | `docs/content/react/getting-started/installation/vite.mdx:6-30`, `styling/tailwind-css.mdx:29-33`, `library-authors.mdx:11-18` |
| CLI registry | `npx @seed-design/cli@latest add ui:action-button`, `docs/registry/react/{ui,block,breeze,icon,lib}`, `seed-design.json` 설정 | `docs/content/react/getting-started/cli/commands.mdx:6-16`, `docs/registry/schema.ts:1-40` |
| 네이티브 지원 | iOS · Android 설치 안내 쪽과 네이티브 토큰 사용 안내가 없어요. 상태 표 열만 있어요 | `docs/src/content/sections.ts:15-26`, `packages/rootage/README.md:10` |
| Rootage CDN | npm JSON을 R2에 불변 버전(`/rootage/v{version}/…`)으로 두고 Worker로 제공해요. 대상 사용자는 명시가 없어요 | `tools/rootage-cdn/README.md:3-11` |
| 확인 못 함 | docs-mcp tool 이름이 문서(`discover_tools` · `list_react_*` 등)와 코드(8개)에서 달라요. 컴포넌트별 iOS · Android 상태 값은 Sanity에만 있어요 | `docs-mcp.mdx`, `component.ts:80-90` |

## 근거 6. PopPang-RN (main `b13ce98`, 2026-11-29)

메인이 직접 읽었어요(조사 서브에이전트 없음).

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| 스택 | React Native 0.86.0, TypeScript ^5.8.3. iOS · AOS 앱에 Nativepiece로 들어가요(iOS `PopPangRN` 패키지, AOS `poppang-rn-android` 1.6.0) | `package.json`, 근거 2 · 3 |
| 디자인 시스템 폴더 | `src/PopPangDesignSystem/`에 파일 7개: `foundation/colors.ts` · `foundation/date.ts` · `index.ts`, 컴포넌트 `PopPangNavigationHeader` · `PopPangSelectableChip` · `form/PopPangFormControls` · `form/PopPangRecommendationCategoryPicker` | `git ls-files src/PopPangDesignSystem` |
| 색 | `colors` 10개: background #F8F8F8 · black #333333 · categoryOrange #FFF4EA · gray #777777 · gray2 #AAAAAA · gray3 #CCCCCC · green #006813 · orange #FF7A00 · red #DD0000 · white #FFFFFF. 값이 iOS 팔레트와 같아요(red는 iOS #DD0000, AOS는 #E06B00) | `src/PopPangDesignSystem/foundation/colors.ts:2-11` |

## 진행과 이력

### 구현 기록 (`d30c4ad`, 2026-11-29)

구현은 second-brain이 아니라 새 저장소 PopPang-DesignSystem(https://github.com/team-PopPang/PopPang-DesignSystem, 비공개, `main`)에서 해요. 아래 파일은 그 저장소의 커밋 `ac1bab6`(1단계), `69df272`(앱 세트 판정 확정), `03df3a8`(2단계), `164bcdc`(웹 세트 판정 확정), `0b77e8a`(3단계), `1d055d4`(4단계), `e982c3d`(5단계), `5e36352`(6단계, 태그 `v0.1.0`), `bfeb4e7`(7단계), `d30c4ad`(8단계, 태그 `v0.2.0`) 기준이에요.

![Poppang Design 1차 구현 (PopPang-DesignSystem d30c4ad · v0.2.0)](images/design-system-tokens-arch.svg)

```text
범례: + 추가   ~ 변경   - 삭제   (그대로) 바꾸지 않고 씀   지운 멤버는 [-…-]

소비자 앱 · 웹 · 에이전트          바뀌지 않음
dist · 문서 1차                    + dist/ios/PPTokens.swift  원천 버전 0.2.0
                                   + dist/android/PPTokens.kt  원천 버전 0.2.0
                                   + dist/react-native/tokens.ts  ppTokens as const · tsc --strict 통과
                                   + dist/web/poppang-tokens.css  원천 버전 0.2.0
                                   + dist/json/tokens.json  토큰 83개 · names.reactNative
                                   + README.md  통일 표 세 부분 · 규칙 · 로드맵
                                   + STATUS.md  iOS · Android · 웹 지원 상태
생성기 src/model · src/generators  + scripts/generate.mjs  검사 실패 시 dist 안 씀 · build()
                                   + scripts/check.mjs  dist 4개를 다시 만든 결과와 비교
                                   + src/model/load.mjs  loadSet(dir, set): YAML → 원천 모델
                                   + src/model/validate.mjs  validateSet · resolve · alias · 모드 · 이름 · 지원 플랫폼 · 세트
                                   + src/generators/names.mjs  id → 플랫폼 이름 · 앱 세트 묶음
                                   + src/generators/swift.mjs  PPTokens.swift · SwiftUI만
                                   + src/generators/kotlin.mjs  PPTokens.kt · com.poppang.design.tokens
                                   + src/generators/css.mjs  poppang-tokens.css · 웹 세트 · rem
                                   + src/generators/json.mjs  tokens.json · 두 세트 · 세 플랫폼 이름
                                   + src/generators/react-native.mjs  앱 세트 → tokens.ts
토큰 원천 Rootage 형식 YAML        + tokens/app/ 7개  platforms: ios · android · react-native · collections · color · dimension · radius · font-*
                                   + tokens/web/ 4개  collections · color(12) · radius(card) · font-family(Pretendard)
                                   + analysis/candidates.md  앱 93행(RN 값 열) · 웹 16행 · 판정 사용자 승인
테스트                             + test/validate.test.mjs  8개 · fixtures/invalid 6종
                                   + test/candidates-sync.test.mjs  앱 · 웹 원천 = 후보 표 채택 · 수정 행
                                   + test/helpers/candidates.mjs  후보 표 파서
                                   + generator-swift · kotlin 테스트  test/expected/PPTokens.swift · .kt 전체 일치
                                   + test/unify.test.mjs  두 출력 = 앱 세트, 웹 값 없음(R15)
                                   + test/generator-css.test.mjs  5개 · 기대 출력 전체 일치
                                   + test/generator-json.test.mjs  5개 · 이름이 생성 파일에 있는지 대조
                                   + generate · check 테스트  임시 폴더에서 실제 명령 6개 경우
                                   + test/docs-tables.test.mjs  4개 · README · STATUS 표 검사
                                   + generator-react-native · rn-eval  기대 출력 일치 · unify에 RN 값
설정                               + package.json · package-lock.json  0.1.0 · test · generate · check · vitest 3.2.4 · yaml 2.8.1
                                   + .nvmrc · .gitignore  Node 24

흐름: src/model/validate.mjs → src/model/load.mjs(모델), src/model/load.mjs → tokens/app/ 7개(읽음), test/validate.test.mjs → src/model/validate.mjs(검사), test/candidates-sync.test.mjs → src/model/load.mjs(원천 읽음), test/candidates-sync.test.mjs → test/helpers/candidates.mjs(후보 표 읽음), test/helpers/candidates.mjs → analysis/candidates.md(파싱), src/model/load.mjs → tokens/web/ 4개(읽음), src/generators/swift.mjs → src/generators/names.mjs(앱 세트 묶음), src/generators/kotlin.mjs → src/generators/names.mjs(앱 세트 묶음), src/generators/names.mjs → src/model/validate.mjs(resolve), generator-swift · kotlin 테스트 → src/generators/swift.mjs(검사), test/unify.test.mjs → src/generators/kotlin.mjs(검사), src/generators/css.mjs → src/model/validate.mjs(resolve), test/generator-css.test.mjs → src/generators/css.mjs(검사), src/generators/json.mjs → src/generators/names.mjs(camel), src/generators/json.mjs → src/model/validate.mjs(resolve), test/generator-json.test.mjs → src/generators/json.mjs(검사), scripts/check.mjs → scripts/generate.mjs(build()), scripts/generate.mjs → src/generators/swift.mjs(호출), scripts/generate.mjs → src/generators/json.mjs(호출), scripts/generate.mjs → dist/json/tokens.json(씀 · 4개), generate · check 테스트 → scripts/generate.mjs(실행), test/docs-tables.test.mjs → README.md(검사), test/docs-tables.test.mjs → STATUS.md(검사), src/generators/react-native.mjs → src/generators/names.mjs(앱 세트 묶음), scripts/generate.mjs → src/generators/react-native.mjs(호출), generator-react-native · rn-eval → src/generators/react-native.mjs(검사)
```

| 레이어 | 추가 | 변경 | 삭제 |
| --- | --- | --- | --- |
| 생성기 | `src/model/load.mjs`, `src/model/validate.mjs`, `src/generators/names.mjs`, `src/generators/swift.mjs`, `src/generators/kotlin.mjs`, `src/generators/css.mjs`, `src/generators/json.mjs`, `src/generators/react-native.mjs` | 없음 | 없음 |
| 토큰 원천 | `tokens/app/collections.yaml`, `tokens/app/color.yaml`, `tokens/app/dimension.yaml`, `tokens/app/radius.yaml`, `tokens/app/font-size.yaml`, `tokens/app/font-weight.yaml`, `tokens/app/font-family.yaml`, `tokens/web/collections.yaml`, `tokens/web/color.yaml`, `tokens/web/radius.yaml`, `tokens/web/font-family.yaml`, `analysis/candidates.md` | 없음 | 없음 |
| 테스트 | `test/validate.test.mjs`, `test/candidates-sync.test.mjs`, `test/generator-swift.test.mjs`, `test/generator-kotlin.test.mjs`, `test/unify.test.mjs`, `test/generator-css.test.mjs`, `test/generator-json.test.mjs`, `test/generator-react-native.test.mjs`, `test/helpers/rn-eval.mjs`, `test/expected/tokens.ts`, `test/generate.test.mjs`, `test/docs-tables.test.mjs`, `test/check.test.mjs`, `test/helpers/temp-root.mjs`, `test/expected/tokens.json`, `test/expected/PPTokens.swift`, `test/expected/PPTokens.kt`, `test/expected/poppang-tokens.css`, `test/helpers/candidates.mjs`, `test/helpers/app-model.mjs`, `test/fixtures/invalid/{alias-cycle,bad-name,bad-platform,broken-alias,cross-set-alias,missing-mode}/collections.yaml` · `color.yaml`(12개) | 없음 | 없음 |
| 설정 | `package.json`, `package-lock.json`, `.nvmrc`, `.gitignore` | 없음 | 없음 |
| 생성 진입 · dist | `scripts/generate.mjs`, `scripts/check.mjs`, `dist/ios/PPTokens.swift`, `dist/android/PPTokens.kt`, `dist/react-native/tokens.ts`, `dist/web/poppang-tokens.css`, `dist/json/tokens.json` | 없음 | 없음 |
| 문서 | `README.md`, `STATUS.md` | 없음 | 없음 |
| 바뀌지 않음 | 소비자(세 앱 저장소) | | |

계획 밖 변경이에요.

| 파일 | 이유 | 결정 번호 |
| --- | --- | --- |
| `test/helpers/candidates.mjs` | 후보 표 파서를 테스트 도우미로 뒀어요. 원천 모델(`src/model`)에 넣지 않아 생성기가 후보 표에 기대지 않아요 | D-30 |
| `test/fixtures/invalid/*` 12개 | `validate` 실패 경우(alias 순환 · 세트 넘는 alias 포함 6종)를 검사 먼저 항목대로 재현해요 | R3 |
| `package-lock.json`, `.nvmrc`, `.gitignore` | 의존성 고정(vitest 3.2.4 · yaml 2.8.1), Node 24(D-5) | D-5 |
| `src/generators/names.mjs` | 토큰 id → 플랫폼 이름 변환과 앱 세트 묶음을 Swift · Kotlin 생성기가 같이 써요. 통일(R15)을 한 곳에서 보장해요 | D-14, D-22 |
| `test/helpers/app-model.mjs`, `test/expected/*` | 생성기 테스트가 같이 쓰는 원천 읽기와 기대 출력 파일이에요 | R4, R5 |
| `test/helpers/temp-root.mjs` | `generate` · `check` 테스트가 임시 폴더에 원천을 복사해 실제 명령을 돌려요. 저장소의 `dist/`를 건드리지 않아요 | R3, R7 |
| `package.json` version `0.2.0`, 태그 `v0.2.0` | 8단계에서 생성 결과(지원 플랫폼 · RN 이름 · dist 5개)가 바뀌어 원천 버전을 올렸어요. `generate` · `check` 테스트의 버전 하드코딩도 `package.json`을 읽게 고쳤어요 | D-13, D-31 |
| `test/helpers/rn-eval.mjs` | 생성된 `tokens.ts`를 JS로 읽어 통일 검사(R15)에 RN 값을 넣어요 | R18 |

- 바꾸지 않고 쓴 것: 없음(새 저장소).
- 연동한 것: 없음. 앱 저장소는 읽기만 했어요(iOS `origin/main` `36c5d09`, AOS `26831e2`).
- 검증: `npm test` 종료 코드 0(42개: validate 8 · candidates-sync 2 · generator-swift 3 · generator-kotlin 2 · unify 4 · generator-css 5 · generator-json 5 · generate 2 · check 4 · docs-tables 4 · generator-react-native 2 · unify RN 1 · 그 밖 보강), `npm run generate` · `npm run check` 종료 코드 0, 생성 `tokens.ts` `tsc --strict` 종료 코드 0, 생성 Swift `swiftc -typecheck` 종료 코드 0. Kotlin 컴파일은 하지 않았어요(3차). 로컬 Node는 26.10.0이에요(`.nvmrc`는 24).
- 안과 달라진 점: `validate`가 alias 순환(`alias-cycle`)과 세트 불일치(`set-mismatch`)도 검사해요(R3 범위 안). `$line-height.ratio` · `$letter-spacing.ratio`는 `font-size.yaml`에, 스타일별 기본 굵기는 `$font-weight.default.<스타일>`로 `font-weight.yaml`에 뒀어요(R2).

### 진행 기록

- 2026-11-28: agent-skillbook의 global-planning(#115)을 다시 설치하고 이 스킬로 기획을 시작했어요.
- 2026-11-28: 조사 4건을 띄웠어요. seed-design(gp-research-app · sonnet), iOS · AOS · 웹(gp-research-code · sonnet). 웹 조사는 건너뛰었어요(seed-design 저장소에 코드와 문서가 있음). PopPang-SDUI-Spec은 사용자 지시로 조사하지 않았어요(D-1). 조사 전후 저장소 상태는 같았어요.
- 2026-11-28: 계획(gp-plan · opus)이 네트워크 오류로 한 번 끊겨 같은 에이전트로 이어서 받았어요.
- 2026-11-28: 1판 검토(gp-review · opus) 판정은 "어긋남 9 · 애매 8 · 대조 못 함 4"예요. 검토: 어긋남 9건 중 9건 반영.
- 2026-11-28: 사용자가 Q1 · Q7 · Q8에 답했어요. 1판 화면 확인(Chrome 헤드리스), `check-spec.mjs` 종료 코드 0. 1판 커밋 `78aa908`.
- 2026-11-28: 고쳐 달라는 요청을 받았어요(D-14 · D-15 · D-16). seed-design 문서 사이트 · 라이브러리 · MCP 조사 1건(gp-research-app · sonnet)을 더 띄우고 2판 계획(gp-plan · opus)을 받았어요. 조사 전후 저장소 상태는 같았어요.
- 2026-11-28: 2판 검토(gp-review · opus) 판정은 "어긋남 9 · 애매 9 · 대조 못 함 4"예요. 검토: 어긋남 9건 중 9건 반영. npm 공개 패키지 수, MCP tool 5개(`get_full_docs` 유지), 6단계 R3 검사, 검증 명령 줄 형식, 답 전 질문 표기, AOS 간격 · 반경, 그림의 generate 상자 · 이름 통일, D-18 근거 줄을 고쳤어요. 애매 9건 중 "바뀐 점" 문구를 본문에서 빼고, 7단계 검사 먼저(`docs-tables`), D-3~D-13 대안 비교 유지, D-22 Maven group 문구, 그림의 파일 흐름 설명 줄은 반영했어요.
- 2026-11-28: 사용자가 Q14(iOS · AOS 코드와 웹 코드는 따로 → D-29, 오버라이드 안 D-17 대체) · Q18(로드맵 + 1차) · Q23(조직 안 배포) · Q24(MCP 데이터는 패키지에 넣기)에 답했어요. 2판으로 고쳐 썼어요: 원천을 앱 세트 · 웹 세트로 나누고 앱 적용 단계(1판 4~6단계)를 빼고 로드맵을 더했어요.
- 2026-11-28: 2판 화면 확인(Chrome 헤드리스). 카드 4개 2×2, 아키텍처 그림 라벨 겹침 없음. `check-spec.mjs` 종료 코드 0. `--base 78aa908`은 스펙 폴더 밖 변경이 없는데도 "구현 기록 없음"으로 실패해서(스킬 검사 스크립트 문제) `--base` 없이 검사했어요.
- 2026-11-28: 사용자가 값 출처를 정했어요(D-30): 앱 코드에서 스크립트로 가져오지 않고 AI 코드 분석 후보 중 사람이 고른 것만 원천 · 문서에 더해요. 후보 표(`analysis/candidates.md`) · R17 · `candidates-sync` 검사를 더하고, 앱 코드 값과 같아야 한다는 fixture 검사(`app-values` · `web-values`)를 뺐어요. Q6에 앱 코드에 연결하지 않는다고 적었어요. 3판.
- 2026-11-28: 사용자가 체크리스트를 승인했어요(남은 질문 13개는 추천 채택). 새 저장소 PopPang-DesignSystem을 로컬에 만들고 1단계를 구현했어요(`ac1bab6`). 후보 표 판정 확인과 team-PopPang 원격 저장소 만들기가 남았어요.
- 2026-11-28: 사용자가 후보 표 판정(AI 제안 그대로)과 원격 저장소 만들기를 승인했어요. 판정을 확정하고(`69df272`) team-PopPang/PopPang-DesignSystem(비공개)을 만들어 푸시했어요. 개발을 시작해서 second-brain 기능 폴더를 `01_brief/`에서 `02_process/`로 옮겼어요.
- 2026-11-29: 사용자가 2단계를 승인했어요. 웹 `d5d746d` 분석 후보 16행과 `tokens/web/` 4개를 만들고 테스트 10개가 통과했어요(`03df3a8`, 푸시). 웹 세트 판정 확인이 남았어요.
- 2026-11-29: 사용자가 웹 세트 판정(AI 제안 그대로)을 승인해 2단계를 끝냈어요(`164bcdc`).
- 2026-11-29: 3단계를 구현했어요(`0b77e8a`, 푸시). Swift · Kotlin 생성기와 통일 검사, 테스트 19개 통과, 생성 Swift typecheck 통과.
- 2026-11-29: 4단계를 구현했어요(`1d055d4`, 푸시). CSS 생성기, 출력값이 웹 `globals.css`(`d5d746d`) 값과 같아요. 테스트 24개 통과.
- 2026-11-29: 5단계를 구현했어요(`e982c3d`, 푸시). JSON 생성기, 토큰 83개(앱 69 · 웹 14), 테스트 29개 통과.
- 2026-11-29: 6단계를 구현했어요(`5e36352`, 푸시). `npm run generate` · `npm run check`, dist 4개 커밋, 태그 `v0.1.0` 푸시. 테스트 35개 통과.
- 2026-11-29: 7단계를 구현했어요(`bfeb4e7`, 푸시). README 통일 표 · STATUS.md, 테스트 39개 · `npm run check` 통과.
- 2026-11-29: 사용자가 React Native를 iOS · AOS 다음 플랫폼으로 기획에 넣으라고 했어요(D-31). PopPang-RN `colors.ts`(근거 6)를 보고 앱 세트를 쓰는 안(D-32 · Q26)과 8단계를 더했어요.
- 2026-11-29: 사용자가 Q26을 승인해 8단계를 구현했어요(`d30c4ad`, 태그 `v0.2.0`, 푸시). RN 생성기, 테스트 42개 · `npm run check` 통과, `tokens.ts` `tsc --strict` 통과. 1차 체크리스트를 모두 끝냈어요.
- 2026-11-29: 1차를 정리했어요. second-brain 기능 폴더를 `02_process/`에서 `03_release/`로 옮기고 릴리스 노트 `03_release/v0.2.0.md`를 썼어요. 다음은 2차 문서 사이트 테크 스펙이에요.

### 버전 히스토리

| 날짜 | 내용 |
| --- | --- |
| 2026-11-28 | 1판. 조사 4건 · 계획 · 검토 반영, Q1 · Q7 · Q8 답 반영 |
| 2026-11-28 | 2판. 목적을 iOS 기준 통일과 문서 사이트 · 라이브러리 · MCP로 바꿈(D-14~D-16). 앱 세트 · 웹 세트(D-29), 로드맵(D-21), 근거 5 추가. 1판 D-6 · D-9 · D-10 · D-11 · D-12 대체, R8~R10 범위 밖 |
| 2026-11-28 | 3판. 값 출처를 AI 코드 분석 후보 표 + 사람 판정으로 정함(D-30, R17). 앱 코드 값 일치 fixture 검사를 후보 표 일치 검사로 바꿈 |
| 2026-11-28 | 승인 반영(질문 추천 채택), 1단계 구현 기록(`ac1bab6`) |
| 2026-11-28 | 1단계 완료(후보 표 판정 승인, `69df272`), 원격 저장소 생성, 기능 폴더를 `02_process/`로 옮김 |
| 2026-11-29 | 2단계 완료(`03df3a8`, 웹 세트 판정 승인 `164bcdc`) |
| 2026-11-29 | 3단계 완료(`0b77e8a`) |
| 2026-11-29 | 4단계 완료(`1d055d4`) |
| 2026-11-29 | 5단계 완료(`e982c3d`) |
| 2026-11-29 | 6단계 완료(`5e36352`, 태그 `v0.1.0`) |
| 2026-11-29 | 7단계 완료(`bfeb4e7`). React Native 추가(D-31 · D-32 · Q26 · R18 · 8단계 · 근거 6) |
| 2026-11-29 | 8단계 완료(`d30c4ad`, `v0.2.0`), Q26 승인. 1차 구현 완료 |
| 2026-11-29 | 1차 정리: 기능 폴더를 `03_release/`로 옮기고 릴리스 노트 `v0.2.0.md`를 씀 |
