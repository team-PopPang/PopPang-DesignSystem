# Poppang Design 4차: 컴포넌트

- 프로젝트: design-system (PopPang-DesignSystem)
- 브랜치: PopPang-DesignSystem `feature/design-components` (main `7b783d2`에서 땀, PR #4로 main에 merge commit `e463985`), 릴리스 커밋 `c6089e6` `[REL] 0.5.0`
- 상태: 배포 (단계 8/8, `c6089e6`, 태그 `v0.5.0` · 릴리스 노트 `v0.5.0.md`) 2026-11-29
- 작성일: 2026-11-29
- 출처: 사용자 요청(2026-11-29) "이제그리고 기본적인 컴포넌트들 당근처럼 문서에서 렌더링되게 드리고 코드박스같이", "추상적이면 당근의 방식을 참고", 1차 테크 스펙 로드맵 5차 행(이번에 4차로 당김)
- 같은 내용: `tech-spec.html` · 아티팩트 https://claude.ai/artifact/YbsB5TYCcdW5eenjziePar

기본 컴포넌트 Button과 Chip을 당근 seed처럼 문서 사이트에서 실제로 렌더링하고, 그 아래 코드 상자에 SwiftUI · Compose · React Native · 웹 코드를 플랫폼 탭으로 보여 주는 기능이에요. 값은 앱 코드를 AI가 분석한 후보 표에서 사람이 고른 것만 컴포넌트 스펙(seed `ComponentSpec` 형식)에 들어가고, 스펙에서 웹 CSS와 `components.json`을 만들어요. 웹 React 컴포넌트는 새 npm 패키지 `@team-poppang/poppang-design-react`로 배포하고, 앱 탭은 복사해 쓰는 구현 코드를 컴파일로 확인해요. 첫 배포는 0.5.0이에요.

## 한눈에 보기: 목표 · 값 흐름 · 구조 · 경계

PopPang-DesignSystem main `7b783d2`(v0.4.0), seed-design dev `1de4a04` 기준이에요.

### ① 목표: Button · Chip을 웹 라이브 미리보기와 플랫폼 코드 탭으로 문서에 보여요

![① 목표: Button · Chip을 웹 라이브 미리보기와 플랫폼 코드 탭으로 문서에 보여요](images/overview-1.svg)

```text
Button · Chip
미리보기 = 웹 React (client:visible)
코드 탭 SwiftUI · Compose · RN · 웹
버전 0.5.0
```

- seed의 컴포넌트 쪽 구조(예제 파일, 미리보기/코드 탭, 빌드 때 하이라이트, 복사 버튼)를 따라요.
- 플랫폼 탭은 seed에 없는 우리만의 추가예요(사용자 답).

### ② 값 흐름: AI 후보 표에서 사람이 고른 값만 스펙이 되고, 스펙에서 CSS · JSON이 나와요

![② 값 흐름: AI 후보 표에서 사람이 고른 값만 스펙이 되고, 스펙에서 CSS · JSON이 나와요](images/overview-2.svg)

```text
analysis/component-candidates.md
→ 사람 판정 (채택 · 수정 · 제외)
→ components/{app,web}/*.yaml (kind: ComponentSpec)
→ dist/json/components.json
→ dist/web/poppang-components.css
```

- 토큰에 없는 색은 가장 가까운 토큰에 매핑하고 지금 앱 값은 메모에 남겨요(D-82).

### ③ 구조: 웹만 패키지로 나가고, 앱 탭은 복사해 쓰는 코드를 컴파일로 확인해요

![③ 구조: 웹만 패키지로 나가고, 앱 탭은 복사해 쓰는 코드를 컴파일로 확인해요](images/overview-3.svg)

```text
@team-poppang/poppang-design-react
docs/registry/{ios,android,react-native}
swiftc -typecheck (로컬 · 릴리스 macOS)
:snippets:compileReleaseKotlin
npm run snippets:check (tsc)
```

- 앱 패키지(SPM · Maven · RN npm)에는 컴포넌트를 넣지 않아요(D-85).

### ④ 경계: 앱에는 넣지 않고, 미리보기는 웹 세트 색이에요

![④ 경계: 앱에는 넣지 않고, 미리보기는 웹 세트 색이에요](images/overview-4.svg)

```text
앱 4개 적용 × (D-15 · D-20)
토스트 · 시트 · 다이얼로그는 다음
MCP는 5차
미리보기 웹 세트, 앱 값은 사양 표
```

- 토스트는 앱 4개 어디에도 자체 구현이 없어 후보 표를 만들 수 없어요(D-79).

## 요약

PopPang-DesignSystem에 컴포넌트 스펙 원천과 생성기, 웹 React 패키지, 문서 컴포넌트 쪽, 앱 복사 코드를 더하고 0.5.0으로 배포해요. 지금은 기획 단계이고 코드는 바꾸지 않았어요.

### 범위

- 한다
  - 컴포넌트 후보 표 `analysis/component-candidates.md`를 만들어요. AI가 iOS · AOS · RN · FE 코드를 분석해 후보를 쓰고, 사람이 판정한 행만 스펙으로 옮겨요(D-80, 1차 D-30).
  - 컴포넌트 스펙 원천 `components/app/*.yaml` · `components/web/*.yaml`과 읽기 · 검사 모듈 `src/model/component.mjs`를 만들어요(D-81).
  - 생성 파일 두 개를 더해요: `dist/json/components.json`, `dist/web/poppang-components.css`(D-83 · D-84).
  - 새 npm 패키지 `@team-poppang/poppang-design-react`(Button · Chip)를 만들고, 웹 패키지에 `poppang-components.css`를 넣어요(D-86).
  - 문서 렌더링 틀을 seed 구조로 만들어요: 예제 파일, `ComponentExample` island, `DemoCard`의 미리보기/코드 탭, 빌드 때 Shiki 하이라이트, 복사 버튼. 플랫폼 탭은 우리가 더해요(D-87).
  - 컴포넌트 쪽 `components/button/` · `components/chip/`을 만들어요.
  - 앱 3플랫폼은 복사해 쓰는 구현 코드와 예제를 두고 컴파일로 확인해요(D-85 · D-94).
  - 버전 · 릴리스에 React 패키지를 더해요(lockstep 0.5.0). 설치 안내 · CHANGELOG · STATUS · README를 고치고, 사용자 확인 뒤 배포해요.
- 안 한다
  - 앱 4개(iOS · AOS · FE · RN)에 컴포넌트를 넣는 일(D-15 · D-20)
  - MCP · llms.txt · Skill(5차로 밀림), 공개 레지스트리, CLI registry
  - 토스트/스낵바 · 시트 · 다이얼로그 · 텍스트필드 · 탭 · 헤더(다음 컴포넌트)
  - SPM · Maven · RN 패키지에 컴포넌트를 넣는 일(D-85)
  - 원천 `tokens/` 값 변경, 기존 생성기 6개(+ `names.mjs` 도우미)의 출력 변경, 기존 `InstallSnippet` 코드 상자의 하이라이트
- 정하지 않은 것
  - 다음 컴포넌트 순서(TextField · Dialog · BottomSheet · Tabs · Header · Snackbar)
  - 앱 모양 미리보기(앱 세트 색으로 그리기, 캡처)와 다크 모드
  - 앱 코드 값을 생성 상수로 바꿀지, CLI registry를 둘지(다음 차수 이후)

1차 로드맵 5차 행(이제 4차)에서 바꾼 것이에요.

| 로드맵 항목 | 4차 계획 | 이유 |
| --- | --- | --- |
| 컴포넌트 스펙(seed `components/*.yaml`) | 그대로, 세트별 폴더 `components/app` · `components/web` | D-81 |
| 버튼 · 칩 · 토스트 · 시트 · 다이얼로그 | Button · Chip | D-79 |
| 컴포넌트마다 플랫폼 지원을 따로 가짐 | 스펙 `metadata.platforms`, 쪽 머리에 표시 | 1차 D-29 |
| 웹은 라이브 예제, iOS · AOS는 캡처 | 웹 라이브 + 플랫폼별 코드 탭 | 사용자 답(2026-11-29) |
| RN 컴포넌트 4개가 출발 후보 | 후보 표의 RN 열 근거로만 써요 | 1차 D-30 |
| CLI registry 재판단 | 하지 않아요. 코드 상자 복사 버튼으로 대신해요 | 범위 |

### 남은 결정

없음. 2026-11-29 승인 때 Q3 · Q4 · Q6 ~ Q12의 추천을 채택했어요.

### 확인 못 한 것

| 무엇 | 왜 못 했나 | 영향 받는 곳 | 확인할 방법 |
| --- | --- | --- | --- |
| Astro 7 + `@fumadocs/astro` MDX 안에서 React island SSR + `client:visible`이 동작하는지 | 지금 island는 셸의 검색 하나이고 MDX 안 island는 없어요 | R11, 4단계 | 4단계 검사 먼저 |
| Vite `import.meta.glob(?raw)`가 `.swift` · `.kt`를 읽는지 | 실행해 보지 않았어요 | D-89, R12 | 4단계 `examples-lib` 테스트 |
| seed 코드 패널과 복사 버튼 연결(`HighlightedCodeCard.astro`), `rehypeWidgetMarkers` 속성 전체 | seed 조사에서 읽지 않았어요 | R12 | 4단계에서 seed 파일 열기 |
| 셸 CSS(`.docs-article`의 `button` · `a` 스타일)가 미리보기에 새는지 | `global.css` 전체를 대조하지 않았어요 | R11 | 4단계 눈 확인 |
| Shiki를 docs 직접 의존성으로 고정했을 때 lock 변화, swift · kotlin 문법 | 실행 안 함 | D-100 | 4단계 `npm install` |
| `android/snippets`의 Compose 컴파일러 플러그인 · foundation 버전과 ubuntu CI 시간, `include(":snippets")`가 릴리스의 `:tokens` publish에 주는 영향 | 3차 tokens 모듈은 `@Composable`이 없어 플러그인 없이 됐어요 | R14, R16, 5 · 6단계 | 5단계 빌드, 6단계 dry-run |
| 앱 · 웹 컴포넌트 값의 정답 | Figma 원본이 없고 앱마다 달라요(버튼 iOS 56/반경 5 vs AOS 52/10, 칩 선택 배경 #FFF3E8 · #FBF1EA · #FFF4EA · #FFF6ED) | R1 | 1단계 사람 판정 |
| iOS 버튼 기준을 `PPButtonStyle`(카탈로그에서만 씀)로 할지 `MainOrangeButton`(feature 전반)으로 할지 | 행간 · disabled 처리가 달라요 | R1 | 1단계 후보 표 메모 · 판정 |
| Chip 변형(RN `solid` · `soft`, iOS `added`, AOS `compact` · `trailing` · `checkMark`)을 스키마에 넣을지 | 앱마다 달라요 | R1, R2 | 1단계 후보 표 판정 |
| FE 분석 커밋이 토큰 후보 표(`d5d746d`)와 이번 조사(`7e5403e`)에서 달라요 | 조사 시점이 달라요 | R1 | 후보 표 머리에 둘 다 적기 |
| FE `AGENTS.md`의 "범용 디자인 시스템 금지"가 외부 React 패키지에도 적용되는지 | 3차에서 이어져요. 앱 적용은 범위 밖이에요 | D-86 | FE 담당자 |
| React 18 지원 | 받는 쪽이 React 19만 확인됐어요 | D-86 peer | 요청이 있을 때 |
| 접근성 세부(iOS 컴포넌트에 `accessibilityLabel` 없음 등) | 앱 조사가 일부만 확인했어요 | D-97 | 다음 컴포넌트 차수 |

## 개념 정리

| 개념 | 한 줄 뜻 | 이 기능에서 왜 필요한가 | 자세한 곳 |
| --- | --- | --- | --- |
| 컴포넌트 스펙(ComponentSpec) | `components/{app,web}/<id>.yaml`, `kind: ComponentSpec`, `metadata.{id,name,set,platforms}`, `data.schema.{slots,variants}`, `data.definitions` | 값의 원천이에요. CSS · JSON · 사양 표가 여기서 나와요 | 근거 2 주제 3 |
| 슬롯 · 속성 | `root` · `label` · `icon` 슬롯마다 `color` · `strokeColor` · `strokeWidth` · `minHeight` · `paddingX` · `cornerRadius` · `fontSize` · `fontWeight` | 플랫폼마다 같은 이름으로 값을 대조해요 | 근거 2 `action-button.yaml:8-76` |
| 변형 · 상태 키 | `variant=primary` 아래 상태 `enabled` · `pressed` · `disabled` · `selected` | 생성 CSS selector와 앱 코드 분기가 이 키를 따라요 | 근거 2 `action-button.yaml:109-150` |
| 토큰 참조 | `$color.role.brand` 꼴. 같은 세트 토큰만 쓰고 색은 참조만 | 앱 · 웹 값이 각 세트에서 풀려요(1차 D-29) | 근거 2 `action-button.yaml:112-125` |
| 컴포넌트 후보 표 | `analysis/component-candidates.md`, 판정 채택 · 수정 · 제외, 머리에 "판정 상태: 사용자 승인(날짜)" | 1차 D-30을 컴포넌트에 적용해요 | 근거 1 |
| recipe 클래스 | `.pp-button`, `.pp-button--variant_primary`, 상태 `:is(:active,[data-active])` | React가 붙이는 클래스이고 값은 CSS 한 곳에 있어요 | 근거 2 `action-button.css` |
| island · `client:visible` | 미리보기만 hydrate하고 서버 HTML을 먼저 그려요. hydrate 전에는 `inert` 래퍼로 막아요 | 라이브 미리보기와 정적 셸이 함께 가요(D-88) | 근거 2 `ComponentExample.astro:9-11,37` |
| DemoCard | "미리보기 / 코드" 두 탭, 코드 패널 안에 플랫폼 탭과 복사 버튼 | 사용자가 요청한 "코드박스"예요 | 근거 2 `DemoCard.astro:1-70` |
| 플랫폼 코드 탭 | 예제 파일이 있는 플랫폼만 탭이 생기고, 선택은 localStorage로 쪽 안에서 맞춰요 | 플랫폼별 지원(1차 D-29)이 탭으로 보여요 | 근거 2 `ChipTabsRoot.astro:12-15` |
| 복사해 쓰는 구현 코드(registry) | `docs/registry/{ios,android,react-native}/` | 앱 패키지에 컴포넌트를 넣지 않아서(D-85) 앱이 가져가는 원본이에요 | 근거 2 `docs/registry/react/ui/action-button.tsx` |
| components.json | `dist/json/components.json`: 원천 버전, 세트별 platforms · schema · definitions(참조 + resolved 값) | 사양 표가 읽고 5차 MCP도 읽어요(1차 D-23) | D-83 |

## 요구사항과 동작

| 번호 | 조건 | 결과 | 예외 · 비고 | 결정 |
| --- | --- | --- | --- | --- |
| R1 | AI가 앱 4개 코드를 분석해 후보 표를 써요 | `analysis/component-candidates.md`. 머리에 분석한 커밋(iOS `36c5d09` · AOS `26831e2` · RN `b13ce98` · FE `7e5403e`)과 "판정 상태" 줄, 행마다 컴포넌트 · 세트 · 정의 키 · 슬롯.속성 · iOS/AOS/RN/FE 지금 값(`파일:줄`) · 제안 값 · 판정 · 메모 | 판정은 사용자가 해요. 앱 세트 제안 값은 iOS 기준이고 AOS 차이는 메모예요 | D-80, D-14 |
| R2 | 판정이 끝나면 | `components/{app,web}/{button,chip}.yaml`(`kind: ComponentSpec`, `metadata.{id,name,set,platforms}`, `data.schema.{slots,variants}`, `data.definitions`의 `base` · `variant=값` 아래 상태). Button 상태 enabled · pressed · disabled, Chip 상태 enabled · pressed · selected | 앱 세트 platforms `[ios, android, react-native]`, 웹 세트 `[web]`. Chip disabled는 두지 않아요(Q10) | D-81, D-29 |
| R3 | 스펙을 읽을 때 | 오류 코드: `component-ref-unknown`(없는 토큰), `component-ref-cross-set`(다른 세트 토큰), `component-color-literal`(색에 hex), `component-slot-unknown`, `component-variant-unknown`, `component-platform-invalid`(세트와 platforms가 안 맞음) | `npm test -- component-spec` | D-81, D-82 |
| R4 | 후보 표와 스펙 | 채택 · 수정 행은 스펙 값과 하나하나 같고, 제외 행은 스펙에 없어요. 머리 "판정 상태: 사용자 승인(YYYY-MM-DD)" 줄이 있고 판정 칸이 빈 행이 없어요 | `npm test -- component-candidates-sync` | D-80 |
| R5 | `npm run generate` | `dist/json/components.json`이 생겨요(원천 버전, 컴포넌트마다 세트별 platforms · schema · definitions의 토큰 참조와 resolved 값) | `tokens.json`은 그대로예요. `npm run check`가 파일 8개를 비교해요 | D-83 |
| R6 | `npm run generate` | `dist/web/poppang-components.css`가 생겨요. 클래스 `.pp-button`, `.pp-button--variant_primary`, `.pp-button--size_large`, 상태 `:is(:disabled,[disabled])` · `:is(:active,[data-active])` · `[aria-pressed=true]` · `:focus-visible`, 색 `var(--pp-color-role-*)`, 치수 px → rem | 웹 세트 스펙만 읽어요. 머리 주석에 원천 버전이 있어 bump-version이 고쳐요 | D-84 |
| R7 | 웹 개발자가 `import { Button, Chip } from '@team-poppang/poppang-design-react'` | `<button type="button">`에 위 클래스가 붙어요. Button: `variant` · `size` · `fullWidth` · `disabled`. Chip: `selected` → `aria-pressed`. hook을 쓰지 않아 서버 컴포넌트에서도 렌더돼요 | CSS는 받는 쪽이 `poppang-tokens.css` · `poppang-components.css`를 불러와요(seed `@seed-design/css`처럼) | D-86, D-97 |
| R8 | 웹 npm 패키지 | `@team-poppang/poppang-design-web`에 `poppang-components.css`가 더해져요(파일 3개) | 파일 경로로 import해요 | D-84 |
| R9 | `npm run packages:build`와 `npm pack --dry-run --json` | React 패키지에 `lib/index.js` · `lib/index.d.ts` 등이, 웹 패키지에 파일 3개가 들어가요 | 테스트는 `--out` 임시 폴더로 해서 빌드 순서에 기대지 않아요(3차 D-63) | D-86 |
| R10 | `/components/button/` · `/components/chip/`을 열면 | 플랫폼 지원 → 미리보기 → 설치(플랫폼 탭) → 예제(변형 · 크기 또는 상태) → 사양 표 → Props 표 순서예요. 사이드바는 "컴포넌트" 묶음이에요 | MDX에 hex · px를 쓰지 않아요(2차 content-literals) | D-87, D-92, D-101 |
| R11 | `<ComponentExample name="button/preview" />` | 웹 예제를 서버에서 완성 HTML로 그리고 `client:visible`로 hydrate해요. hydrate 전에는 `inert`로 막아요 | 없는 예제 이름이면 빌드가 실패해요. React를 그리는 `.astro` frontmatter에서는 `await`하지 않아요 | D-87, D-88, D-98 |
| R12 | 예제 카드 | "미리보기 / 코드" 탭, 코드 패널 안에 그 예제 파일이 있는 플랫폼만 SwiftUI · Compose · RN · 웹 탭, Shiki 빌드 하이라이트(swift · kotlin · tsx), 복사 버튼 | 탭 · 복사는 정적 마크업 + `data-widget` 스크립트예요. 플랫폼 탭 선택은 localStorage `pp-tabs-sync:platform`으로 쪽 안에서 맞춰요 | D-87, D-89, D-100 |
| R13 | 사양 표 · 플랫폼 지원 | `ComponentSpecBlock`이 `components.json`에서 세트마다 변형 · 상태 · 슬롯 · 속성 · 값(토큰 이름과 resolved 값)을 그려요. 쪽 머리는 스펙 platforms를 보여요 | 미리보기는 웹 세트로 그려요. 앱 모양은 사양 표의 앱 세트 열을 봐요 | D-90 |
| R14 | 앱 코드 | `docs/registry/{ios,android,react-native}/`에 복사해 쓰는 구현 코드, `docs/examples/{ios,android,react-native}/<컴포넌트>/`에 예제. Swift typecheck · Gradle `:snippets` 컴파일 · RN tsc를 통과해요 | 앱 세트 스펙 platforms에 있는 플랫폼은 모든 예제에 파일이 있어야 해요. Kotlin 글꼴은 `fontFamily` 인자로 받아요(앱이 `R.font`를 가짐) | D-85, D-94, D-96 |
| R15 | 예제 · 구현 코드의 값 | hex가 없고 토큰(`PPTokens` · `PPColor` · `ppTokens`)을 써요. 숫자 리터럴은 그 컴포넌트 앱 세트 스펙 값(0 · 1 제외) 안에 있어요 | `npm test -- snippets` | D-82, D-94 |
| R16 | push · PR | `packages.yml`이 `npm run snippets:check`(웹 · RN tsc)와 `:snippets` 컴파일도 해요. `release.yml` swift job이 앱 Swift 코드도 typecheck해요 | Swift는 ubuntu에서 못 돌아서 로컬과 릴리스 macOS에서만 해요(3차 D-67) | D-94 |
| R17 | `bump-version.mjs <bump>`와 `release.yml` | `packages/react` version과 React의 웹 peer 범위가 함께 바뀌고, npm 4개를 dry-run → publish해요. 첫 버전은 0.5.0이에요 | Maven → npm 순서는 그대로예요(3차 D-73) | D-95 |
| R18 | 설치 안내 · CHANGELOG · STATUS · README | 설치 쪽 웹 절 아래 `### React 컴포넌트`(버전은 `sourceVersion()`), CHANGELOG 0.5.0 절, STATUS "컴포넌트" 행(ROWS 10)과 "npm 패키지" 행 메모에 React 패키지, MCP 메모 "5차", README 로드맵 | `docs-tables` · `status.ts` ROWS · `changelog-lib` · `installation.check` 기대값을 함께 바꿔요 | D-99, D-102 |
| R19 | 첫 배포(사용자 확인 뒤) | 0.5.0이 SPM 태그 · Maven · npm 4개로 나가요. 임시 npm 프로젝트에서 `renderToStaticMarkup(<Button/>)`에 `pp-button`이 있고, Maven 최소 앱 `:app:compileDebugKotlin`이 통과하고, 공개 사이트에 컴포넌트 쪽이 보여요 | 앱 적용은 아니에요 | D-95 |
| R20 | 기존 검사 | `npm test` · `npm run check` · `docs:build` · `docs:check`가 계속 통과해요 | | |
| R21 | 범위 밖 | 앱 적용, MCP, 다른 컴포넌트, 공개 레지스트리 | 단계 없음 | D-15, D-20 |

## 구현 설계

![Poppang Design 4차 컴포넌트 아키텍처 (안)](images/design-components-arch-plan.svg)

```text
범례 (안): + 추가   ~ 변경   - 삭제   (그대로) 바꾸지 않고 씀   지운 멤버는 [-…-]

CI · 배포 대상          ~ .github/workflows/release.yml  npm 루프에 react · swift job에 앱 Swift typecheck (6단계)
                        ~ .github/workflows/packages.yml  snippets:check(tsc) · :snippets 컴파일 (5단계)
                        ~ GitHub Packages npm  + poppang-design-react 0.5.0 (8단계)
문서 사이트             + content/components/{button,chip}.mdx · meta.json  지원 · 미리보기 · 설치 · 예제 · 사양 · Props (4단계)
                        + ComponentExample.astro · DemoCard.astro  미리보기/코드 탭 · 플랫폼 탭 · 복사
                        + ExamplePreview.tsx  client:visible · inert
                        + PlatformCode.astro · widgets.ts  Shiki 빌드 하이라이트 · data-widget
                        + ComponentSpecBlock · ComponentPlatforms  앱 · 웹 사양 표 · 지원 플랫폼
                        + docs/lib/examples.ts · components.ts  import.meta.glob ?raw · components.json
                        + docs/examples · docs/registry  웹 예제(4단계) · 앱 예제 · 복사 코드(5단계)
                        ~ installation.mdx · InstallSnippet.astro  웹 절 아래 React (7단계)
npm 패키지              + packages/react  @team-poppang/poppang-design-react · Button · Chip (3단계)
                        ~ packages/web · scripts/prepare-packages.mjs  + poppang-components.css · react tsc
Android 프로젝트        + android/snippets  배포 안 함 · Compose 코드 컴파일 (5단계)
                        (그대로) android/tokens  PPTokens.kt 그대로
Swift 패키지            바뀌지 않음
저장소 루트 · 스크립트  ~ scripts/bump-version.mjs  packages/react · web peer 범위 (6단계)
                        + scripts/check-snippets.mjs  tsc 웹 · RN (Swift는 따로 typecheck) (5단계)
                        ~ CHANGELOG · STATUS · README  0.5.0 · 컴포넌트 행 · 로드맵 (7단계)
테스트                  + component-spec · component-candidates-sync  오류 코드 · 후보 표 같음 · 판정 상태 (1단계)
                        + generator-components · temp-root  expected 대조 · components 복사 (2단계)
                        + react-components · snippets  SSR 마크업 · hex 없음 · 값 대조 (3 · 5단계)
                        + docs/checks/components.check.mjs  island · 탭 · 복사 · 사양 행 (4단계)
생성기                  ~ scripts/generate.mjs  파일 6 → 8개 (2단계)
                        + src/generators/components-json.mjs  세트별 참조 + resolved 값
                        + src/generators/component-css.mjs  seed recipe식 클래스 · px→rem
dist                    + dist/json/components.json  사양 표 · 5차 MCP가 읽음
                        + dist/web/poppang-components.css  .pp-button · .pp-chip
                        (그대로) dist 토큰 6파일  앱 코드가 PPTokens · ppTokens로 씀
원천                    + components/{app,web}/{button,chip}.yaml  kind: ComponentSpec (1단계)
                        + src/model/component.mjs  읽기 · $토큰 참조 검사
                        (그대로) tokens/app · tokens/web  참조 대상
분석                    + analysis/component-candidates.md  AI 후보 → 사람 판정 (1단계)

흐름: analysis/component-candidates.md → components/{app,web}/{button,chip}.yaml(채택 · 수정 행), src/model/component.mjs → tokens/app · tokens/web(참조 검사), scripts/generate.mjs → src/generators/components-json.mjs(호출), scripts/generate.mjs → src/generators/component-css.mjs(호출), src/generators/components-json.mjs → dist/json/components.json(씀), src/generators/component-css.mjs → dist/web/poppang-components.css(씀), packages/web · scripts/prepare-packages.mjs → packages/react(tsc), content/components/{button,chip}.mdx · meta.json → ComponentExample.astro · DemoCard.astro(import), ComponentExample.astro · DemoCard.astro → ExamplePreview.tsx(client:visible), ComponentExample.astro · DemoCard.astro → PlatformCode.astro · widgets.ts(코드 패널), ComponentExample.astro · DemoCard.astro → dist/web/poppang-components.css(CSS import), ExamplePreview.tsx → packages/react(alias src), PlatformCode.astro · widgets.ts → docs/lib/examples.ts · components.ts(?raw), ComponentSpecBlock · ComponentPlatforms → dist/json/components.json(읽기), android/snippets → docs/examples · docs/registry(srcDir), .github/workflows/packages.yml → android/snippets(compile), .github/workflows/release.yml → scripts/bump-version.mjs(버전 올리기)
```

| 레이어 | 추가 | 변경 | 그대로 씀 |
| --- | --- | --- | --- |
| CI · 배포 대상 | GitHub Packages npm `@team-poppang/poppang-design-react` | `.github/workflows/packages.yml`(snippets:check · `:snippets` 컴파일), `.github/workflows/release.yml`(npm 루프 react, swift job typecheck) | `docs.yml` |
| 문서 사이트 | `docs/src/components/example/{DemoCard,ComponentExample,PlatformCode,CopyButton}.astro`, `ExamplePreview.tsx`, `widgets.ts`, `docs/src/components/components/{ComponentSpecBlock,ComponentPlatforms}.astro`, `docs/lib/{examples,components}.ts`, `docs/content/components/{button,chip}.mdx`, `docs/examples/*`, `docs/registry/*` | `docs/content/meta.json`, `docs/package.json`(shiki), `docs/astro.config.mjs`(alias), `docs/tsconfig.json`(paths), `installation.mdx` · `InstallSnippet.astro`, `docs/lib/status.ts`(ROWS 10) | `SearchDialog`(`SiteHeader.astro:10`), `global.css`, `docs/lib/tokens.ts` `sourceVersion()` |
| npm 패키지 | `packages/react/`(package.json · tsconfig · `src/{Button,Chip,index}.tsx`) | `scripts/prepare-packages.mjs`(react tsc, web에 components.css), `packages/web` 파일 목록 | `packages/tailwind4-theme`, `packages/react-native` |
| Android 프로젝트 | `android/snippets/build.gradle.kts`(배포 안 함) | `android/settings.gradle.kts`(include) | `android/tokens` |
| Swift 패키지 | 없음 | 없음 | `Package.swift` |
| 저장소 루트 · 스크립트 | `scripts/check-snippets.mjs`, 스크립트 `snippets:check` | `scripts/bump-version.mjs`(`PACKAGES` + react peer), `package.json` · `package-lock.json`, `CHANGELOG.md` · `STATUS.md` · `README.md` | `scripts/check.mjs` 비교 방식 |
| 테스트 | `test/{component-spec,component-candidates-sync,generator-components,react-components,snippets}.test.mjs`, `test/expected/{components.json,poppang-components.css}`, `test/fixtures/components/`, `docs/test/{examples-lib,components-lib}.test.ts`, `docs/checks/components.check.mjs` | `test/helpers/temp-root.mjs`(components 복사), `test/{generate,packages,bump-version,docs-tables}.test.mjs`, `docs/test/changelog-lib.test.ts`, `docs/checks/installation.check.mjs` | content-literals, candidates-sync |
| 생성기 | `src/generators/{components-json,component-css}.mjs` | `scripts/generate.mjs`(파일 8개) | 기존 생성기 6개 + `names.mjs` 도우미 |
| dist | `dist/json/components.json`, `dist/web/poppang-components.css` | 없음 | 기존 6파일(앱 코드가 `PPTokens` · `PPColor` · `ppTokens`로 씀) |
| 원천 · 분석 | `components/{app,web}/{button,chip}.yaml`, `src/model/component.mjs`, `analysis/component-candidates.md` | 없음 | `tokens/app` · `tokens/web`, `src/model/{load,validate}.mjs`, `analysis/candidates.md` |

스펙 예예요(값은 1단계 판정 뒤에 정해져요).

```yaml
kind: ComponentSpec
metadata: { id: button, name: Button, set: web, platforms: [web] }
data:
  schema:
    slots:
      root: { properties: { color: {type: color}, minHeight: {type: dimension}, cornerRadius: {type: dimension}, paddingX: {type: dimension} } }
      label: { properties: { color: {type: color}, fontSize: {type: dimension}, fontWeight: {type: number} } }
    variants:
      variant: { values: { primary: {description: …}, outline: {…}, text: {…} } }
      size: { values: { large: {…}, medium: {…}, small: {…} } }
  definitions:
    base: { disabled: { root: { opacity: 0.4 } }, pressed: { root: { scale: 0.95, opacity: 0.85, duration: 100ms } } }
    variant=primary: { enabled: { root: { color: $color.role.brand-strong }, label: { color: $color.role.surface } } }
```

받는 쪽 웹 코드는 `import '@team-poppang/poppang-design-web/poppang-tokens.css'`와 `'…/poppang-components.css'`를 불러온 뒤 `<Button variant="primary" size="large">`를 써요.

## 결정과 질문

### 결정

이전 차수에서 이어지는 결정은 그 번호 그대로 두고 다시 열지 않아요. 4차 결정은 D-79부터예요.

| 번호 | 결정 | 이유 | 정한 사람 · 날짜 | 반영한 곳 |
| --- | --- | --- | --- | --- |
| D-14 | (1차에서 이어짐) 앱은 iOS 기준 통일, 웹은 다를 수 있음 | 1차 | 사용자 · 2026-11-28 | R1 |
| D-15 | (1차에서 이어짐) 앱 내부 아키텍처는 다루지 않고 앱에 넣는 일은 범위 밖 | 1차 | 사용자 · 2026-11-28 | R21 |
| D-20 | (1차에서 이어짐) 웹 앱(FE)에 넣는 일은 범위 밖 | 1차 | 사용자 · 2026-11-28 | R21 |
| D-21 | (1차에서 이어짐, 순서 바뀜) 차수마다 테크 스펙. 4차 컴포넌트, 5차 MCP · llms · Skill | 사용자가 컴포넌트를 먼저 하기로 했어요 | 사용자 · 2026-11-29 | 범위 |
| D-23 | (1차에서 이어짐) 문서 · MCP는 dist JSON을 공통 데이터로 씀 | 1차 | 사용자 · 2026-11-28 | D-83 |
| D-26 | (1차에서 이어짐) 조직 안 배포, 원천 version 하나를 같이 씀 | 1차 | 사용자 · 2026-11-28 | D-95 |
| D-29 | (1차에서 이어짐) 앱 세트 · 웹 세트 따로, 항목마다 플랫폼 지원을 따로 가짐 | 1차 | 사용자 · 2026-11-28 | D-81, R13 |
| D-30 | (1차에서 이어짐) 값은 AI 후보 표에서 사람이 고른 것만 | 1차 | 사용자 · 2026-11-28 | D-80 |
| D-32 | (1차에서 이어짐) React Native는 앱 세트 | 1차 | 사용자 · 2026-11-29 | R14 |
| D-33 | (2차에서 이어짐) npm workspaces | 2차 | 사용자 · 2026-11-29 | packages/react |
| D-34 | (2차에서 이어짐, 일부 바뀜 → D-88) 정적 자체 셸 | 2차 | 사용자 · 2026-11-29 | D-88 |
| D-35 | (2차에서 이어짐) 셸은 `--pp-*` CSS, Tailwind 안 씀 | 2차. 컴포넌트 CSS도 일반 CSS라 맞아요 | 사용자 · 2026-11-29 | D-84 |
| D-46 | (2차에서 이어짐) 순수 함수 테스트 `docs/test`, 빌드 결과 검사 `docs/checks` | 2차 | 사용자 · 2026-11-29 | 4 · 7단계 |
| D-48 | (2차에서 이어짐) MDX마다 컴포넌트를 import | 2차 | 사용자 · 2026-11-29 | 4단계 |
| D-49 | (2차에서 이어짐) meta.json은 한 번에 최종 순서로 | 2차 | 사용자 · 2026-11-29 | 4단계 |
| D-63 | (3차에서 이어짐) npm 패키지는 workspaces, dist가 정본, 복사본은 git 밖, `exports` 없이 `files`만 | 3차. React 패키지는 D-86에서 `exports`를 둬요 | 메인 · 2026-11-29 | D-86, R9 |
| D-67 | (3차에서 이어짐) Android 컴파일은 push · PR마다 ubuntu, Swift는 로컬과 릴리스 macOS | 3차 | 사용자 · 2026-11-29 | D-94, R16 |
| D-71 | (3차에서 이어짐) 기능을 더하면 minor를 올려요(0.1.0 → 0.2.0 → 0.3.0 → 0.4.0) | 3차 | 메인 · 2026-11-29 | D-95 |
| D-73 | (3차에서 이어짐) 미리 검사 → git 태그 → Maven → npm | 3차 | 사용자 · 2026-11-29 | R17 |
| D-75 | (3차에서 이어짐) 설치 안내는 한 쪽(`get-started/installation`)에 플랫폼 4절 | 3차 | 메인 · 2026-11-29 | D-102 |
| D-78 | (3차에서 이어짐) 받는 쪽 Maven 확인은 최소 Android 앱 `:app:compileDebugKotlin` 종료 코드 0 | 3차 | 사용자 · 2026-11-29 | 8단계 완료 조건 |
| D-77 | (3차에서 이어짐) Tailwind 테마는 seed 방식 | 3차 | 사용자 · 2026-11-29 | 범위 |
| D-79 | 4차 컴포넌트는 Button · Chip 두 개예요 | A Button · Chip: 앱 3개(iOS `PPButtonStyle` · `MainOrangeButton` · `RegisterChip`, AOS `RenewalPrimaryButton` · `RenewalChip`, RN `PopPangSelectableChip`)와 FE(`RefreshButton`)에 후보가 있고, 틀 전체를 8단계 안에서 끝까지 검증해요 / B + Dialog · BottomSheet: 포커스 가두기 · 포털이 필요하고 앱 구현이 SheetKit · M3로 갈라져 8단계를 넘어요 / C 로드맵 5개: 토스트는 어느 앱에도 자체 구현이 없어 후보 표를 만들 수 없어요 | 사용자 · 2026-11-29 (Q1) | 범위 |
| D-80 | 값 출처: `analysis/component-candidates.md`(AI) → 사람 판정 → 스펙 YAML. 머리 "판정 상태: 사용자 승인(날짜)" 줄과 빈 판정 칸이 없는지, 채택 · 수정 행 = 스펙 값을 `component-candidates-sync` 테스트로 봐요 | A 컴포넌트 전용 후보 표: 토큰 후보 표(109행)와 열 구성(슬롯 · 상태)이 달라요 / B 기존 `candidates.md`에 절 추가: 표 형식이 섞여요 / C 스펙에 바로 씀: 1차 D-30과 어긋나요 | 메인 · 2026-11-29 (D-30을 따름, 검토 반영) | R1, R4 |
| D-81 | 스펙은 seed rootage `kind: ComponentSpec` 형식이고 세트별 폴더 `components/app/` · `components/web/`에 둬요. `metadata.set` · `platforms`를 더해요 | A seed 형식 + 세트 폴더: 앱 · 웹 토큰 이름이 대부분 달라 한 파일로 못 써요. `tokens/app` · `tokens/web` 관례와 같아요 / B 한 파일에 세트별 definitions: seed와 구조가 달라져요 / C 자체 형식: "당근 방식 참고" 원칙과 어긋나요 | 메인 · 2026-11-29 (seed를 따름) | R2, R3 |
| D-82 | 색은 `$color.*` 참조만 써요. 토큰에 없는 색은 가장 가까운 토큰에 매핑하고 지금 앱 값은 후보 표 메모에 남겨요. 치수는 토큰 참조나 `Npx`, 불투명도 · 배율은 숫자, 시간은 `Nms` | A 매핑: 원천 토큰과 dist 6파일이 그대로예요. 예: 칩 선택 배경 #FFF3E8 → `$color.role.brand-subtle`(#FFF6ED) / B 토큰 후보 표에 새 색 추가: 정확하지만 생성 파일 · expected가 바뀌어요. 웹 세트에는 간격 토큰이 없어 치수는 값으로 써요 | 사용자 · 2026-11-29 (Q5) | R2, R15 |
| D-83 | 컴포넌트 데이터는 새 `dist/json/components.json`이고 `tokens.json`은 그대로예요 | A 별도 파일: 2차 `tokens.check`와 3차 웹 패키지의 tokens.json 형식이 그대로예요 / B tokens.json에 절 추가: 토큰 83개 검사 · MCP 형식이 바뀌어요 | 메인 · 2026-11-29 | R5 |
| D-84 | 웹 스타일은 스펙에서 생성한 CSS(seed qvism recipe 방식)예요. 클래스 `pp-<id>` · `pp-<id>--<변형>_<값>`이고 `@team-poppang/poppang-design-web`에 넣어요 | A 생성 CSS: 스펙 하나에서 값이 나오고 seed `@seed-design/css`와 같아요 / B Tailwind 클래스: 받는 쪽이 node_modules를 스캔해야 하고 셸은 Tailwind를 안 써요(D-35) / C 인라인 style: `:active` · `:hover`를 못 써요 | 메인 · 2026-11-29 (seed를 따름) | R6, R8 |
| D-85 | 플랫폼 코드: 웹만 패키지에 넣고, 앱 탭은 복사해 쓰는 구현 코드 + 예제예요. 컴파일로 확인해요 | A 플랫폼 패키지 4개에 넣음: 공개 API · 접근성까지 10단계를 넘어요 / B 웹까지 모두 복사 코드: "라이브러리화" 요청과 어긋나요 / C 웹 패키지 + 앱 복사 코드: 미리보기가 쓰는 코드와 배포 코드가 같고 앱 코드는 컴파일로 검증해요. seed 문서에는 앱 코드 탭이 없어 앱 탭은 사용자 답에 따른 우리만의 추가예요 | 사용자 · 2026-11-29 (Q2) | R14 |
| D-86 | React 패키지는 `packages/react` → `@team-poppang/poppang-design-react`예요. tsc로 ESM `lib/`와 `.d.ts`를 만들고 `exports`를 둬요. peer는 `react ^19`, 웹 패키지 `^X.Y.Z`. 문서는 빌드본 대신 vite alias로 `src/`를 읽어요 | A 새 패키지: seed `@seed-design/react`와 같아요 / B docs 안에만: FE가 쓸 수 없어요 / C 웹 패키지에 JS 추가: CSS 패키지에 react peer가 붙어요. 3차 D-63("`exports` 없이")과 달라요: ESM 진입점과 타입을 정확히 가리키려면 `exports`가 필요하고, 3차 D-77(Tailwind 테마가 `exports`를 둠) 선례가 있어요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q7) | R7, R9 |
| D-87 | 문서 렌더링은 seed 구조를 따라요: 예제 파일 `docs/examples/<플랫폼>/<컴포넌트>/<이름>`, `ComponentExample.astro`, `ExamplePreview.tsx` island, `DemoCard.astro`, 정적 탭 + `data-widget` 스크립트, 복사 버튼. 플랫폼 탭은 우리가 더해요 | A seed 구조: 스택(Astro 7 + `@fumadocs/astro`, fumadocs-ui 없음)이 같아요 / B 전부 React island: 셸 JS가 커져요 / C 정적 HTML만: "라이브" 요청과 어긋나요 | 메인 · 2026-11-29 (seed를 따름) | R10, R11, R12 |
| D-88 | 2차 D-34를 "React island는 검색 + 컴포넌트 미리보기(`client:visible`)"로 바꿔요. 탭 · 복사는 island가 아닌 작은 `data-widget` 스크립트예요 | A 바꿈: 웹 라이브는 hydrate가 필요해요(칩 선택 전환) / B SSR만: D-34가 그대로지만 상태가 바뀌는 예제가 동작하지 않아요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q3) | R11 |
| D-89 | 코드 상자 원문은 `import.meta.glob(..., { query: '?raw', eager: true })`로 읽어요(seed remark `doc-gen:file` 대신) | A glob ?raw: MDX 파이프라인 설정을 바꾸지 않고 MDX에 코드 블록을 쓰지 않아요 / B seed 자체 remark 어댑터: `@fumadocs/astro` 설정에 remark를 넣는 방법을 확인 못 했어요 | 메인 · 2026-11-29 | R12 |
| D-90 | 미리보기는 웹 세트 토큰으로 그려요. 앱 세트 값은 사양 표에만 보여요 | A 웹 세트: 사용자 답 "화면은 웹 구현 기준"과 D-29에 맞아요 / B 앱 세트: 웹 컴포넌트가 앱 값을 쓰면 세트가 섞여요 / C 토글: 범위가 커져요 | 사용자 · 2026-11-29 (웹 라이브 답) | R13 |
| D-91 | 웹 Chip도 만들어요. 웹 세트 후보는 앱 칩 구조를 웹 역할 색으로 옮긴 제안이에요 | A 만듦: 미리보기가 웹 구현 기준이라 웹 스펙이 없으면 칩을 그릴 수 없어요 / B 웹 not-planned: 칩 쪽에 미리보기가 없어요. FE에는 선택형 칩이 없고 표시용 배지만 있어요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q4) | R2 |
| D-92 | Props 표는 MDX에 손으로 써요 | A 손으로: 컴포넌트 2개이고 `fumadocs-typescript`가 의존성에 없어요 / B seed 자동 생성(`remarkAutoTypeTable`): 의존성 · remark 설정이 늘어요 | 메인 · 2026-11-29 | R10 |
| D-93 | 이름: React는 접두 없이 `Button` · `Chip`(seed), 앱 코드는 `PopPang` 접두(`PopPangButtonStyle`, `PopPangButton`, `PopPangChip`), 변형은 iOS 이름(`primary` · `outline` · `text`, `large` · `medium` · `small`) | A: iOS DSKit `PPButtonStyle`과 겹치지 않고 RN `PopPang*` 관례와 같아요 / B `PP*`: DSKit `PPButtonStyle.swift:5`와 겹쳐요 / C seed 이름(`brandSolid`): 우리 역할 토큰 이름과 안 맞아요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q6 · Q8) | R7, R14 |
| D-94 | (일부 바뀜 → D-104 · D-105) 앱 코드 검사: Swift는 로컬 `swiftc -typecheck`(PPTokens.swift와 함께)와 릴리스 macOS job, Kotlin은 배포하지 않는 `android/snippets` 모듈을 ubuntu CI에서, RN · 웹은 `tsc --noEmit`(`snippets:check`). RN 타입은 `react-native` 0.86.0 · `react` 19.2.3 devDependency | A 컴파일: 탭 코드가 실제로 빌드돼요 / B 눈 검토만: 값과 API가 틀려도 몰라요. Swift는 ubuntu에서 못 돌아 `snippets:check`에 넣지 않아요(3차 D-67) | 사용자 · 2026-11-29 (승인 때 추천 채택, Q9) | R14, R16 |
| D-95 | 버전 0.5.0(minor), React 패키지는 lockstep에 들어가요. bump-version · release.yml에 `react`를 더해요 | 기능 추가는 minor 관례예요(3차 D-71). 따로 버전을 가지면 D-26과 어긋나요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q7) | R17 |
| D-96 | Compose 코드는 `foundation`(`Box` · `clickable` · `BasicText`)만 쓰고 M3를 쓰지 않아요 | A foundation: 모양을 스펙 값으로만 정해요 / B M3 `Button`: AOS가 쓰지만 기본 색 · 패딩 · ripple을 덮어야 해요 | 메인 · 2026-11-29 | R14 |
| D-97 | Chip은 `<button aria-pressed>`예요(seed는 headless checkbox) | A button: 의존성이 없고 iOS `.isSelected` · RN `accessibilityRole="button"`과 같은 뜻이에요 / B seed checkbox: primitive 패키지가 필요해요 | 메인 · 2026-11-29 | R7 |
| D-98 | 미리보기 예제 모듈은 eager glob 하나로 실어요(seed는 파일마다 lazy chunk + `use()`) | 예제가 6~8개라 chunk 분리 이득이 작고 Suspense SSR을 피해요. 예제가 30개를 넘으면 seed 방식으로 바꿔요 | 메인 · 2026-11-29 | R11 |
| D-99 | STATUS.md에 "컴포넌트" 행(메모 Button · Chip, 앱은 복사 코드)을 더해 ROWS 10개, "npm 패키지" 행 메모에 React 패키지, MCP 메모 "5차" | A 한 행: 컴포넌트별 지원은 쪽 머리(스펙 platforms)에 있어요 / B 컴포넌트마다 행: 늘 때마다 ROWS 테스트를 고쳐요 | 메인 · 2026-11-29 | R18 |
| D-100 | `shiki`를 docs 직접 의존성으로 정확 고정해요(지금 lock 4.6.0). 테마 `github-light` 하나, 언어 swift · kotlin · tsx · bash. Shiki는 React를 그리지 않는 `PlatformCode.astro`에서만 `await`해요 | 지금은 `@astrojs/react` 경유로만 있어요. 사이트에 다크 토글이 없어요. seed 규칙: React를 그리는 `.astro`는 await하지 않아요 | 메인 · 2026-11-29 | R12 |
| D-101 | 컴포넌트마다 한 쪽(`/components/<id>/`)에 가이드(지원 · 사양)와 코드(설치 · 예제 · Props)를 함께 둬요 | A 한 쪽: 컴포넌트가 2개이고 2차 meta.json 구성이 한 섹션이에요 / B seed처럼 두 쪽(`components/<id>` 가이드 + `react/components/<id>` 코드): seed는 React · Lynx 등 코드 플랫폼이 여럿이라 나눴고 우리는 플랫폼 탭으로 한 쪽에 담아요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q11) | R10 |
| D-102 | 설치 안내의 React는 웹 절 아래 `### React 컴포넌트`로 둬요 | 3차 D-75("한 쪽에 플랫폼 4절")를 유지해요. React는 웹 플랫폼의 패키지예요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q12) | R18 |
| D-104 | Swift 검사는 `node scripts/check-snippets.mjs --swift`(macOS)예요. `dist/ios/PPTokens.swift`를 `PopPangDesign` 모듈로 먼저 만들고(`-emit-module`), 컴포넌트마다 registry + 그 컴포넌트 예제를 typecheck해요 | 구현 코드는 앱처럼 `import PopPangDesign`을 해서 PPTokens.swift와 한 번에 넣으면 모듈을 못 찾아요. 예제 파일 이름(`preview.swift`)이 컴포넌트끼리 같아 swiftc가 한 번에 받지 않아요. Swift 5 · 6 모드 모두 종료 코드 0이에요 | 사용자 · 2026-11-29 (Q15) | 5단계 완료 조건, D-94 |
| D-105 | RN 타입 검사용 루트 devDependency는 `react-native` 0.86.0(정확 고정)과 `@types/react`예요. `react`는 고정하지 않아요 | 문서 사이트 `react-dom` 19.3.1이 `react ^19.3.1`을 요구해 19.2.3 고정과 충돌해요. 지금 풀리는 19.3.1은 RN 0.86.0 peer `^19.2.3`을 만족해요 | 메인 · 2026-11-29 | R14, Q9 |
| D-106 | 컴포넌트 쪽 설치 절에 구현 코드 카드(`ComponentInstall.astro`)를 둬요. 앱 3개 탭은 `docs/registry` 파일, 웹 탭은 패키지 설치와 CSS 불러오기예요. 플랫폼 탭은 예제 카드와 같은 group이에요 | 계획에 앱이 복사할 구현 코드를 보여 줄 자리가 없었어요. seed 컴포넌트 쪽 "Manual installation"(소스 펼쳐 보기)과 같은 역할이에요 | 사용자 · 2026-11-29 (Q16) | R10, 5단계 |

### 질문

| 번호 | 질문 | 추천 | 이유 | 답 |
| --- | --- | --- | --- | --- |
| Q1 | 4차 기본 컴포넌트를 몇 개로 시작할까요? | Button · Chip | D-79 | Button · Chip (사용자, 2026-11-29) |
| Q2 | 코드 탭의 SwiftUI · Compose · RN 코드는 무엇으로 할까요? | 웹만 패키지, 앱은 복사 코드 | D-85 | 웹만 패키지, 앱은 복사 코드 (사용자, 2026-11-29) |
| Q3 | 2차 D-34 "React island는 검색 하나"를 "검색 + 컴포넌트 미리보기(`client:visible`)"로 바꿀까요? | 네 | D-88. 라이브 미리보기에는 hydrate가 필요해요 | 네 (승인 때 추천 채택, 사용자 2026-11-29) |
| Q4 | FE에 선택형 칩이 없는데, 웹 Chip을 앱 칩 구조와 웹 역할 색으로 만들어 미리보기에 쓸까요? | 네 | D-91. 미리보기는 웹 구현 기준이에요 | 네 (승인 때 추천 채택, 사용자 2026-11-29) |
| Q5 | 컴포넌트가 쓰는 색이 토큰에 없으면 어떻게 할까요? | 가장 가까운 토큰에 매핑 | D-82 | 가장 가까운 토큰에 매핑 (사용자, 2026-11-29) |
| Q6 | 이름을 React `Button` · `Chip`, 앱 코드 `PopPangButtonStyle`(SwiftUI) · `PopPangButton`(Compose · RN) · `PopPangChip`으로 할까요? | 네 | D-93. iOS DSKit `PPButtonStyle`과 겹치지 않아요 | 네 (승인 때 추천 채택, 사용자 2026-11-29) |
| Q7 | React 패키지를 `@team-poppang/poppang-design-react`로 만들고(`exports` 있음) lockstep 0.5.0으로 배포할까요? | 네 | D-86 · D-95. seed `@seed-design/react`와 같고 3차 관례예요 | 네 (승인 때 추천 채택, 사용자 2026-11-29) |
| Q8 | Button 변형 이름을 iOS 이름(`primary` · `outline` · `text`, `large` · `medium` · `small`)으로 할까요? | 네 | D-93. iOS `PPButtonStyle.swift:7-23` 이름이에요 | 네 (승인 때 추천 채택, 사용자 2026-11-29) |
| Q9 | RN 코드 검사를 위해 PopPang-RN과 같은 `react-native` 0.86.0 · `react` 19.2.3을 devDependency로 넣을까요? | 네 | D-94. 타입 없이는 RN 코드가 컴파일되는지 알 수 없어요 | 네 (승인 때 추천 채택, 사용자 2026-11-29) |
| Q10 | Chip에는 disabled 상태를 두지 않을까요? | 네 | 앱 3개 칩(iOS `RegisterChip`, AOS `RenewalChip`, RN `PopPangSelectableChip`) 어디에도 disabled가 없어 후보 근거가 없어요(D-30) | 네 (승인 때 추천 채택, 사용자 2026-11-29) |
| Q11 | 컴포넌트마다 한 쪽에 가이드와 코드를 함께 둘까요(seed는 두 쪽)? | 네 | D-101 | 네 (승인 때 추천 채택, 사용자 2026-11-29) |
| Q12 | 설치 안내의 React를 웹 절 아래 `### React 컴포넌트`로 둘까요? | 네 | D-102. 설치 쪽 플랫폼 4절을 유지해요 | 네 (승인 때 추천 채택, 사용자 2026-11-29) |
| Q15 | 5단계 Swift 완료 조건 명령이 그대로는 통과할 수 없어요(`import PopPangDesign`, 같은 예제 파일 이름). PPTokens를 모듈로 만들고 컴포넌트별로 typecheck하게 바꿀까요? | 모듈 + 컴포넌트별 | D-104 | 모듈 + 컴포넌트별 (사용자, 2026-11-29) |
| Q16 | 앱이 복사할 구현 코드를 보여 줄 자리가 계획에 없어요. 컴포넌트 쪽 설치 절에 플랫폼 탭으로 보여 줄까요? | 설치 절에 추가 | D-106 | 설치 절에 추가 (사용자, 2026-11-29) |

## 개발 체크리스트

검증 명령: `npm test`(`package.json:15`), `npm run generate`(`:16`), `npm run check`(`:17`), `npm run docs:build`(`:19`), `npm run docs:check [-- <이름>]`(`:20`), `npm run packages:build`(`:21`). 만들 명령: `npm run snippets:check`(5단계, 웹 · RN tsc), `node scripts/check-snippets.mjs --swift`(5단계, 로컬 · 릴리스 macOS, D-104), `ANDROID_HOME=$HOME/Library/Android/sdk ./android/gradlew -p android :snippets:compileReleaseKotlin`(5단계). CI: `gh run watch <id> --exit-status`.

범위 밖 R21은 단계가 없어요. `package-lock.json`은 npm이 고쳐서 3 · 4 · 5단계에서 함께 바뀌어요. 단계는 순서대로 쌓여서 앞 단계를 되돌리면 뒤 단계가 깨질 수 있어요(2 → 3 · 4, 3 → 4). 되돌릴 때는 뒤 단계부터 되돌려요.

### 1. 컴포넌트 후보 표 · 스펙 원천 (R1, R2, R3, R4)

대상: `analysis/component-candidates.md`, `components/app/{button,chip}.yaml`, `components/web/{button,chip}.yaml`, `src/model/component.mjs`, `test/component-spec.test.mjs`, `test/component-candidates-sync.test.mjs`, `test/fixtures/components/`

건드리지 않을 것: `tokens/`, `analysis/candidates.md`, `src/model/{load,validate}.mjs`(import만), 생성기 · dist · docs

완료 조건: `npm test -- component-spec component-candidates-sync` 종료 코드 0, `npm test` 종료 코드 0

눈 확인: 사용자가 후보 표를 보고 판정했고, 머리 "판정 상태: 사용자 승인(YYYY-MM-DD)" 줄이 그 날짜예요

- [x] 검사 먼저: 두 테스트가 실패해요(종료 코드 1, 모듈 · 파일 없음) — 확인: 실패 `npx vitest run component-spec component-candidates-sync` 종료 코드 1(Test Files 2 failed, `src/model/component.mjs` 없음) → 통과 같은 명령 종료 코드 0(14개) (PopPang-DesignSystem `135c41c`)
- [x] 후보 표: 분석 커밋 4개(FE는 토큰 후보 표의 `d5d746d`와 이번 `7e5403e`를 함께)를 머리에 적고, Button · Chip을 앱 · 웹 세트별로 정리해요. 앱 세트 제안은 iOS 기준(D-14)이고 AOS · RN 차이는 메모로 남겨요. 토큰에 없는 색은 가까운 토큰에 매핑해요(D-82). Chip 변형(RN `solid` · `soft`, iOS `added`, AOS `compact`)도 행으로 두고 판정에 맡겨요 — 확인: 후보 80행(앱 Button 22 · 앱 Chip 21 · 웹 Button 22 · 웹 Chip 15, 제외 6), 수정 3행(칩 테두리 #E0E0E0 → `$color.role.divider`, 칩 선택 배경 #FFF3E8 → `$color.role.brand-subtle`, 웹 primary 눌림 = FE hover 색). iOS · AOS · RN · FE 줄 번호를 각 저장소 커밋에서 다시 열어 맞췄어요. `npx vitest run component-candidates-sync` 판정 칸 · 값 대조 3개 종료 코드 0 (PopPang-DesignSystem `135c41c`)
- [x] 판정(사용자 확인 뒤): 후보 표를 사용자에게 보여 판정을 받고 머리에 판정 상태 줄을 적어요(1차 D-30) — 눈 확인: 사용자가 후보 표 요약(수정 · 제외 · 웹 제안)을 보고 "승인"했어요(2026-11-29). 머리 "판정 상태: 사용자 승인(2026-11-29)". 승인 전 `component-candidates-sync`는 판정 상태 줄 1건만 실패(종료 코드 1)였어요 (PopPang-DesignSystem `135c41c`)
- [x] `component.mjs`: YAML 읽기, `$` 참조를 같은 세트에서 풀기, R3 오류 코드 — 확인: `npx vitest run component-spec` 종료 코드 0(10개: 원천 오류 없음, 세트별 platforms, 상태 목록, `$color.role.brand` → #FF7A00, 오류 코드 6개 각각) (PopPang-DesignSystem `135c41c`)
- [x] 스펙 YAML 4개와 sync 테스트(판정 상태 줄, 빈 판정 없음, 채택 · 수정 행 = 스펙 값, 제외 행 없음) — 확인: `npx vitest run component-spec component-candidates-sync` 종료 코드 0(14개), `npm test` 종료 코드 0(86개) (PopPang-DesignSystem `135c41c`)

### 2. 컴포넌트 생성 파일 (R5, R6)

대상: `src/generators/components-json.mjs`, `src/generators/component-css.mjs`, `scripts/generate.mjs`, `test/generator-components.test.mjs`, `test/expected/{components.json,poppang-components.css}`, `test/generate.test.mjs`(파일 8개), `test/helpers/temp-root.mjs`(`components/` 복사), `dist/json/components.json`, `dist/web/poppang-components.css`

건드리지 않을 것: 기존 생성기 · dist 6파일, `components/`(읽기만), `scripts/bump-version.mjs` · `test/bump-version.test.mjs`(6단계)

완료 조건: `npm test -- generator-components generate` 종료 코드 0, `npm run check` 종료 코드 0, `npm test` 종료 코드 0

- [x] 검사 먼저: `generator-components`가 실패해요(종료 코드 1). 목록에 더한 뒤 generate 전에는 `npm run check`가 종료 코드 1이에요 — 확인: 실패 `npx vitest run generator-components generate` 종료 코드 1(생성기 모듈 없음, generate 3건 실패), 생성 파일 두 개를 치운 상태의 `npm run check` 종료 코드 1("dist/json/components.json (없음)") → 통과 같은 명령 종료 코드 0(12개), `npm run check` 종료 코드 0 (PopPang-DesignSystem `9a5a8a2`)
- [x] `components/`가 없으면 컴포넌트 파일 두 개를 만들지 않고 기존 6파일만 만들어요. 그래서 `components/`를 복사하지 않는 `test/bump-version.test.mjs` 사본은 6단계 전까지 그대로 통과해요(6단계에서 사본에 `components/`를 더해요) — 확인: `generate` 테스트 "components/가 없으면 … 토큰 파일 6개만" · "컴포넌트 스펙 검사가 실패하면 … dist를 쓰지 않는다" 통과, `npx vitest run bump-version` 종료 코드 0(5개) (PopPang-DesignSystem `9a5a8a2`)
- [x] JSON: 원천 버전 머리, 컴포넌트 · 세트 · platforms · schema · definitions(참조와 resolved 값) — 확인: `npx vitest run generator-components` 종료 코드 0(expected 대조, 9.9.9 머리, `$color.role.brand` → #FF7A00 · `$color.role.brand-strong` → #BC3A28) (PopPang-DesignSystem `9a5a8a2`)
- [x] CSS: 머리 주석 2줄(원천 버전, 기존 파일과 같은 자리), seed recipe식 클래스 · 상태 selector, 색은 `var(--pp-color-role-*)`, 치수는 px → rem(`css.mjs`와 같은 변환) — 확인: `npx vitest run generator-components` 종료 코드 0(클래스 · 상태 selector, hex 없음, 컴포넌트 안에서 비활성 · 선택 규칙이 눌림 뒤). 알약 반경 9999px는 rem으로 바꾸지 않고 px 그대로 둬요 (PopPang-DesignSystem `9a5a8a2`)
- [x] `temp-root.mjs`가 `components/`도 복사해요. `npm run generate` 뒤 파일 8개를 확인해요 — 확인: `npm run generate` 종료 코드 0("만듦" 8줄), `npm test` 종료 코드 0(96개) (PopPang-DesignSystem `9a5a8a2`)

### 3. React 패키지 · 웹 패키지 CSS (R7, R8, R9)

대상: `packages/react/{package.json,tsconfig.json,.gitignore,src/Button.tsx,src/Chip.tsx,src/index.ts}`, `scripts/prepare-packages.mjs`, `test/packages.test.mjs`, `test/react-components.test.mjs`, `package-lock.json`

건드리지 않을 것: dist(읽기만), docs, `bump-version.mjs` · `release.yml`, version 0.4.0 그대로

완료 조건: `npm run packages:build` 종료 코드 0, `npm test -- packages react-components` 종료 코드 0, `npm test` 종료 코드 0

- [x] 검사 먼저: 두 테스트가 실패해요(종료 코드 1, `packages/react` 없음) — 확인: 실패 `npx vitest run packages react-components` 종료 코드 1(4개 실패 · 5개 건너뜀, `packages/react/package.json` 없음) → 통과 같은 명령 종료 코드 0(11개) (PopPang-DesignSystem `9db01aa`)
- [x] `package.json`: 이름(D-86), version = 루트, `type: module`, `exports` · `types`, `files: ["lib"]`, `sideEffects: false`, peer `react ^19` · 웹 패키지 `^0.4.0`, `publishConfig` · `repository`(3차와 같게) — 확인: `npx vitest run packages` 종료 코드 0("네 패키지의 이름 · 버전 …" · "React 패키지는 ESM lib/와 타입을 exports로 …" 포함)(`exports['.']` = types · default, peer `react ^19` · 웹 `^0.4.0`). devDependency는 `typescript ^5.9.3` · `@types/react ^19.2.0` (PopPang-DesignSystem `9db01aa`)
- [x] Button · Chip: hook 없음, `type="button"`, 클래스 조합, Chip `aria-pressed`, Button `disabled`, props JSDoc — 확인: `npx vitest run react-components` 종료 코드 0(5개: 기본 마크업 `<button type="button" class="pp-button pp-button--variant_primary pp-button--size_large">`, className 뒤에 붙임, `disabled=""`, `fullWidth` → `width:100%`, Chip `aria-pressed="true"/"false"`). Chip props에서 `disabled`를 뺐어요(Q10) (PopPang-DesignSystem `9db01aa`)
- [x] `prepare-packages.mjs`: react `tsc`, 웹 패키지에 `poppang-components.css` 복사. `--out`도 지원해요 — 확인: `npm run packages:build` 종료 코드 0("패키지 4개를 packages에 채웠어요", `packages/react/lib` 6파일), `git status`에 lib · 복사본이 안 나와요(.gitignore) (PopPang-DesignSystem `9db01aa`)
- [x] 테스트: `renderToStaticMarkup`으로 클래스 · aria를 보고, pack 목록 · 버전 같음을 확인해요 — 확인: `react-components`는 `--out` 임시 폴더에 빌드한 `lib/index.js`를 불러 그려요. `packages`는 pack 목록(React에 `src/` 없음 · 웹 3파일)과 CSS 복사본 = dist를 봐요. `npm test` 종료 코드 0(102개), 브랜치 실행 packages 46245994998 · docs 46245994908 `gh run watch --exit-status` 종료 코드 0 (PopPang-DesignSystem `9db01aa`)

### 4. 문서 렌더링 틀 · 컴포넌트 쪽 (R10, R11, R12, R13)

대상: `docs/src/components/example/{DemoCard.astro,ComponentExample.astro,ExamplePreview.tsx,PlatformCode.astro,CopyButton.astro,widgets.ts}`, `docs/src/components/components/{ComponentSpecBlock.astro,ComponentPlatforms.astro}`, `docs/lib/{examples.ts,components.ts}`, `docs/examples/web/{button,chip}/*.tsx`, `docs/content/components/{button,chip}.mdx`, `docs/content/meta.json`, `docs/package.json`(shiki), `docs/astro.config.mjs`(alias), `docs/tsconfig.json`(paths), `docs/test/{examples-lib,components-lib}.test.ts`, `docs/checks/components.check.mjs`, `package-lock.json`

건드리지 않을 것: 셸(`SiteHeader` · `Sidebar` · `global.css`), 다른 MDX, `InstallSnippet.astro`, 앱 예제 · registry

완료 조건: `npm test -- examples-lib components-lib content-literals` 종료 코드 0, `npm run docs:build` 종료 코드 0, `npm run docs:check -- components shell` 종료 코드 0

눈 확인: `npm run docs:dev`의 `/components/button/`에서 미리보기가 그려지고, 미리보기/코드 탭과 웹 탭 복사가 되고, `/components/chip/`에서 칩을 누르면 선택이 바뀌어요

- [x] 검사 먼저: `components.check`가 실패해요(종료 코드 1, 쪽 없음) — 확인: 실패 `npm run docs:check -- components` 종료 코드 1("빌드 결과가 없어요: docs/out/components/button/index.html"), `npx vitest run examples-lib components-lib` 종료 코드 1(`docs/lib` 모듈 없음) → 통과 `npm run docs:check -- components shell` 종료 코드 0(13개) (PopPang-DesignSystem `384bbc0`)
- [x] `ComponentExample`(frontmatter await 없음, 없는 이름이면 throw, 미리보기 CSS `dist/web/poppang-components.css` import) · `ExamplePreview`(eager glob, `inert`) · `DemoCard` · `PlatformCode`(Shiki await, `data-widget` 탭 · 복사, localStorage 맞춤) — 확인: `npm run docs:build` 종료 코드 0(12쪽). 눈 확인: `docs:dev`를 헤드리스 Chrome으로 열어 `/components/button/` 미리보기가 그려지고, "코드" 탭을 누르면 미리보기 패널이 숨고 코드 카드가 보이고, 복사 버튼이 예제 원문을 클립보드에 쓰고 "복사됨"으로 바뀌는 것을 봤어요 (PopPang-DesignSystem `384bbc0`)
- [x] `ComponentSpecBlock` · `ComponentPlatforms`가 `components.json`을 읽어요 — 확인: `npx vitest run components-lib` 종료 코드 0(행 수 Button 앱 21 · 웹 22, Chip 앱 16 · 웹 15, `$color.role.brand` → #FF7A00), `components.check` "사양 표 행 수 …" · "지원 플랫폼 네 개" 통과 (PopPang-DesignSystem `384bbc0`)
- [x] 웹 예제(컴포넌트마다 preview · 변형 · 크기 또는 상태), MDX 2쪽(Props 표는 손으로, D-92), meta.json에 최종 순서로 "컴포넌트" 묶음(D-49) — 확인: 웹 예제 Button 4개(preview · variants · sizes · disabled) · Chip 2개(preview · group), `npx vitest run content-literals` 종료 코드 0. 눈 확인: `/components/chip/`에서 hydrate 뒤 "패션"을 누르면 `aria-pressed` true, 이미 고른 "디저트"를 누르면 false로 바뀌었어요. 사이드바에 "컴포넌트" 묶음(Button · Chip)이 기초 다음에 보여요 (PopPang-DesignSystem `384bbc0`)
- [x] 검사 내용: 쪽마다 island 수 = 예제 수, SSR HTML에 `pp-button` · `pp-chip`, 코드 탭 수 = 예제 파일 수, `class="shiki"`, `data-widget="copy"`, 사양 표 행 수 = definitions — 확인: `npm run docs:check` 종료 코드 0(25개), `npm test` 종료 코드 0(110개), 브랜치 실행 docs 46246725714 · packages 46246725723 `gh run watch --exit-status` 종료 코드 0. 복사 버튼 수는 인라인된 widget 스크립트 안의 선택자 문자열까지 세어 처음에 틀렸고, `<button …data-widget="copy"`만 세도록 고쳤어요 (PopPang-DesignSystem `384bbc0`)

### 5. 앱 코드(SwiftUI · Compose · RN) · 컴파일 확인 (R14, R15, R16)

대상: `docs/registry/{ios,android,react-native}/*`, `docs/examples/{ios,android,react-native}/{button,chip}/*`, `android/settings.gradle.kts`, `android/snippets/build.gradle.kts`, `scripts/check-snippets.mjs`, 루트 `package.json`(스크립트 `snippets:check`, devDependency `react-native` 0.86.0 · `@types/react`, D-105), `package-lock.json`, `test/snippets.test.mjs`, `.github/workflows/packages.yml`. 설치 절 구현 코드(D-106): `docs/src/components/example/{ComponentInstall.astro,PlatformCode.astro,ComponentExample.astro}`, `docs/lib/examples.ts`, `docs/content/components/{button,chip}.mdx`, `docs/checks/components.check.mjs`, `docs/test/examples-lib.test.ts`

건드리지 않을 것: `android/tokens/` · 배포 설정, 설치 카드 밖의 `docs/src` · MDX, `packages/react`, `release.yml`

완료 조건: `npm run snippets:check` 종료 코드 0, `node scripts/check-snippets.mjs --swift` 종료 코드 0(D-104, Q15), 위 `gradlew … :snippets:compileReleaseKotlin` 종료 코드 0, `ANDROID_HOME=… ./android/gradlew -p android :tokens:publishReleasePublicationToLocalRepository` 종료 코드 0(snippets를 넣어도 배포 모듈이 그대로인지), `npm test -- snippets` 종료 코드 0, `npm run docs:build && npm run docs:check -- components` 종료 코드 0, 브랜치 packages 실행 `gh run watch <id> --exit-status` 종료 코드 0

- [x] 검사 먼저: `snippets` 테스트가 실패해요(앱 세트 platforms에 맞는 파일이 없음, 종료 코드 1) — 확인: 실패 `npx vitest run snippets` 종료 코드 1(5개 실패, `docs/registry` 없음) → 통과 같은 명령 종료 코드 0(5개). 검사가 빈 통과가 아닌지 예제에 타입 오류를 일부러 넣어 `snippets:check`(웹 · RN) · `--swift`가 TS2322 · Swift 타입 오류로 실패하는 것을 보고 되돌렸어요 (PopPang-DesignSystem `c0ed38c`)
- [x] Swift: `PopPangButtonStyle` · `PopPangChip`(PPTokens 사용, 글꼴은 `PPTokens.FontWeight.postScriptName`) + 예제 struct(이름 고유) — 확인: 계획의 한 번 typecheck 명령은 종료 코드 1("filename \"preview.swift\" used twice", 그리고 `import PopPangDesign`). Q15 답으로 `node scripts/check-snippets.mjs --swift` 종료 코드 0(모듈 · button · chip 통과), Swift 6 모드 typecheck도 종료 코드 0 (PopPang-DesignSystem `c0ed38c`)
- [x] Compose: `foundation`만 쓰는 `PopPangButton` · `PopPangChip`(D-96), `fontFamily` 인자, `:snippets` 모듈(compose 플러그인, `project(":tokens")`, 배포 안 함) — 확인: `ANDROID_HOME=$HOME/Library/Android/sdk ./android/gradlew -p android :tokens:publishReleasePublicationToLocalRepository :snippets:compileReleaseKotlin` 종료 코드 0, 로컬 저장소에는 `poppang-design-android`만 있어요. 같은 이름 예제 파일이 `PreviewKt` 클래스로 겹쳐 처음에 실패했고, 예제를 컴포넌트별 패키지(`com.poppang.design.examples.button`)로 나눴어요 (PopPang-DesignSystem `af2ff8e`)
- [x] RN: `PopPangButton` · `PopPangChip`(`ppTokens`, `StyleSheet.create`), tsc용 tsconfig — 확인: `npm run snippets:check` 종료 코드 0("web: tsc 통과", "react-native: tsc 통과"). tsconfig는 스크립트가 임시 폴더에 만들고, 예제의 `./PopPangButton`은 `rootDirs`로 registry를 봐요 (PopPang-DesignSystem `af2ff8e`)
- [x] `snippets` 테스트: 플랫폼 파일 = 스펙 platforms, hex 없음, 숫자 리터럴 ⊆ 앱 세트 스펙 값 — 확인: `npx vitest run snippets` 종료 코드 0(5개). Kotlin `56.dp` · `0.95f`도 숫자로 세요 (PopPang-DesignSystem `af2ff8e`)
- [x] `packages.yml` verify에 `snippets:check`(tsc만)와 `:snippets` 컴파일을 더해요 — 확인: 브랜치 실행 packages 46248365090 · 46249922715 `gh run watch --exit-status` 종료 코드 0("snippets check (web · RN tsc) success", "android snippets compile success") (PopPang-DesignSystem `c0ed38c`)
- [x] 설치 절 구현 코드(D-106, Q16): `ComponentInstall`이 앱 3개 registry 파일과 웹 설치 탭을 그려요 — 확인: `npm run docs:build` 종료 코드 0, `npm run docs:check` 종료 코드 0(27개, "설치 절에 앱 3개 구현 코드와 웹 설치 탭이 있어요" 포함), `npm test` 종료 코드 0(116개), 브랜치 docs 46249922662 종료 코드 0. 눈 확인: dev 서버 `/components/button/` 설치 카드에서 SwiftUI를 누르면 `PopPangButtonStyle.swift` 원문이 보이고 같은 쪽 예제 카드도 SwiftUI 탭으로 바뀌었어요 (PopPang-DesignSystem `c0ed38c`)

### 6. 버전 · 릴리스에 React 패키지 더하기 (R17)

대상: `scripts/bump-version.mjs`, `test/bump-version.test.mjs`(PKGS + react, DIST 8개, 사본에 `components/`), `.github/workflows/release.yml`

건드리지 않을 것: 버전 값(0.4.0 그대로), `packages.yml`, secret, 원격 태그

완료 조건: `npm test -- bump-version` 종료 코드 0, `node -e "require('yaml').parse(require('fs').readFileSync('.github/workflows/release.yml','utf8'))"` 종료 코드 0, `npm test` 종료 코드 0

- [x] 검사 먼저: 9.9.9 테스트에서 `packages/react` version · 웹 peer가 그대로라 실패해요(종료 코드 1) — 확인: 실패 `npx vitest run bump-version` 종료 코드 1("react: expected '0.4.0' to be '9.9.9'") → 통과 같은 명령 종료 코드 0(5개) (PopPang-DesignSystem `c254f00`)
- [x] `bump-version.mjs`: `PACKAGES`에 `react`, react의 웹 peer 범위 `^X.Y.Z` — 확인: `npx vitest run bump-version` 종료 코드 0(사본에서 9.9.9: 패키지 4개 version, Tailwind 테마 · React 웹 peer `^9.9.9`(package.json · lock), dist 8파일 = expected), `npm test` 종료 코드 0(116개). peer는 기존 코드(웹 peer가 있는 패키지는 모두 고침)가 그대로 처리해요 (PopPang-DesignSystem `c254f00`)
- [x] `release.yml`: dry-run · publish 루프에 `react`, swift job에 앱 Swift typecheck — 확인: `node -e "require('yaml').parse(…release.yml…)"` 종료 코드 0, `npm run packages:build && npm publish --dry-run -w packages/react` 종료 코드 0(lib 6파일 + package.json), node_modules 없는 사본에서 `node scripts/check-snippets.mjs --swift` 종료 코드 0, 브랜치 실행 docs 46250648591 · packages 46250648603 종료 코드 0. 실제 swift job은 main 릴리스(8단계)에서 돌아요 (PopPang-DesignSystem `c254f00`)

### 7. 설치 안내 · CHANGELOG · STATUS · README (R18)

대상: `docs/content/get-started/installation.mdx`, `docs/src/components/install/InstallSnippet.astro`(`react-install` · `react-use`), `docs/checks/installation.check.mjs`(패키지 6개 · 변경 기록 0.5.0~0.1.0), `docs/test/changelog-lib.test.ts`(0.5.0~0.1.0), `CHANGELOG.md`(0.5.0), `STATUS.md`, `test/docs-tables.test.mjs`, `docs/lib/status.ts`, `README.md`

건드리지 않을 것: 컴포넌트 쪽 · 렌더링 틀, 패키지 · 워크플로

완료 조건: `npm test` 종료 코드 0(`docs-tables` · `status-lib` · `changelog-lib` · content-literals 포함), `npm run docs:build` 종료 코드 0, `npm run docs:check -- installation rules-status` 종료 코드 0

눈 확인: `/get-started/installation/` 웹 절 아래 "React 컴포넌트", `/platforms/`에 "컴포넌트" 행이 보여요

- [x] 검사 먼저: `installation.check`에 React 좌표 · 0.5.0 검사를 더하면 실패해요(종료 코드 1) — 확인: 실패 `npm run docs:check -- installation rules-status` 종료 코드 1(installation 3개), `npx vitest run changelog-lib status-lib docs-tables` 종료 코드 1(3개) → 통과 같은 명령 종료 코드 0(5개 · 13개) (PopPang-DesignSystem `405fe01`)
- [x] React 절: 설치 명령, CSS 두 개 불러오기, `<Button>` 예(D-102) — 확인: `installation.check` "React 컴포넌트는 웹 절 아래 h3이에요" 통과(`### 4. React 컴포넌트`, 기존 번호 매긴 절과 같은 모양). 눈 확인: dev 서버 `/get-started/installation/` 웹 절 아래 "4. React 컴포넌트"와 코드 두 개가 보이고 오른쪽 목차에도 있어요 (PopPang-DesignSystem `405fe01`)
- [x] STATUS "컴포넌트" 행(iOS · Android · RN · 웹 ready, 메모 Button · Chip · 앱은 복사 코드), "npm 패키지" 행 메모에 React, ROWS 10, MCP 메모 5차(D-99) — 확인: `npm test` 종료 코드 0(116개, docs-tables · status-lib · changelog-lib · content-literals 포함), `npm run docs:check` 종료 코드 0(28개). 눈 확인: `/platforms/` 끝 행이 "컴포넌트 ready ×4 … || MCP not-ready ×4 5차"예요. 플랫폼 표 칸 수를 36으로 고정한 `rules-status.check`가 40칸에서 실패해 고쳤어요 (PopPang-DesignSystem `405fe01`)
- [x] README 로드맵(4차 컴포넌트, 5차 MCP), 컴포넌트 · 앱 코드 검사 명령 — 확인: `npx vitest run readme-docs docs-tables` 통과(`npm test` 종료 코드 0에 포함), README에 `snippets:check` · `--swift` · `:snippets:compileReleaseKotlin` 명령과 로드맵 4차 `v0.5.0`부터 · 5차 MCP · 6차 이후 컴포넌트 더하기, 브랜치 실행 docs 46251202057 · packages 46251202106 종료 코드 0 (PopPang-DesignSystem `405fe01`)

### 8. 합치기 · 0.5.0 배포 · 받는 쪽 확인: 사용자 확인 뒤 (R19, R20)

대상: PR · main 합치기, `release.yml` 실행(dry_run 뒤 실제), scratchpad 임시 npm · SPM · Gradle 프로젝트. 안내가 틀리면 `installation.mdx` 문구만 고쳐요

건드리지 않을 것: 앱 저장소 4개(D-15 · D-20), 패키지 · 워크플로(고칠 것이 생기면 다음 patch)

완료 조건: `npm test && npm run check && npm run packages:build && npm run snippets:check && npm run docs:build && npm run docs:check` 종료 코드 0, 릴리스 run `gh run watch <id> --exit-status` 종료 코드 0, `npm view @team-poppang/poppang-design-react@0.5.0 version --registry=https://npm.pkg.github.com` 종료 코드 0(다른 npm 3개도), 임시 npm 프로젝트에서 `node -e` SSR 마크업에 `pp-button`이 있어 종료 코드 0, 임시 SPM `swift package resolve` 종료 코드 0, Maven 최소 Android 앱 `:app:compileDebugKotlin` 종료 코드 0(3차 D-78)

눈 확인: 공개 사이트 `/components/button/` · `/components/chip/`에서 미리보기와 코드 탭이 보이고, 머리가 "원천 버전 0.5.0"이에요

- [x] 검사 먼저: 배포 전 `npm view …react@0.5.0`이 종료 코드 0이 아니에요 — 확인: 배포 전 `npm view` 종료 코드 1이었지만 `.npmrc` 인증 줄 없이 돌아 "없는 버전"을 제대로 본 것이 아니에요(실패 먼저 확인 안 함). 배포 뒤 같은 인증으로 없는 버전 `…react@0.6.0`은 E404 종료 코드 1, `gh api /orgs/team-PopPang/packages/npm/poppang-design-react/versions` 버전 목록은 0.5.0 하나예요 (PopPang-DesignSystem `c6089e6`, 태그 `v0.5.0`)
- [x] PR → main(merge commit), main의 packages · docs 실행 통과 — 확인: 합치기 전 `npm test && npm run check && npm run packages:build && npm run snippets:check && npm run docs:build && npm run docs:check` 종료 코드 0, PR #4 checks 통과, merge commit `e463985`, main 실행 packages 46252788715 · docs 46252788712 `gh run watch --exit-status` 종료 코드 0 (PopPang-DesignSystem `c6089e6`, 태그 `v0.5.0`)
- [x] 사용자 확인 뒤 `bump=minor`로 `dry_run=true`, 이어서 `dry_run=false`(0.5.0) — 확인: 사용자 "승인하고머지배포". 드라이런 46252987008 종료 코드 0(swift job "app swift snippets typecheck" 첫 실행 success), 실제 46253262473 종료 코드 0(commit · tag · push, maven publish, npm publish 4개, docs redeploy success), `[REL] 0.5.0` `c6089e6`, 태그 `v0.5.0`, docs 46253594869(workflow_dispatch) 종료 코드 0 (PopPang-DesignSystem `c6089e6`, 태그 `v0.5.0`)
- [x] 임시 프로젝트 확인(npm 4개 · SPM · Maven 최소 앱)과 공개 사이트 눈 확인 — 확인: `.npmrc` + `npm view` 패키지 4개 0.5.0, 임시 npm 프로젝트 `npm install`(4개 0.5.0 · react 19) 종료 코드 0, `node` SSR 마크업 `<button type="button" class="pp-button pp-button--variant_outline …">` · Chip `aria-pressed="true"` 종료 코드 0, 웹 패키지 `poppang-components.css` 머리 "원천 버전 0.5.0", RN `ppTokens.sourceVersion` 0.5.0. 임시 SPM(`exact: "0.5.0"`) `swift package resolve` 종료 코드 0(4.5초). Maven 최소 Android 앱 `:app:compileDebugKotlin` 종료 코드 0(`poppang-design-android:0.5.0`, compose-bom 2025.12.01). 이 앱은 AOS처럼 `gpr.user` · `gpr.key` Gradle 속성으로만 인증해서 환경 변수만으로는 처음에 받지 못했어요. 눈 확인: 공개 사이트 `/components/button/`에서 머리 "원천 버전 0.5.0", 미리보기, 코드 탭 SwiftUI 예제, 설치 카드 구현 코드가 보이고, `/components/chip/`에서 "뷰티"를 누르면 선택이 켜졌어요 (PopPang-DesignSystem `c6089e6`, 태그 `v0.5.0`)

## 근거 1. PopPang-DesignSystem (main `7b783d2`, 태그 v0.4.0, 2026-11-29)

메인이 직접 열고 실행해 확인했어요.


- 저장소 구조: 원천 `tokens/app`(collections · color · dimension · font-family · font-size · font-weight · radius YAML) · `tokens/web`(collections · color · font-family · radius), 후보 표 `analysis/candidates.md`(토큰 후보 109행, 판정 채택 · 수정 · 제외, 원천과 같아야 함 `npm test -- candidates-sync`, 분석한 코드 커밋을 머리에 적음), 모델 `src/model/{load,validate}.mjs`(Rootage 형식 `kind: Tokens`, `metadata.platforms`), 생성기 `src/generators/{css,json,kotlin,names,react-native,swift,tailwind}.mjs`, `scripts/{generate,check,prepare-packages,bump-version}.mjs`, dist 6파일.
- 패키지(3차): `Package.swift`(SPM `PopPangDesign`, path `dist/ios`), `android/`(tokens 모듈, srcDir `dist/android`, compose ui-graphics · ui-unit api), `packages/web`(`poppang-tokens.css` · `tokens.json`), `packages/tailwind4-theme`(`index.css`), `packages/react-native`(tsc → `lib/tokens.js` · `.d.ts`). lockstep 버전 0.4.0, 릴리스는 `release.yml` Run workflow + `scripts/bump-version.mjs`(dist · `test/expected` 버전 줄까지 고침).
- 문서 사이트 `docs/`(npm workspace): `docs/package.json` dependencies `@astrojs/react ^7.1.9`, `@fumadocs/astro 0.3.0`, `astro 7.4.13`, `fumadocs-core 16.19.7`, `react ^19.2.0`, `react-dom ^19.2.0`(devDependencies `@types/mdx` · `@types/react` · `@types/react-dom`). `astro.config.mjs`: `integrations: [react(), fumadocs({ collections: { docs: { dir: 'content' } } })]`, base `/poppang-design`, `trailingSlash: 'always'`, `outDir ./out`, `vite.server.fs.allow ['..']`.
- shiki 4.6.0이 node_modules에 있음(`npm ls shiki`: `@astrojs/react` → `@astrojs/internal-helpers` 경유, `@fumadocs/astro`도 씀). 문서 사이트가 직접 의존하지는 않음.
- 지금 React island는 검색 하나(`docs/src/components/shell/SiteHeader.astro:10` `<SearchDialog client:idle …/>`). 나머지 컴포넌트는 정적 `.astro`: `components/tokens/{ColorSwatchGrid,PlatformStatusTable,SameNameCompare,TokenPreview,TokenTable,TypeSpecimen}.astro`, `components/install/{InstallSnippet,ChangelogList}.astro`. `InstallSnippet.astro`는 `<figure><figcaption>제목</figcaption><pre><code>` 정적 코드 상자(하이라이트 없음, 복사 버튼 없음).
- 셸 CSS `docs/src/styles/global.css`는 `--pp-*` 변수로 칠함(Tailwind 안 씀, D-35). `.docs-article code` 스타일 있음.
- 문서 쪽 9 + 설치 안내 · 변경 기록(meta.json 순서: index, 기초(color · typography · spacing · radius · tokens), 규칙과 지원(unification · platforms · installation · changelog)). STATUS.md 9행 × 4열(플랫폼 쪽이 빌드 때 읽음, `test/docs-tables.test.mjs`가 행 이름 9개 · 상태 5개 검사).
- 테스트: 루트 `npm test`(vitest) 72개, 빌드 결과 검사 `npm run docs:check`(15개, `docs/checks/*.check.mjs`), content-literals(MDX에 hex · px 금지).
- CI: `docs.yml`(push · PR · workflow_dispatch, main이면 공개 저장소 Pages 배포), `packages.yml`(push · PR 검사), `release.yml`(Run workflow).

## 근거 2. seed-design 컴포넌트 문서 · 스펙 (dev `1de4a04`, 2026-11-29)

gp-research-app(sonnet)이 scratchpad 사본을 읽기만 해서 조사했어요.


1. 기준: seed-design (daangn/seed-design) 커밋 `1de4a04`, 조사 경로는 요청하신 scratchpad 사본. 조사한 파일은 모두 읽기만 했다.

핵심 요약
- 이 저장소의 문서 사이트 스택이 우리와 같다. Astro 7과 `@fumadocs/astro`를 쓰고 `fumadocs-ui`는 쓰지 않는다. React island로 hydrate하는 것은 예제 미리보기이고, 코드 상자는 정적이다.
- seed의 문서에는 SwiftUI · Compose · React Native 코드 탭이 없다. 코드 탭은 React 코드(`react/`)와 Lynx 코드(`lynx/`) 정도만 있다. Lynx는 모바일 앱이 아니라 별도 React 계열 런타임이다.

### 주제 1. 라이브 예제와 코드 상자

항목 | 내용 | 근거
---|---|---
MDX 사용법 | `<ComponentExample name="react/action-button/preview">` 안에 ` ```json doc-gen:file ` 블록(`file`, `codeblock: true`)을 넣는다. 예제 하나마다 이 형태가 한 번 나온다 | `docs/content/react/components/action-button.mdx:7-14`
예제 파일 | `docs/examples/react/<컴포넌트>/<변형>.tsx`, 파일마다 `export default` 함수 컴포넌트. 미리보기는 `preview.tsx` | `docs/examples/react/action-button/preview.tsx:1-5`
예제 import 경로 | `seed-design/*`는 `docs/registry/react/*`로 매핑된다. 사용자가 복사하는 레지스트리 snippet이 예제의 import 원천이다 | `docs/tsconfig.json:20`, `docs/registry/react/ui/action-button.tsx`
코드 상자가 소스를 읽는 방식 | `?raw` import가 아니다. remark 단계에서 `fumadocs-docgen`의 `fileGenerator()`가 `doc-gen:file` JSON 블록을 실제 파일 내용의 코드 블록으로 바꾼다 | `docs/lib/satteri/remark-doc-gen.ts:20-46`, `docs/lib/content/satteri-options.ts:~84`
doc-gen 어댑터 | 공식 `remarkDocGen`은 Satteri 파이프라인에 못 넣어서, generator 계약만 유지한 자체 어댑터를 쓴다 | `docs/lib/satteri/remark-doc-gen.ts:11-16`
하이라이트 | Shiki를 빌드 때 실행한다(`rehypeCodeOptions`). 테마는 `github-light` / `github-dark`, `lazy: true`, 언어는 ts, js, html, tsx, mdx, yaml | `docs/lib/content/satteri-options.ts:110-121`
하이라이트(MDX 밖 코드) | `highlightCode`가 `codeToHtml`로 같은 테마를 쓰고 `defaultColor: false`로 `--shiki-light` / `--shiki-dark` 변수를 낸다. 레지스트리 snippet과 설치 명령에 쓴다 | `docs/src/mdx/highlight.ts:6-20`
카드와 탭 UI | `DemoCard.astro`가 "미리보기 / 코드" 두 탭을 그린다. 슬롯은 `preview`, `legend`, default(코드 panel)이고 코드 panel에는 빌드 때 Shiki로 만든 HTML이 들어온다. 코드가 없으면(`hasCode` false) 탭 없이 미리보기만 보인다 | `docs/src/mdx/DemoCard.astro:1-70`
탭 동작 | 탭은 React가 아니라 정적 마크업과 `data-widget="tabs"` widget(`document` 이벤트 위임)이다. 탭 id는 `rehypeWidgetMarkers`가 문서 안 순번(`t0`, `t1`…)으로 붙인다 | `docs/src/mdx/widgets.ts:1-20`, `docs/lib/satteri/rehype-widget-markers.ts:56,90`
복사 버튼 | `CopyButton.astro`는 `data-widget="copy"` 버튼이고 아이콘은 SVG 문자열이다. 동작은 widget이다 | `docs/src/mdx/CopyButton.astro:15-24`
다중 탭 코드 상자 | 코드 탭 묶음(`CodeBlockTabs`)은 `remarkCodeTab`·`remarkNpm`이 만든 노드를 그대로 그린다. 같은 group의 탭 선택을 localStorage `seed-tabs-sync:<group>`에 저장한다. 설치 명령 npm/pnpm/yarn/bun 탭이 쓴다 | `docs/src/mdx/CodeBlockTabs.astro:1-30`, `docs/src/mdx/ChipTabsRoot.astro:12-15`
hydrate 방식 | island 경계는 미리보기 하나뿐이다. `ExamplePreview`를 `client:visible={{ rootMargin: "300px" }}`로 hydrate하고, 카드 · 탭 · 코드 panel은 island 밖 정적 HTML이다 | `docs/src/mdx/islands/ComponentExample.astro:5-6,37`
SSR 선렌더 | island도 서버에서 완성 HTML로 선렌더한다. hydrate 전에는 `inert` 래퍼(`data-example-gate`)로 클릭을 막고, hydrate commit 뒤 `useLayoutEffect`가 `inert`를 지운다 | `docs/src/mdx/islands/ComponentExample.astro:9-11,36`, `docs/src/mdx/islands/ExamplePreview.tsx:30-32`
예제 모듈 로딩 | `import.meta.glob(["/examples/react/**/*.tsx", "/examples/breeze/**/*.tsx"])` 하나에서 목록을 만든다. 모듈 수준 promise cache와 React 19 `use()`로 읽고, 예제는 파일마다 chunk다 | `docs/src/mdx/islands/example-modules.ts:18-42`
없는 예제 이름 | `hasExample(name)`이 거짓이면 빌드 오류를 던진다 | `docs/src/mdx/islands/ComponentExample.astro:29-31`
미리보기 래퍼 | `not-prose leading-[normal] w-full flex flex-col justify-center items-center bg-bg-layer-default`에 `--seed-font-family`를 적용한다. 카드 안 미리보기 틀은 `flex min-h-80 items-center justify-center p-x5` | `docs/src/mdx/islands/ExamplePreview.tsx:48-52`, `docs/src/mdx/DemoCard.astro:27-31`
렌더 결정성 규칙 | React를 그리는 `.astro`는 frontmatter에서 `await`하지 않는다. `useId` 접두사 순서가 바뀌어 빌드가 비결정적이 되기 때문이다 | `docs/AGENTS.md`「렌더링과 hydration」, `ComponentExample.astro:7`
`client:*` 위치 규칙 | MDX 원문에는 쓰지 않고 `src/mdx/islands/*.astro` wrapper에서만 쓴다. `client:load`는 셸 island만 쓴다 | `docs/AGENTS.md`「렌더링과 hydration」
MDX 컴포넌트 등록부 | 모든 MDX 컴포넌트는 `src/mdx/components.ts` 한 곳에 등록하고 island / widget / static 3분류 규칙이 파일 머리에 있다 | `docs/src/mdx/components.ts:1-29`
문서 CSS | 문서 전역에 `@import "@seed-design/css/all.layered.css"`를 쓰고, cascade layer 순서는 `<head>` 맨 앞 inline 선언(`BaseHead.astro`)이 정한다 | `docs/src/styles/global.css:6`, `docs/AGENTS.md`「`src/styles/global.css`」
Lynx 예제 | `LynxComponentExample`은 별도 island이고 `client:visible={{ rootMargin: "200px" }}`다. 예제를 Lynx 빌드(rspeedy)로 따로 만든다 | `docs/src/mdx/islands/LynxComponentExample.astro:39`, `docs/package.json:12`

### 주제 2. 컴포넌트 MDX 구성과 Props 표

항목 | 내용 | 근거
---|---|---
문서가 두 벌 | 디자인 가이드 `content/components/<name>.mdx`(Anatomy, Properties, Guidelines, Specification)와 코드 문서 `content/react/components/<name>.mdx`(설치, Props, 예제)로 나뉜다 | `docs/content/components/action-button.mdx`, `docs/content/react/components/action-button.mdx`
코드 문서 순서 | frontmatter(`title`, `description`) → `<AvailableSince packages=…>` → preview 예제 → `## Installation`(`package-install`, `<ManualInstallation name>`) → `## Props` → `## Examples`(`### 변형` 아래 예제들) | `docs/content/react/components/action-button.mdx:1-36`
가이드 문서 순서 | `## Anatomy` → `## Properties`(Size · Layout · Variant · State · Width) → `## Guidelines`(Do/Dont 이미지 · 표) → `## Action Button vs. Chip` → `## 더 알아보기` → `## Specification` | `docs/content/components/action-button.mdx` (h2: Anatomy, Properties, Guidelines, vs. Chip, 더 알아보기, Specification)
가이드 이미지 | `<FigmaImage id="2:28270" alt=…>`로 Figma 노드를 빌드 때 PNG(scale 2)로 받는다 | `docs/content/components/action-button.mdx:9-12`, `docs/lib/content/satteri-options.ts:~100`
접근성 섹션 | action-button 문서에는 별도 접근성 `##`이 없다. Icon Only에 접근성 레이블을 권장하는 문장만 있다 | `docs/content/components/action-button.mdx` (Layout 절), `packages/rootage/components/action-button.yaml:~92`
Props 표 | 타입에서 자동 생성한다. `<react-type-table path="./registry/react/ui/action-button.tsx" name="ActionButtonProps" />`를 쓴다 | `docs/content/react/components/action-button.mdx:25`
Props 표 생성기 | `remarkAutoTypeTable`(`@fumadocs/satteri`)에 `filteredTypeTableGenerator`(`fumadocs-typescript` 기반)를 연결한다. DOM 속성과 Lynx 공통 속성은 표에서 뺀다. 결과는 `TypeTable.astro`(`TypeTable` 등록)가 그린다 | `docs/lib/content/satteri-options.ts:88-95`, `docs/components/type-table/generator.ts:1-25`, `docs/src/mdx/components.ts:129`
Props 설명 원천 | `ActionButtonProps`의 JSDoc(`@default` 포함)이 표 설명이 된다 | `packages/react/src/components/ActionButton/ActionButton.tsx:26-40`
버전 표기 | 새 컴포넌트 문서는 frontmatter 바로 뒤에 `<AvailableSince />`를 넣는다 | `docs/AGENTS.md`「MDX 작성」
예제 수(action-button) | `examples/react/action-button`은 14개(preview 포함), MDX의 `<ComponentExample>`도 14개다 | `ls`, `grep -c`

### 주제 3. 컴포넌트 스펙(rootage)과 CSS 생성

항목 | 내용 | 근거
---|---|---
스펙 위치 | `packages/rootage/components/*.yaml`. 토큰 정의도 같은 폴더에 `color.yaml`, `dimension.yaml` 등으로 있다 | `packages/rootage/components/action-button.yaml`, `packages/rootage/` 목록
최상위 | `kind: ComponentSpec`, `metadata.{id,name}`, `data.schema`, `data.definitions` | `action-button.yaml:2-7`
schema.slots | 슬롯 7개: root, label, icon, prefixIcon, suffixIcon, progressCircle. 슬롯마다 속성(color, strokeColor, strokeWidth, minHeight, minWidth, cornerRadius, gap, paddingX/Y, scaleScope 등)과 타입(color, dimension, duration, cubicBezier, number, enum)을 선언한다 | `action-button.yaml:8-76`
schema.variants | `variant`(brandSolid, neutralSolid, neutralWeak, criticalSolid, neutralOutline, brandOutline, ghost), `size`(xsmall, small, medium, large), `layout`(withText, iconOnly). 값마다 `description`이 있고 문서 Specification 표에 쓰인다 | `action-button.yaml:77-108`
definitions 키 | `base`, `variant=brandSolid`처럼 `변형=값` 조합 키 아래에 상태(enabled, pressed, disabled, loading)별로 슬롯 · 속성 값을 둔다 | `action-button.yaml:109-150`
토큰 참조 | `$color.bg.brand-solid`, `$duration.color-transition`, `$timing-function.easing`, `$font-weight.bold`처럼 `$카테고리.이름` 문자열 | `action-button.yaml:112-125`
스펙에서 CSS까지 | `rootage.config.ts`의 `component-spec` 생성이 `src/vars/`를 만든다. recipe가 `@seed-design/rootage-artifacts/components/action-button` spec과 `vars/component`의 `actionButton`을 import해 `vars.<variant>.<state>.<slot>.<prop>`로 참조한다. `bun qvism:generate`가 `packages/css/recipes/`를 만든다 | `packages/qvism-preset/rootage.config.ts:6-10`, `packages/qvism-preset/src/recipes/action-button.ts:1-12`, `packages/qvism-preset/AGENTS.md`
recipe 정의 | `defineRecipe({ name:"action-button", base:{…}, variants:{variant:{…}} })`. 슬롯이 둘 이상이면 `defineSlotRecipe`(클래스 `.seed-{name}__{slot}`) | `action-button.ts:14-68`, `packages/qvism-preset/AGENTS.md`「구조와 토큰」
CSS 산출물 | 컴포넌트마다 `.css`, `.d.ts`, `.layered.css`, `.mjs`, `.layered.mjs`. 클래스는 `.seed-action-button` | `packages/css/recipes/action-button.css:1`, `packages/css/recipes/` 목록
상태 selector | `engaged`(hover 환경 `:hover`, 터치 환경 `:is(:active,[data-active])`), `active`, `disabled`, `focusVisible`, `loading`을 `pseudo()`로 조합한다 | `packages/qvism-preset/AGENTS.md`「Interactive 상태」, `action-button.ts:6,58-64`
React의 CSS 사용 | `@seed-design/react`의 `ActionButton`이 `actionButton` recipe를 import해 class를 만들고 `Primitive`, `useScaleFeedback`, `useStyleProps`와 합친다 | `packages/react/src/components/ActionButton/ActionButton.tsx:1-16`
문서용 래퍼 | 사용자 복사용 snippet은 `registry/react/ui/action-button.tsx`다. `SeedActionButton`을 감싸 `loading`일 때 `LoadingIndicator`를 넣는다 | `docs/registry/react/ui/action-button.tsx:1-30`
스펙의 문서 표시 | `<ComponentSpecBlock id="action-button" />`가 `getRootage().componentSpecEntities[id]`를 읽어 변형별 표를 그린다 | `docs/components/component-spec-block.tsx:1-50`, `docs/content/components/action-button.mdx:254`
Lynx 쪽 | recipe가 별도다: `packages/lynx-qvism-preset/src/recipes/`. 웹 recipe를 바꾸면 Lynx도 따로 확인한다 | `packages/qvism-preset/AGENTS.md`「검증」

### 주제 4. "기본" 컴포넌트와 문서 위치

항목 | 내용 | 근거
---|---|---
"기본 컴포넌트" 분류 | 저장소에 이런 분류는 없다. `action-button` description에만 "기본 인터랙션 컴포넌트"라는 표현이 있다. 문서 목록은 `components/` 아래 평평하게 나열된다 | `docs/content/react/components/action-button.mdx:3`, `docs/content/components/meta.json`
action-button | 가이드 `content/components/action-button.mdx`, 코드 `content/react/components/action-button.mdx`, Lynx `content/lynx/components/action-button.mdx`, 예제 14개(preview 포함) | `ls`, `git ls-files`
chip | 가이드와 코드 문서가 있고 예제는 12개다 | `docs/content/react/components/chip.mdx`, `docs/examples/react/chip/`
snackbar | 가이드와 코드 문서가 있고 예제는 6개다(avoid-overlap, critical, pause-on-interaction, positive, preview, strategy). seed에 "toast"라는 이름은 없고 snackbar다 | `docs/examples/react/snackbar/`, `docs/content/react/components/snackbar.mdx:1-4`
bottom-sheet | 가이드와 코드 문서가 있고 예제는 14개다 | `docs/content/react/components/bottom-sheet.mdx`, `docs/examples/react/bottom-sheet/`
dialog | 가이드와 코드 문서가 있고 예제는 13개다(`alert-dialog`은 별도 문서) | `docs/content/react/components/dialog.mdx`, `docs/examples/react/dialog/`
예제 수 확인 방식 | `ls examples/react/<name> \| wc -l`과 MDX의 `<ComponentExample` 개수를 셌고, 5개 컴포넌트 모두 두 값이 같다 | 직접 계산

### 주제 5. 플랫폼별(iOS · Android) 코드와 캡처

항목 | 내용 | 근거
---|---|---
SwiftUI · Compose · Kotlin · Swift 코드 | 없음. `docs/src`, `docs/lib`, `docs/components`, `docs/content`에서 swift, kotlin 문자열 검색 결과가 0건이다 | `grep -rIl -i "swift\|kotlin" src lib components content`
iOS · Android 캡처 | 없음. 가이드 이미지는 Figma 노드를 받은 `FigmaImage`이고 플랫폼별 캡처가 아니다 | `docs/content/components/action-button.mdx`
플랫폼 구분의 실체 | 코드 문서가 `content/react/`, `content/lynx/`, `content/breeze/`로 나뉜다. iOS · Android는 상태 표의 열 이름으로만 나온다 | `ls docs/content`, `docs/lib/platform-status.ts:8-14`

### 주제 6. 플랫폼 지원 상태 표시

항목 | 내용 | 근거
---|---|---
플랫폼 열 | Figma, React, Lynx, iOS, Android 5개 | `docs/lib/platform-status.ts:8-14`
상태 값 | `ready`(Done), `in-progress`(In Progress), `not-ready`(Not Ready), `deprecated`, `not-planned` | `docs/lib/platform-status.ts:19-25`
데이터 원천 | Sanity CMS. `prepare:sanity-snapshot`이 `.cache/build-data/sanity.json`을 만들고, render는 module로만 읽는다(스냅숏이 없으면 빈 목록). 스냅숏에 조회 시각을 넣지 않는다 | `docs/lib/component-status.ts:1-33`, `docs/package.json:7`
Progress Board 페이지 | `content/components/progress-board.mdx`의 `<ProgressBoardTable />`. 비고 tooltip이 필요해 `client:visible` React island다 | `docs/content/components/progress-board.mdx`, `docs/src/mdx/islands/ProgressBoardTable.astro`
상태 배지 | `BadgeRoot variant="weak"`에 tone을 준다. ready는 positive, in-progress는 warning, 나머지는 neutral이다. 비고가 있으면 `HelpBubbleTooltipTrigger` 아이콘 | `docs/components/progress-board-table.tsx:15-36`
컴포넌트 문서 머리 | `PlatformStatusTable`이 Done(`ready`)인 플랫폼만 체크 아이콘과 링크로 보인다. `components/` 섹션에서만 쓰고, id는 frontmatter `componentIds` 또는 URL 마지막 슬러그다 | `docs/components/platform-status-table.tsx:1-4`, `docs/src/content/source.ts:285-289`, `docs/src/layouts/DocsArticle.astro:67`

### 우리와 이름이 다른 개념

seed 이름 | 우리 이름 | 근거
---|---|---
`ComponentExample` | 확인 못 함 | `docs/src/mdx/islands/ComponentExample.astro`
`doc-gen:file` 블록 | 확인 못 함 | `docs/lib/satteri/remark-doc-gen.ts`
rootage `ComponentSpec` yaml | 확인 못 함 | `packages/rootage/components/action-button.yaml`
qvism recipe(`seed-*` 클래스) | 확인 못 함. 우리 토큰은 `--pp-*`라고 들었다 | `packages/qvism-preset/src/recipes/action-button.ts`
registry snippet(`seed-design/ui/*`) | 확인 못 함 | `docs/tsconfig.json:20`
snackbar | 토스트(추정) | `docs/content/react/components/snackbar.mdx`
Progress Board | 확인 못 함 | `docs/content/components/progress-board.mdx`
brand · neutral · critical 같은 `$color.*` 토큰 | `--pp-*` CSS 변수 | `action-button.yaml:112-125`

### 확인 못 함

- `docs/AGENTS.md`의 "S3 변형 A / B2", `PLAN`, `DESIGN 핵심 결정 9 ③`이 가리키는 문서는 이 저장소에서 찾지 않았다. 변형 A를 쓴다는 것만 `ComponentExample.astro`로 확인했다.
- "미리보기 / 코드" 탭에서 코드 panel이 `<pre>`를 복사 버튼에 어떻게 연결하는지(`HighlightedCodeCard.astro`)는 읽지 않았다. 복사 버튼 마크업만 확인했다.
- `rehypeWidgetMarkers`가 탭 · 코드 카드에 붙이는 속성의 전체 목록은 읽지 않았다.
- 예제 파일이 `@seed-design/react` 스타일을 어떻게 받는지는 `global.css`의 `all.layered.css` import까지만 확인했다. island가 CSS를 따로 싣는지는 확인 못 함.
- iOS · Android 상태의 실제 값(Sanity 데이터)은 이 저장소에 없다. 스냅숏이 빌드 때 생성되기 때문이다.
- 이 저장소 밖(iOS · Android 구현 저장소)의 코드가 문서에서 링크되는지는 확인 못 함. `ProgressBoardTable`의 `url` 필드로 링크는 걸 수 있다.
- action-button의 사이즈별 CSS 값은 rootage yaml의 `definitions` 나머지(줄 200~466)를 읽지 않았다.

### 지시문으로 보이는 문장

없음. `AGENTS.md`의 "하지 않는다 / 쓰지 않는다" 규칙은 이 저장소 작업자용 규칙이라 그대로 보고만 했다.

## 근거 3. PopPang-iOS 컴포넌트 (origin/main `36c5d09`, 2026-11-29)

gp-research-app(sonnet)이 조사했어요.


### 기준
- 저장소: `/Users/kimdonghyeon/develop/PopPang/PopPang-iOS`, `origin/main` 36c5d09
- DSKit 위치: `Projects/Shared/DSKit/Sources/`(아래 경로는 이 아래). 모두 SwiftUI다. UIKit은 `UIFont.scdream`과 `UINavigationBar`/`UITabBar` 확장뿐이다.
- `Legacy/V0`, `V1`, `V2` 폴더에 옛 복사본이 있다. 현행은 `Projects/` 아래만 봤다.
- 색 hex는 `Support/UIConstants.swift:10-59`에서 가져왔다. 앱에는 `PPColor`(역할 이름, `Token/PPColor.swift`)와 옛 팔레트 이름(`mainOrange` 등)이 함께 있다.
- 기준 문서 `Docs/architecture/design-system.md`는 "Figma 같은 디자인 원본이 없다"고 쓴다. 그래서 토큰 값은 2026-10-09 기준 화면 코드에서 많이 쓰는 값으로 정했다.
- 토스트/스낵바는 `Projects`에서 `toast|snackbar` 검색 결과가 없다. 컴포넌트가 없는 것으로 보인다.

### 컴포넌트

#### 버튼 1: `PPButtonStyle` (신 기준, `Component/Button/PPButtonStyle.swift`)
| 항목 | 내용 | 근거 |
|---|---|---|
| 형태 | SwiftUI `ButtonStyle` | PPButtonStyle.swift:5 |
| variant | `primary`(브랜드 배경) / `outline`(흰 배경 + 브랜드 1pt 테두리) / `text`(배경 없음, 글자만) | :7-14, :68-73 |
| size | large 높이 56, 글자 body2(14pt); medium 44, body2; small 32, body4(12pt) | :17-44 |
| 글자 | 굵기 `.bold` 고정, lineHeight 1, letterSpacing 0 | :62 |
| 색 | primary: 배경 `PPColor.brand`(#FF7A00), 글자 `textOnBrand`(#F1F1F1). outline/text: 글자 `brand`, outline 배경 `background`(#FFFFFF) | :79-97, PPColor.swift:8,21,24 |
| 패딩/반경 | 좌우 `PPSpacing.s20`(20), text는 0. 반경 `PPRadius.small`(5) | :64,:67, PPSpacing.swift:11,22 |
| 너비 | `fillsWidth` 기본 true(가로 꽉 참) | :53,:65 |
| disabled | 불투명도 0.4 (`@Environment(\.isEnabled)`) | :46,:75 |
| pressed | scale 0.95, opacity 0.85, easeInOut 0.1초 | PressableButtonStyle.swift:16-18 |
| 아이콘 | 없음 | 확인 못 함 |
| 공개 API | `PPButtonStyle(_ kind, size: = .large, fillsWidth: = true)` | :53 |
| 단축 | `.ppPrimary`, `.ppOutline`, `.ppText`(medium, fillsWidth false), `.pp(_:size:fillsWidth:)` | :100-117 |
| 사용 예 | `Button("다음") {}.buttonStyle(.ppPrimary)` | :3, DSKitCatalogView.swift:142 |
| 사용처 | DSKit 데모 카탈로그만 확인(`Demo/Sources/DSKitCatalogView.swift:131-159, 352`). feature 사용은 검색 결과 없음 | git grep |

#### 버튼 2: `MainOrangeButton` (feature 전반, `Component/Button/MainOrangeButton.swift`)
| 항목 | 내용 | 근거 |
|---|---|---|
| 형태 | SwiftUI `View` | :4 |
| 공개 API | `MainOrangeButton(buttonTitle:textFont: = .scdream(.bold,14), textLineHeightPt:, textLetterSpacingPt: = 0, textColor: = .mainWhite, buttonColor: = .mainOrange, isReversed: = false, height: = 56, action:)` | :15-25 |
| 모양 | 높이 56, 가로 꽉 참, 반경 5. `isReversed`면 `subWhite` 배경에 `mainOrange` 1pt 테두리, 글자 `buttonColor` | :47-55 |
| 눌림 | `PressableButtonStyle` | :57 |
| disabled | 별도 처리 확인 못 함 | |
| 사용처 | AuthFeature, Onboarding, PopupDetail, Profile, Review, Maintenance 등 | git grep `MainOrangeButton(` |
| 사용 예 | `MainOrangeButton(buttonTitle: "다음") {}` | DSKitCatalogView.swift:165 |

#### 버튼 3: 그 외 버튼
| 항목 | 내용 | 근거 |
|---|---|---|
| `SocialLoginButton` | `(type: .kakao/.apple/.google, size: 20, cornerRadius: 15, action:)`. 높이 52, 글자 medium 15, 아이콘 20. 카카오 배경 #FEE500(글자 #3D1D1C), 애플 배경 #1B1B1B(글자 #FFFFFF), 구글 배경 #FFFFFF + 테두리 #000000 0.5pt | SocialLoginButton.swift:4-104, UIConstants.swift:10-11,19,26 |
| `IconButton` | `(image: = "Bell", systemImage: = false, imageSize: = 20, action:)`. padding 10, 반경 6, `PressableButtonStyle` | IconButton.swift:9-41 |
| `PressableButtonStyle` | 눌림 효과만 | PressableButtonStyle.swift:4 |

#### 칩/태그 (`PopupCategoryTag`, `Component/Tag/PopupCategoryTag.swift`)
| 항목 | 내용 | 근거 |
|---|---|---|
| 공개 API | `PopupCategoryTag(text:)`. 변형 없음 | :6 |
| 모양 | 글자 regular 11pt, 행간 15.4pt, 색 `subOrange`(#DE5C00). 배경 `subOrange2`(#FFF6ED). 패딩 세로 5, 가로 10. 반경 10 | :12-21, UIConstants.swift:14-15 |
| 상태 | 없음 | |
| 사용 예 | `PopupCategoryTag(text: tag)` | PopupDetailFeatureView.swift:286 |
| 접근성 | 없음 | |

#### 칩 변형: `RegisterChip` (AuthFeatureV2, `Projects/Features/AuthFeatureV2/Sources/Presentation/RegisterComponents.swift:21-60`)
| 항목 | 내용 | 근거 |
|---|---|---|
| 형태 | SwiftUI, internal(DSKit 아님) | :21 |
| 공개 API | `RegisterChip(text:style:action:)` | :31-33 |
| 모양 | 캡슐, 높이 39, 좌우 15, 칩 간격 8. 글자 14pt | RegisterComponents.swift:22-24, :38-41 |
| `normal` | 배경 #FFFFFF, 테두리 `registerChipBorder`(#E0E0E0) 1pt, light, 글자 #333333 | :23, :38-39, :55 |
| `selected` | 배경 `registerChipSelected`(#FFF3E8), 테두리 #FF7A00, extraBold, 글자 #FF7A00 | :25, :56 |
| `added` | selected와 같고 테두리가 #FFF3E8(눈에 안 띔) | :27, :57 |
| 눌림 | `PressableButtonStyle` | :49 |
| 접근성 | selected일 때만 `.accessibilityAddTraits(.isSelected)` | :50 |

#### 칩형 필터 버튼 (`SortButton`, `RegionButton`)
| 항목 | 내용 | 근거 |
|---|---|---|
| `SortButton` | `(selectedOption: Binding<SortOption>, action:)`. 글자 light 10pt #777777, chevron.down 10pt. 패딩 세로 8, 가로 10, minWidth 80. 반경 17, 테두리 #EEEEEE 1pt, 배경 #FFFFFF | SortButton.swift:9-41 |
| `SortOption` | `newest` / `closingSoon` / `mostFavorited` / `mostViewed`(최신순/마감순/찜순/조회순) | :45-62 |
| `RegionButton` | `(text:action:)`. SortButton과 같고 minWidth만 60 | RegionButton.swift:7-35 |
| 같은 목적의 변형 | `MapSortButton`, `MapRegionButton`(MapFeatureV1). 3번 참고 | |

#### 토스트/스낵바
| 항목 | 내용 | 근거 |
|---|---|---|
| 존재 | 확인 못 함 (`git grep -i toast\|snackbar origin/main -- Projects`에 DSKit 컴포넌트 없음) | |

#### 바텀시트
| 항목 | 내용 | 근거 |
|---|---|---|
| `ppBottomSheetStyle()` | SheetKit 시트에 흰 배경(`PPColor.background`), 위쪽 모서리 반경 30 | Sheet/PPBottomSheetStyle.swift:8-17 |
| `ppSystemSheetStyle()` | SwiftUI `.sheet`의 `presentationBackground`를 `PPColor.background`로 고정(iOS 26 리퀴드 글래스 회피) | PPSystemSheetStyle.swift:8-10 |
| 시트 내용 예 | `SortButtonSheet`: 제목 bold 17, 닫기 `xmark` bold 17, 행 높이 40, 라디오 15x15, 글자 regular 15 | SortButton.swift:66-110 |
| `RegionButtonSheet` | 제네릭, 행 높이 46, 구분선 1.5 #CCCCCC, 제목 bold 17, 버튼 글자 regular 12 | RegionButton.swift:39-92 |

#### 다이얼로그/팝업
| 항목 | 내용 | 근거 |
|---|---|---|
| `CustomPopupView` | `(title:content:isCenter: = false, onDismiss:)`. 딤 `black 0.4`. 카드 배경 #F1F1F1(`mainWhite`), 반경 16, 패딩 상 30/좌우 20/하 20, 바깥 좌우 30. 제목 bold 17, 본문 regular 14(위 간격 20). 단일 버튼 "확인": medium 15, 글자 #F1F1F1, 배경 #333333, 반경 10, `padding()` 기본값 | Popup/CustomPopupView.swift:9-59 |
| `AdCustomPopupView` | `(imageURL:title:content:onDismiss:onDontShowToday:)`. 이미지 높이 300, 위쪽 모서리 12, 카드 반경 16 배경 #F1F1F1, 제목 bold 17, 본문 regular 14. 버튼 2개: bold 14, 높이 60(왼쪽 #333333, 오른쪽 #FF7A00) | AdCustomPopupView.swift:8-79 |
| 시스템 alert | Legacy V0에서 `.alert`을 직접 씀. 현행 `Projects`에서는 확인 못 함 | git grep |

#### 텍스트필드
| 항목 | 내용 | 근거 |
|---|---|---|
| `RoundedTextField` | `(placeholder:text:validationState: = .none, focus: = nil)`. 높이 48, 글자 medium 12, 플레이스홀더 #AAAAAA, 가로 패딩 16, 테두리 0.8pt. 상태색: none/checking #CCCCCC, success #006813, 오류(duplicate/invalidSpace/tooShort) #DD0000. 상태 아이콘 `Success`/`Fail` 15x15 | TextField/RoundedTextField.swift:31-76 |
| 반경 불일치 | `.cornerRadius(5)`(클립)와 테두리 `RoundedRectangle(cornerRadius: 8)`가 서로 다름 | :71-73 |
| `SearchTextField` | `(placeholder:text:)`. 높이 45, medium 11, 배경 #F8F8F8, 반경 5, 오른쪽 `Search` 아이콘 17 #777777, 플레이스홀더 regular 11 #777777 | SearchTextField.swift:12-46 |
| `MapSearchTextField` | 높이 45, medium 12, 가로 패딩 10, 반경 3, 배경 기본 `subWhite`, 아이콘 17 #AAAAAA | MapSearchTextField.swift:5-57 |
| `KeywordTextField` | `(placeholder:text:)`. 높이 48, medium 12, 가로 패딩 12, 아래 구분선 1pt #F3F4F6 | KeywordTextField.swift:7-33 |

#### 탭바 (`PopPangTabBar`, `PopPangTabView`, `Component/TabBar/PopPangTabBar.swift`)
| 항목 | 내용 | 근거 |
|---|---|---|
| 스타일 | `PopPangTabBarStyle`: `.system`(시스템 TabView, iOS 27 SDK에서 Liquid Glass) / `.classic`(직접 그림) | :4-9 |
| API | `PopPangTabView(selection:tabs:style:title:image:content:)`, `PopPangTabBar(tabs:selection:title:image:onReselect:)` | :37-44, :102-108 |
| 치수 | 높이 49(safe area 제외), 아이콘 25, 윗변 위 그림자 8pt(투명→검정 7%) | :13-20, :128-132 |
| 배경 | #FFFFFF | :124 |
| 선택 | 아이콘·글자 `PPColor.tabSelected` #A3172B, 글자 bold 10 | PPColor.swift:39, :159-160 |
| 비선택 | 아이콘은 에셋 원색(피그마 #9A9A9A), 글자 light 10, `Color(uiColor: .gray)` | :149, :159-160 |
| 접근성 | `.accessibilityAddTraits(.isSelected)` | :168 |
| 같은 탭 재선택 | 0.5초 가드 | :99, :141 |

#### 네비게이션 헤더 (`Component/Navigation/CustomNavigationBar.swift`)
| 항목 | 내용 | 근거 |
|---|---|---|
| `CustomNavigationBar` | `(hPadding: = 15, topPadding: = 10, height: = 55, content:)`. 탭 루트 화면용 | :15-19 |
| `ModalNavigationHeader` | `(title:showsSeparator: = false, onBack:, trailing:)`. 높이 44, 제목 medium 17 #333333, 배경 #FFFFFF, 선택적 `Divider` | :41-86 |
| push 화면용 | `ppBackNavigationBar(...)`는 `.navigationTitle` 인라인 + 시스템 바. tint #000000, `showsSeparator`로 배경·구분선 전환 | :109-128, :215, :230 |
| 뒤로가기 | `backButton` 이미지 18x18 template #000000, 터치 영역 32x44 | :164-179 |

#### 기타
| 컴포넌트 | 내용 | 근거 |
|---|---|---|
| `SegmentedControlView` | 밑줄 탭식. `(segments:views:background:foreground:height: = 4,font: = medium 12)`. 기본 색 `gray.opacity(0.3)`/`.blue`, 바탕 줄 #EEEEEE 높이 2, 탭 세로 패딩 10. `UIPageViewController` 연동 | View/SegmentedControlView.swift:13-58 |
| `DetailSegmentedControlView` | 모양 확인 못 함(읽지 않음) | |
| `DropDownView` | 기본 maxWidth 180, 반경 15, 항목 글자 medium 15, 가로 패딩 15 | Button/DropDownView.swift:24-39, :81 |
| `PPSkeletonBlock`, `ppSkeletonShimmer()` | 색 `PPColor.divider`, "동작 줄이기" 시 정지 | design-system.md:25 |
| `CustomCalendar`, `ShadowDivider`, `GridView`, `CategoryFlowLayout`, `SearchFlowLayout` | 파일만 확인, 값은 읽지 않음 | |

#### 토큰
| 항목 | 내용 | 근거 |
|---|---|---|
| 글자 | `PPTextStyle`: display 26(extraBold), title1 20/title2 18/title3 17(bold), body1 15/body2 14(medium), body3 13/body4 12(regular), caption1 11(regular), caption2 10(light), caption3 9(regular). 행간 1.4배, 자간 0.02배 | PPTextStyle.swift:7-79 |
| 폰트 | S-CoreDream(`UIFont.SCDream`). 굵기 extraBold/bold/medium/regular/light | PPTextStyle.swift:60-72 |
| 여백 | 4, 5, 8, 10, 12, 15, 20, 24, `screenHorizontal` 15 | PPSpacing.swift:6-16 |
| 반경 | small 5, medium 10, large 16, 알약은 `Capsule()` | PPSpacing.swift:20-27 |
| 색 | `brand` #FF7A00, `brandSubtle` #FFF6ED, `textPrimary` #333333, `textStrong` #000000, `textSecondary` #777777, `textTertiary` #AAAAAA, `textOnBrand` #F1F1F1, `background` #FFFFFF, `backgroundSecondary` #F8F8F8, `border` #CCCCCC, `divider` #EEEEEE, `error` #DD0000, `success` #006813, `tabSelected` #A3172B | design-system.md:36-49 |
| 팔레트 | `mainOrange` #FF7A00, `subOrange` #DE5C00, `subOrange2` #FFF6ED, `categoryOrange` #FFF4EA, `mainWhite` #F1F1F1, `mainGray` #777777, `mainGray2` #AAAAAA, `mainGray3` #CCCCCC, `mainGray4` #F8F8F8, `mainGray5` #EEEEEE | UIConstants.swift:12-35 |

### 우리와 이름이 다른 개념 / 변형 차이
| 그 앱 이름 | 우리 이름 후보 | 근거 |
|---|---|---|
| `PPButtonStyle.Kind.primary/outline/text` | Button variant primary/outline/ghost(text) | PPButtonStyle.swift:7-14 |
| `PPButtonStyle.Size.large/medium/small` | Button size lg/md/sm | :17-23 |
| `MainOrangeButton(isReversed:)` | outline 버튼(구형) | MainOrangeButton.swift:22 |
| `PopupCategoryTag` | Tag / Chip(읽기 전용) | PopupCategoryTag.swift:3 |
| `RegisterChip.Style.normal/selected/added` | Chip default/selected/added(눌러서 바꾸는 칩) | RegisterComponents.swift:22-29 |
| `SortButton`, `RegionButton` | Dropdown trigger / Filter chip | SortButton.swift:3, RegionButton.swift:3 |
| `CustomPopupView`, `AdCustomPopupView` | Dialog / Alert, Modal(이미지형) | Popup/ |
| `ppBottomSheetStyle` | Bottom sheet 스타일(SheetKit 기반) | PPBottomSheetStyle.swift:8 |
| `CustomNavigationBar`, `ModalNavigationHeader`, `ppBackNavigationBar` | Header(루트), Modal header, Back header | CustomNavigationBar.swift |
| `PopPangTabBar` | Tab bar(`classic`) | PopPangTabBar.swift:91 |
| `SegmentedControlView` | Tabs(밑줄형) | SegmentedControlView.swift:3 |

같은 컴포넌트가 여러 곳에 흩어진 경우
- **버튼**: `PPButtonStyle`(반경 5)과 `MainOrangeButton`(반경 5)은 모양이 같다. `CustomPopupView` 확인 버튼은 반경 10, 배경 #333333, `padding()` 기본값으로 따로 그린다. `AdCustomPopupView` 버튼은 높이 60 블록형이다. `SocialLoginButton`은 높이 52, 반경 15다.
- **정렬/지역 버튼**: DSKit `SortButton`, `RegionButton`은 알약(반경 17, 테두리 #EEEEEE)이다. `MapRegionButton`(글자 regular 12 #000000, 80x45, 왼쪽 모서리만 반경 3, 테두리 없음)과 `MapSortButton`(`SortButton`과 같은 값이고 `.buttonStyle(.plain)`)은 MapFeatureV1에 따로 있다(`MapFeatureComponents.swift:9-65`). MapFeatureV2에도 `MapFeatureComponents.swift`가 있으나 읽지 않았다.
- **칩**: `PopupCategoryTag`(#FFF6ED 배경, #DE5C00 글자, 반경 10)와 `RegisterChip`(캡슐, #FFF3E8 배경, #FF7A00 글자)은 같은 주황 칩이지만 값이 다르다.
- **텍스트필드**: 높이가 48(Rounded/Keyword)과 45(Search/MapSearch)로 나뉘고, 반경이 5, 8, 3이 섞여 있다.
- **다이얼로그 카드 배경**: 카드 배경이 `mainWhite`(#F1F1F1)다. `PPColor.background`(#FFFFFF)가 아니다.

### 확인 못 함 / 자료끼리 다른 곳
- 토스트·스낵바: 확인 못 함(앱에 없는 것으로 보임).
- `.alert`(시스템 알럿)의 현행 `Projects` 사용: 확인 못 함.
- `DetailSegmentedControlView`, `CustomCalendar`, `PPSkeleton`, MapFeatureV2 컴포넌트(접근성 `accessibilityLabel` 등 10건 있음)의 세부 값: 읽지 않음.
- 접근성: DSKit에서는 `PopPangTabBar`(`.isSelected` 1건)만 확인했다. `accessibilityLabel`은 DSKit 컴포넌트에서 확인 못 함. 아이콘 전용 `IconButton`, 뒤로가기 버튼에는 라벨이 없다. `accessibilityIdentifier`는 시트 닫기 버튼(`home_sheet_close_button` 등) 등에 있다. feature 쪽에서는 `RegisterChip`, AuthFeatureV2, MapFeatureV2 등에서 접근성 modifier가 쓰인 것만 카운트로 확인했다(git grep -c, 내용은 안 읽음).
- 자료끼리 다른 곳:
  - 색 `mainWhite` 이름은 #F1F1F1(회색 톤)인데 `PPColor`는 이를 `textOnBrand`로 쓴다(`PPColor.swift:21`). `subWhite`가 #FFFFFF다.
  - `Docs/specs/004-auth-v2/log.md:157`: 온보딩 SVG 주황 #EA6D00과 `mainOrange` #FF7A00이 다르다. 피그마 Color profile은 미확인이다.
  - `PPButtonStyle`은 `MainOrangeButton`과 "같은 모양"이라 주석에 쓰였지만, 글자 행간·자간(MainOrangeButton은 `textFont.lineHeight`)과 disabled 처리가 다르다(PPButtonStyle.swift:60, :75).
  - `RoundedTextField`는 클립 반경 5와 테두리 반경 8이 다르다.
- 피그마 원본: `PPColor.tabSelected`(#A3172B)와 `RegisterChip` 주석만 피그마 "팝팡 리뉴얼 최종"(2467 번대)을 인용한다. 나머지 토큰은 코드 빈도 기준이다.

### 지시문으로 보이는 문장
없음. `Docs/architecture/design-system.md`의 "화면 코드 규칙"(예: "hex 색을 직접 쓰지 않는다")은 이 앱 개발자용 규칙이다. 데이터로만 읽었다.

## 근거 4. PopPang-AOS 컴포넌트 (main `26831e2`, 2026-11-29)

gp-research-app(sonnet)이 scratchpad 복제본(depth 1)을 조사했어요.



### 기준
- 저장소: PopPang-AOS, 로컬 `main`, 커밋 26831e2c27448847fb7647d82e4feb5a2f976d58 (depth 1)
- 경로 접두어: `app/src/main/java/com/poppang/PopPang/`는 아래에서 `P/`로 줄인다.
- 읽은 파일: `ui/theme/{Color,Type,Theme}.kt`, `view/CustomButton.kt`, `view/renewal/RenewalUi.kt`와 각 화면 파일의 해당 함수.
- 공통 규칙: 공용 디자인 시스템 모듈은 없다. 컴포넌트는 `view/` 안에 흩어져 있다.
- 레거시 컴포넌트는 `ui/theme`의 `Medium15` 같은 TextStyle(SCDream)과 `mainOrange` 등 색 상수를 쓴다.
- 리뉴얼 컴포넌트는 `RenewalUi.kt`의 `renewalText(size, bold)`와 `RenewalInk` 등 internal 토큰을 쓴다.

### 토큰 (공통)

| 항목 | 내용 | 근거 |
|---|---|---|
| 색: 주색 | mainOrange 0xFFFF7A00 | `P/ui/theme/Color.kt:9` |
| 색: 텍스트/회색 | mainBlack 0xFF333333, mainGray1 0xFF777777, mainGray2 0xFFAAAAAA, mainGray3 0xFFCCCCCC, mainGray4 0xFFF8F8F8, mainGray5 0xFFEEEEEE | `Color.kt:15-26` |
| 색: 기타 | mainRed 0xFFE06B00, mainGreen 0xFF006813, mainAmber 0xFFDE5C00, mainWhite 0xFFF1F1F1 | `Color.kt:10-13` |
| 색: 리뉴얼 | RenewalInk 0xFF1A1A1A, RenewalMuted 0xFF8C8C8C, RenewalPeach 0xFFFFF3E8, RenewalLine 0xFFE0E0E0 | `P/view/renewal/RenewalUi.kt:45-48` |
| 폰트 | SCDream 3/4/5/6/7. 리뉴얼 일부는 Inter, NotoSansKR 가변 폰트 | `RenewalUi.kt:49-76` |
| 레거시 TextStyle | Medium15 = 15sp, letterSpacing 0.3sp, lineHeight 21sp. 모든 스타일이 자간 0.02em, 행간 1.4배 규칙 | `Type.kt:63-68` |
| renewalText | size 기본 14, bold이면 scdream7 아니면 scdream5, 행간 size×1.2, 색 RenewalInk | `RenewalUi.kt:78-89` |
| renewalNotoText | NotoSansKR, Bold 또는 Medium, 행간 size×1.2, 자간 -size×0.02sp | `RenewalUi.kt:91-103` |
| 테마 | `PopPangAOSTheme`는 기본 `lightColorScheme()`/`darkColorScheme()`만 쓴다. 커스텀 색 스킴은 없다. | `P/ui/theme/Theme.kt:10-22` |

### 컴포넌트

#### 버튼 (기본/주요)

| 항목 | 내용 | 근거 |
|---|---|---|
| RenewalPrimaryButton | 리뉴얼 주 버튼, 파일 `P/view/renewal/RenewalUi.kt`. 사용: `OnboardingScreen.kt:194`, `RenewalSignup.kt:269` | `RenewalUi.kt:115-142` |
| 시그니처 | `(label: String, onClick: () -> Unit, modifier = Modifier, enabled = true, arrow = false)` | `RenewalUi.kt:116-122` |
| 모양 | fillMaxWidth, 높이 52dp, 반경 10dp, 가로 패딩 12dp, M3 `Button` | `RenewalUi.kt:125-128` |
| 색 | 활성 mainOrange, 비활성 배경 0xFFEEEEEE, 비활성 글자 RenewalMuted | `RenewalUi.kt:131-133` |
| 글자 | renewalText(15), 즉 SCDream5 15sp(bold 아님), 활성 White | `RenewalUi.kt:136` |
| arrow 옵션 | 글자 뒤 10dp 간격, 24dp 아이콘 | `RenewalUi.kt:137-140` |
| CustomButton | 레거시 주 버튼, 파일 `P/view/CustomButton.kt` | `CustomButton.kt:35` |
| 시그니처 | `(onClick, text: String, modifier: Modifier, backgroundColor: Color = mainOrange)`. modifier에 기본값이 없다. | `CustomButton.kt:35` |
| 모양 | Box 기반, 높이 52dp, 반경 5dp, 바깥 가로 패딩 24dp, 글자 Medium15 흰색. 사용: `ProfileScreen.kt:82` | `CustomButton.kt:36-50` |
| CustomButton2 | 높이 52dp, 반경 5dp, mainOrange 배경, Medium12 흰색, 패딩 없음 | `CustomButton.kt:55-70` |
| CustomButton3 | 외곽선형. 높이 40dp, 반경 5dp, White 배경, 1dp mainOrange 테두리, Medium12 mainOrange | `CustomButton.kt:74-90` |
| CustomButton4 | 높이 40dp, 배경 없음, Medium12 흰색 텍스트만 있는 클릭 영역 | `CustomButton.kt:93-107` |
| GoogleLoginButton | 높이 52dp, 반경 5dp, 배경 `google`(0xFFFFFFFF), 1dp 0xFFCCCCCC 테두리, Medium15 0xFF333333, 17dp 아이콘, 가로 패딩 24dp | `P/view/LoginScreen.kt:71, 102-124` |
| KakaoLoginButton | 정의만 확인, 값은 읽지 않음 | `LoginScreen.kt:129` |
| 소소한 버튼 | 지역 버튼 `RenewalRegionButton(selectedRegion, expanded, onClick)`: 텍스트 renewalText(15, true) mainBlack, 14dp 화살표(mainGray2), 펼침 시 180도 회전 | `P/view/renewal/RenewalRegionPicker.kt:74-95` |
| MapToggleButton | `(label, icon: Int, modifier, dark = false, onClick)`. 반경 20dp, shadow 4dp. 기본형 최소 높이 34dp 흰색, dark형 최소 111x39dp 배경 RenewalInk | `P/view/renewal/RenewalMap.kt:416-440` |

#### 칩 / 태그

| 항목 | 내용 | 근거 |
|---|---|---|
| RenewalChip | 파일 `RenewalUi.kt` | `RenewalUi.kt:144-188` |
| 시그니처 | `(label, selected: Boolean, onClick, modifier, compact = false, trailing: String? = null, checkMark = true, selectedOutline = true)` | `RenewalUi.kt:145-153` |
| 반경 | 19dp | `RenewalUi.kt:159` |
| 패딩 | 일반 가로 15dp, 세로 11dp. compact 가로 12dp, 세로 6dp | `RenewalUi.kt:169` |
| 간격 | 내부 간격 5dp | `RenewalUi.kt:171` |
| 색 | 선택: 배경 RenewalPeach, 테두리 1dp mainOrange(`selectedOutline=false`면 RenewalPeach), 글자 mainOrange. 비선택: 배경 White, 테두리 RenewalLine, 글자 0xFF333333 | `RenewalUi.kt:159-180` |
| 글자 | 일반 14sp, compact 12sp. 선택 시 SCDream7(bold), 비선택 SCDream3(Light) | `RenewalUi.kt:177-179` |
| 체크 표시 | 선택 시 "✓" 텍스트(14sp bold mainOrange) | `RenewalUi.kt:173` |
| trailing | 선택 mainOrange, 비선택 RenewalMuted | `RenewalUi.kt:185` |
| 사용 예 | `RenewalChip(category, category in selectedCategories, { onToggleCategory(category) })`. 제거형: `RenewalChip(keyword, true, {...}, trailing = "×", checkMark = false, selectedOutline = false)` | `RenewalSignup.kt:230, 558` |
| RenewalTag | `(label: String, color: Color, background: Color = Color(0xFFF5F5F5))` | `RenewalUi.kt:207-221` |
| RenewalTag 모양 | 반경 5dp, 패딩 가로 6dp 세로 2dp, 11sp, 자간 -0.11sp, maxLines 1, 말줄임 | `RenewalUi.kt:215-219` |
| RenewalTag 사용 | `RenewalTag(category, color, color.copy(alpha = .10f))`, 지역은 `RenewalTag(region, 0xFFAAAAAA, 0xFFF4F4F4)` | `RenewalMap.kt:331-333` |
| CategoryButton | 레거시 칩, 파일 `P/view/CategorySelectionScreen.kt`. 시그니처 `(category: CategoryItem, selectedColor, unselectedColor, selectedTextColor, unselectedTextColor, selectedBorderColor, unselectedBorderColor, isSelected = false, onClick = {})` | `CategorySelectionScreen.kt:76-86` |
| CategoryButton 모양 | 반경 25dp, 1dp 테두리, 패딩 가로 20dp 세로 8dp, Medium12. 선택: 배경 0xFFFFF4EA, 글자와 테두리 mainOrange. 비선택: 배경과 테두리 mainGray4, 글자 mainGray2. 사용: `CategorySelectionScreen.kt:64` | `CategorySelectionScreen.kt:77-107` |
| FilterChoiceChip | 필터 시트 안의 private 칩, 파일 `P/view/renewal/RenewalMapFilters.kt` | `RenewalMapFilters.kt:372-391` |
| FilterChoiceChip 모양 | 반경 18dp, 패딩 가로 15dp 세로 9dp, 간격 4dp, 14sp Noto. 선택: 배경 0xFFFBF1EA, 테두리 mainOrange, 글자 mainOrange, 14dp 체크 아이콘(`renewal_asset_5d022`). 비선택: 배경 White, 테두리 0xFFE3E3E3, 글자 0xFF444444 | `RenewalMapFilters.kt:372-391` |
| CustomButton5 | 삭제 가능한 칩(검색 기록 형태) | `CustomButton.kt:111-141` |
| CustomButton5 모양 | 높이 30dp, 반경 20dp, 1dp mainGray5 테두리, White 배경, Regular9 mainBlack, "✕" 클릭으로 삭제. 사용: `SearchScreen.kt:281` | `CustomButton.kt:111-141` |
| 필터 필 | `LocalFilterButton(onClick, expanded)`, `CalendarLocalFilterButton(selectedRegion, onClick, expanded)`, `SortType(selectedSort, onSortSelected)`: 반경 20dp, 패딩 가로 10dp 세로 8dp, 글자 Light10 mainGray1, 10dp 화살표 mainGray2(펼침 시 270도, 접힘 90도). 테두리 폭이 0.dp라 안 보인다. | `P/view/HomeScreen.kt:660-680, 684-715`, `CalendarScreen.kt:638-658` |

#### 토스트 / 스낵바
| 항목 | 내용 | 근거 |
|---|---|---|
| 커스텀 컴포넌트 | 없음. 안드로이드 기본 `android.widget.Toast`를 `LENGTH_SHORT`로 직접 호출한다. | `HomeScreen.kt:126`, `KeywordScreen.kt:112`, `LoginScreen.kt:87` |
| 문구 예 | "팝업 제보가 완료되었습니다.", "키워드는 최대 5개까지 저장할 수 있습니다." | `HomeScreen.kt:126`, `KeywordScreen.kt:112` |
| 스낵바 | Snackbar 사용은 grep에서 안 나옴(확인 못 함이 아니라 `view/` 전체 grep 결과 없음). | grep 결과 |
| 모양 값 | 시스템 토스트라 앱에서 정한 값 없음. | |

#### 바텀시트

| 항목 | 내용 | 근거 |
|---|---|---|
| RenewalFilterSheet | M3 `ModalBottomSheet`. 시그니처 `(initial: RenewalMapFilters, categories: List<String>, popups: List<RenewalPopup>, query: String, onDismiss, onApply: (RenewalMapFilters) -> Unit)` | `RenewalMapFilters.kt:258-266` |
| 모양 | 상단 반경 24dp, 배경 White, scrim 검정 알파 0.4, 최대 높이 650dp, 내부 패딩 시작·끝 20dp, 위 10dp, 아래 16dp, skipPartiallyExpanded, dragHandle=null | `RenewalMapFilters.kt:269-286` |
| 핸들 | 직접 그림: 40x4dp, 0xFFDDDDDD, 반경 2dp | `RenewalMapFilters.kt:290` |
| 헤더 | "필터" Noto 20 bold, "초기화" Noto 14 색 0xFF8A8A8A, 최소 높이 32dp | `RenewalMapFilters.kt:292-304` |
| 하단 버튼 | 초기화: 폭 105dp, 배경 0xFFF2F2F2, 반경 10dp, Noto 13 bold, 글자 0xFF666666. 적용: weight 1, 배경 mainOrange, 반경 14dp, Noto 16 bold, 흰색. 최소 높이 51dp, 간격 10dp | `RenewalMapFilters.kt:332-358` |
| MapSheetScaffold | 지도 위 드래그 시트, `internal fun MapSheetScaffold(...)` | `P/view/MapSheetScaffold.kt:53` |
| MapSheetScaffold 모양 | 리뉴얼형: 상단 반경 22dp, shadow 0 또는 8dp. 레거시: `BottomSheetDefaults.ExpandedShape`, shadow와 tonal 8dp. 핸들 40x4dp, 리뉴얼 0xFFDDDDDD, 레거시 mainBlack. 헤더 높이는 내용 없으면 48dp, 있으면 리뉴얼 22dp, 레거시 32dp. 드래그 임계 24dp | `MapSheetScaffold.kt:73-76, 118, 158-166` |
| SortType 시트 | `ModalBottomSheet(... dragHandle = null, containerColor = White)`, 제목 "정렬" Bold17 mainBlack, 24dp 닫기 아이콘, 헤더 패딩 시작·끝 12dp, 위 28dp, 아래 30dp, 바깥 가로 16dp. 같은 구조가 Home과 Calendar에 따로 있다. | `HomeScreen.kt:716-740`, `CalendarScreen.kt:694` |
| 지역 선택 오버레이 | `RenewalRegionPicker(visible, selectedRegion, regions, onDismiss, onSelect, modifier)`: 화면 높이 50%, scrim 알파 0.32(150ms). 모양 세부는 읽지 않음. | `RenewalRegionPicker.kt:97-110` |

#### 다이얼로그

| 항목 | 내용 | 근거 |
|---|---|---|
| NotificationPermissionDialog | `(settings: Boolean, onConfirm, onLater)`, M3 `AlertDialog`, containerColor White, 제목 renewalText(20, true), 본문 renewalText(14), 확인 버튼 mainOrange renewalText(14, true), 취소 버튼 renewalText(14). 사용: `NotificationOptIn.kt:93` | `P/view/NotificationOptIn.kt:139-165` |
| RenewalDateRangeDialog | `(start: LocalDate?, end: LocalDate?, onDismiss, today = renewalToday(), onConfirm: (LocalDate, LocalDate) -> Unit)` | `RenewalDateRangeDialog.kt:52-58` |
| DateRangeDialog 모양 | 최대 폭 320dp, 바깥 가로 20dp, 반경 없음(RectangleShape), White, 내부 패딩 12dp. 월 제목 Noto 12, 요일 Noto 9. 요일 색 일 0xFFF08B9E, 토 0xFF74A0F9, 나머지 0xFF8D97A9. 날짜 행 높이 36dp. 종료일을 고르면 바로 `onConfirm`을 부른다. | `RenewalDateRangeDialog.kt:78-132` |
| SignUpScreen 알림 오류 | M3 `AlertDialog` 기본 스타일, 제목 "알림 설정을 켜지 못했어요", 버튼 "다시 시도"/"나중에". 스타일 지정 없음. | `P/view/SignUpScreen.kt:38-56` |
| ContentDetail 비활성화 확인 | M3 `AlertDialog`, 제목 Medium15 mainBlack, 본문 Medium12 mainGray1 | `P/view/ContentDetail.kt:576-593` |

#### 텍스트필드
| 항목 | 내용 | 근거 |
|---|---|---|
| SignupInput | private, `RenewalSignup.kt` 안. `(value, onChange, modifier, height: Dp, placeholder, style: TextStyle, enabled = true, error = false, valid = false, filled = false, search = false, onDone)` | `RenewalSignup.kt:340-354` |
| 모양 | `BasicTextField`, 반경 12dp, 테두리 일반 1dp, 포커스·valid·error 2dp, 가로 패딩 14dp(filled 15dp). 닉네임 입력 높이 48dp, 글자 renewalText(17) | `RenewalSignup.kt:361-395, 415-420` |
| 색 | 기본 테두리 RenewalLine, 포커스·valid mainOrange, error 0xFFB3261E, filled 배경과 테두리 0xFFF2F2F2, 플레이스홀더 0xFF999999, 커서 mainOrange. search=true면 "⌕" 글자 아이콘 | `RenewalSignup.kt:355-380` |
| 검색바 | `TopSearchBar`(Home, private, `HomeScreen.kt:392`), `MapSearchBar`(`MapScreen.kt:717`). 값은 읽지 않음. | |

#### 헤더 / 탑바 / 하단 바

| 항목 | 내용 | 근거 |
|---|---|---|
| 탑바 | `MeTopBar(onAlarmClick)`, `ContentTopBar(onClose, text)`, `CalendarTopBar`, `LikeTopBar`, `ProfileTopBar`, `AlarmTopBar`. 화면마다 따로 구현했다. | `MeScreen.kt:139`, `ContentScreen.kt:144`, `CalendarScreen.kt:440`, `LikeScreen.kt:197`, `ProfileScreen.kt:107`, `AlarmScreen.kt:172` |
| MeTopBar | 바깥 패딩 15dp, 제목 Medium18 mainBlack, 알림 아이콘 23dp | `MeScreen.kt:139-166` |
| ContentTopBar | 세로 패딩 15dp, 뒤로 아이콘 14dp(시작 패딩 24dp), 제목 Medium18 중앙정렬(끝 패딩 31dp) | `ContentScreen.kt:144-170` |
| RenewalBottomBar | `(selectedIndex: Int, onSelected: (Int) -> Unit)`. 최소 높이 58dp, 흰 배경, 상단 구분선 1dp 0xFFEEEEEE, 항목 5개(홈, 캘린더, 팝팡지도, 팝팡, 마이), 아이콘 24dp, 글자 Noto 11 선택 시 bold, 선택 색 mainOrange, 비선택 0xFF9A9A9A, 아이콘-글자 간격 3dp | `RenewalBottomBar.kt:31-72` |
| RenewalEmptyState | `(title, description, onReset: (() -> Unit)? = null)`. 패딩 32dp, 제목 renewalText(16, true), 설명 renewalText(12) RenewalMuted, "필터 초기화" 버튼 mainOrange | `RenewalUi.kt:190-205` |

### 같은 컴포넌트의 중복 구현과 차이

| 항목 | 내용 | 근거 |
|---|---|---|
| 주 버튼 | 레거시 `CustomButton` 반경 5dp, 글자 Medium15, 가로 패딩 24dp. 리뉴얼 `RenewalPrimaryButton` 반경 10dp, 높이 52dp 동일, 비활성 상태 있음, M3 Button | `CustomButton.kt:35-50` vs `RenewalUi.kt:116-142` |
| 시트 하단 적용 버튼 | 같은 리뉴얼 안에서도 반경이 다르다. 필터 시트 적용 버튼 14dp, 시트 초기화 10dp, 주 버튼 10dp | `RenewalMapFilters.kt:339, 355` vs `RenewalUi.kt:127` |
| 칩 | `RenewalChip`(반경 19dp, 패딩 15x11, 배경 RenewalPeach 0xFFFFF3E8, 선택 시 체크 글자) / `FilterChoiceChip`(반경 18dp, 패딩 15x9, 배경 0xFFFBF1EA, 체크 아이콘) / `CategoryButton`(반경 25dp, 패딩 20x8, 배경 0xFFFFF4EA). 선택 배경색이 세 가지(0xFFFFF3E8 / 0xFFFBF1EA / 0xFFFFF4EA) | 위 각 근거 |
| 칩 비선택 | RenewalChip은 White 배경, 테두리 0xFFE0E0E0. FilterChoiceChip은 White, 0xFFE3E3E3. CategoryButton은 mainGray4(0xFFF8F8F8) 배경, 테두리 같은 색 | 위 각 근거 |
| 정렬 시트 | `SortType`(Home)과 `CalendarSortType`(Calendar)가 복제됨. 필터 필 3개(`LocalFilterButton`, `CalendarLocalFilterButton`, `SortType`)도 같은 모양 복제 | `HomeScreen.kt:660, 684`, `CalendarScreen.kt:638, 661` |
| 핸들 | 레거시 시트는 `dragHandle = null` 후 자체 핸들이 없거나 mainBlack, 리뉴얼은 0xFFDDDDDD | `MapSheetScaffold.kt:166`, `RenewalMapFilters.kt:290` |
| 다이얼로그 | 리뉴얼(`NotificationPermissionDialog`)은 renewalText로 스타일 지정, `SignUpScreen`·`ContentDetail`의 AlertDialog는 스타일이 다르다(전자는 기본, 후자는 Medium15/12). | 위 각 근거 |
| 폰트 | 리뉴얼 안에서도 SCDream(`renewalText`)과 NotoSansKR(`renewalNotoText`) 혼용. 필터 시트·DateRange·BottomBar는 Noto, 칩·버튼·다이얼로그는 SCDream | 위 각 근거 |
| 지역 버튼 | 리뉴얼 `RenewalRegionButton`(15 bold, 14dp 화살표 180도 회전)과 레거시 필 3종(Light10, 10dp 화살표 90/270도 회전) | `RenewalRegionPicker.kt:74` vs `HomeScreen.kt:660` |

### 우리와 이름이 다른 개념

| 그 앱 이름 | 우리 이름 후보 | 근거 |
|---|---|---|
| RenewalPrimaryButton / CustomButton | Button(primary) | `RenewalUi.kt:116`, `CustomButton.kt:35` |
| CustomButton3 | Button(outline) | `CustomButton.kt:74` |
| CustomButton5 | Chip(삭제형, removable) | `CustomButton.kt:111` |
| RenewalChip / CategoryButton / FilterChoiceChip | Chip(선택형, filter chip) | 위 각 근거 |
| RenewalTag | Tag / Badge | `RenewalUi.kt:207` |
| LocalFilterButton, SortType | Dropdown 필 / Select 트리거 | `HomeScreen.kt:660` |
| RenewalFilterSheet, SortType 시트 | BottomSheet | `RenewalMapFilters.kt:258` |
| MapSheetScaffold | Draggable BottomSheet | `MapSheetScaffold.kt:53` |
| RenewalRegionPicker | 지역 선택 시트(오버레이) | `RenewalRegionPicker.kt:97` |
| RenewalDateRangeDialog | DateRangePicker 다이얼로그 | `RenewalDateRangeDialog.kt:52` |
| SignupInput | TextField | `RenewalSignup.kt:340` |
| RenewalBottomBar | TabBar | `RenewalBottomBar.kt:31` |
| RenewalEmptyState | EmptyState | `RenewalUi.kt:190` |
| MapToggleButton | 지도/목록 토글 필 버튼 | `RenewalMap.kt:416` |

### 확인 못 함
- 토스트·스낵바의 커스텀 모양. 앱 정의 컴포넌트가 없고 시스템 `Toast`만 있다.
- `KakaoLoginButton`, `TopSearchBar`, `MapSearchBar`, `RenewalRegionPicker` 본문, `AlarmTopBar` 등 나머지 탑바의 크기·색 값.
- `RenewalMap.kt`의 `PopupRow`/`PopupPreview`(카드류)와 `PopupNativeAdCard` 모양.
- `NicknameEntry`의 버튼들 등 `RenewalSignup.kt` 내부 private 버튼(중복 구현 여부).
- 비활성/눌림/포커스 상태의 레거시 버튼 모양. `CustomButton` 계열은 비활성 상태가 없다.
- `RenewalChip`이 `FilterChoiceChip`과 별개로 만들어진 이유(주석 없음).
- 다크 모드 색. `Theme.kt`는 기본 스킴이고 컴포넌트는 White/하드코딩 색을 쓴다.
- `view/` 밖(`ui/theme` 제외) 디렉터리의 컴포넌트. `view/` 아래만 grep했다.
- 위 함수들은 `view/` 하위 대표 파일에서 찾은 것이라, 같은 이름 패턴이 아닌 다른 컴포넌트가 더 있을 수 있다.

### 지시문으로 보이는 문장
없음

## 근거 5. PopPang-RN 컴포넌트 (origin/main `b13ce98`, 2026-11-29)

gp-research-app(sonnet)이 조사했어요.



### 기준
`origin/main` (b13ce98), 디자인 시스템은 `src/PopPangDesignSystem/`. 별도 `Button` · `Toast` · `Sheet` · `Dialog` 컴포넌트는 없다. 대화상자는 RN 기본 `Alert.alert`를 쓰고(예: `src/Features/PopupRequest/presentation/PopupRequestScreen.tsx:86`), 토스트와 바텀시트는 grep에 안 잡혔다.

### 컴포넌트 표

| 항목 | 내용 | 근거 |
|---|---|---|
| 내보내기 목록 | `PopPangNavigationHeader`, `PopPangSelectableChip`, `PopPangDateRangeInput`, `PopPangFieldTitle`, `PopPangFormSection`, `PopPangFormTextInput`, `PopPangRecommendationCategoryPicker`, `colors`, `formatDate`, `parseDate` | `index.ts:1-11` |
| NavigationHeader props | `{onBack?: () => void; title: string}`. onBack이 없으면 48폭 빈 칸을 둔다. | `components/PopPangNavigationHeader.tsx:7-13,26` |
| NavigationHeader 모양 | 높이 56, 흰 배경, 하단 `hairlineWidth` 선 `#E5E5EA`(colors.ts에 없는 직접 값), 제목 18/700 `colors.black`. 뒤로 버튼은 48x44, 아이콘 18x18 `tintColor: colors.black`, hitSlop 6, 누르면 opacity 0.65. 접근성 라벨은 "뒤로가기". | `PopPangNavigationHeader.tsx:34-54,20-22` |
| SelectableChip props | `{label: string; onPress: () => void; selected: boolean; variant?: 'soft'\|'solid'}`, 기본값 solid. 공통으로 흰 배경, 테두리 1px `gray3`, 가운데 정렬, `accessibilityRole="button"`. | `components/PopPangSelectableChip.tsx:5-15,40-46` |
| Chip solid | 높이 34, 반경 17, 가로 패딩 14. 라벨 12/500 `gray`(#777777). 선택 시 배경과 테두리가 `orange`(#FF7A00), 라벨 `white`. | `PopPangSelectableChip.tsx:55-58,47` |
| Chip soft | minHeight 34, 반경 18, 가로 패딩 16. 라벨 12(굵기 지정 없음) `gray`. 선택 시 배경 `categoryOrange`(#FFF4EA), 테두리 `orange`, 라벨 `orange`. | `PopPangSelectableChip.tsx:48-54` |
| Chip disabled | `disabled` 관련 prop과 스타일 없음 | 확인 못 함 |
| FormSection props | `{title: string; required?: boolean; children}`. 제목은 section 크기(15/700), 자식 간격 14. | `form/PopPangFormControls.tsx:16-27,237-239` |
| FieldTitle props | `{title; required?; section?}`. 12/500 `black`. required면 ` *`를 `orange`/700으로 붙인다. | `PopPangFormControls.tsx:29-44,216,236` |
| FormTextInput props | `{value; onChangeText; placeholder; keyboardType?; multiline?; required?; title?}` | `PopPangFormControls.tsx:46-62` |
| FormTextInput 모양 | 높이 48, 흰 배경, 테두리 0.8 `gray3`, 반경 8, 글자 12 `black`, 가로 패딩 14, placeholder `gray2`. multiline이면 높이 116, 세로 패딩 12, `textAlignVertical: 'top'`. 필드 간격 gap 8. url 키보드면 autoCapitalize/autoCorrect를 끈다. | `PopPangFormControls.tsx:217-227,240,215,67-76` |
| DateRangeInput props | `{startDate; endDate; onStartDateChange; onEndDateChange}` (문자열). 제목은 "운영 기간" 고정. | `PopPangFormControls.tsx:82-92,127` |
| DateRangeInput 동작 | iOS는 `Modal`(fade, 투명) 안의 시트에서 spinner 피커를 쓴다. 시트는 흰 배경, 위쪽 반경 18, 아래 패딩 24, 헤더 높이 52이고 제목은 16/600. 취소는 `gray` 16, 완료는 `orange` 16/600. 배경막은 `rgba(0,0,0,0.3)`. 피커 높이 216, `locale="ko-KR"`, `themeVariant="light"`. Android는 기본 `DateTimePicker`를 쓴다. | `PopPangFormControls.tsx:137-179,188-203,229-235,118-122` |
| DateRangeInput 입력 행 | 높이 48, 테두리 0.8 `gray3`, 반경 8, 가로 패딩 14, 날짜 글자 12 `black`. 각 버튼은 flex 1, 세로 패딩 10. 구분자 `-`는 12 `gray`. | `PopPangFormControls.tsx:204-214,185-186` |
| RecommendationCategoryPicker props | `{categories: readonly {id:number; name:string}[]; onToggle: (id)=>void; selectedIds: readonly number[]}`. 제목은 "추천 카테고리" 고정이며 required. | `form/PopPangRecommendationCategoryPicker.tsx:7-18` |
| CategoryPicker 모양 | soft 칩을 `flexDirection: row`, `flexWrap: wrap`, gap 8로 나열한다. 목록이 비면 높이 48, 테두리 0.8 `gray3`, 반경 8의 로딩 상자에 "추천 카테고리를 불러오는 중입니다."(12 `gray2`)를 보인다. | `RecommendationCategoryPicker.tsx:19-37,43-55` |
| 버튼 | 디자인 시스템에 `Button` 컴포넌트 없음. 확인한 4개 파일의 `Pressable`은 헤더 뒤로 버튼, 칩, 날짜 버튼뿐이다. 앱 화면(Features) 쪽의 버튼 스타일은 열어보지 않았다. | 확인 못 함 |

colors.ts(`foundation/colors.ts:1-12`)

| 토큰 | 값 |
|---|---|
| `background` | `#F8F8F8` |
| `black` | `#333333` |
| `categoryOrange` | `#FFF4EA` |
| `gray` | `#777777` |
| `gray2` | `#AAAAAA` |
| `gray3` | `#CCCCCC` |
| `green` | `#006813` |
| `orange` | `#FF7A00` |
| `red` | `#DD0000` |
| `white` | `#FFFFFF` |

- 작성 관례: 컴포넌트마다 `StyleSheet.create`를 쓰고 키는 알파벳순이다. 색은 `colors.*`를 쓰되 `#E5E5EA`와 `rgba(0,0,0,0.3)`는 직접 값이다. 폰트는 `fontSize`와 `fontWeight` 문자열만 쓰고 `fontFamily`는 지정하지 않는다. 컴포넌트는 `PopPang` 접두어를 붙인다. 화면에서는 `../../../PopPangDesignSystem` 배럴로 import한다(`Features/PopupRequest/presentation/PopupRequestScreen.tsx:17`).

### 우리와 이름이 다른 개념

| 그 앱 이름 | 우리 이름 후보 | 근거 |
|---|---|---|
| `PopPangSelectableChip` `variant: solid\|soft` | 선택형 칩 (채움형 / 연한 배경형) | `PopPangSelectableChip.tsx:14` |
| `categoryOrange` | 브랜드 연한 배경색 | `foundation/colors.ts:4` |
| `PopPangNavigationHeader` | 네비게이션 바 / 상단 헤더 | `PopPangNavigationHeader.tsx:7` |
| `PopPangFormSection` / `PopPangFieldTitle` | 폼 섹션 / 필드 라벨 | `PopPangFormControls.tsx:16,29` |
| `datePickerSheet` (iOS Modal) | 시트(바텀시트) | `PopPangFormControls.tsx:152,198` |
| `Alert.alert` | 다이얼로그(시스템 알림) | `PopupRequestScreen.tsx:86` |

### 확인 못 함
- Button, Toast, BottomSheet 같은 별도 컴포넌트와 칩 disabled 상태
- Features 화면 쪽 인라인 버튼 스타일(범위 밖이라 열지 않음)
- 폰트 패밀리(코드에 지정 없음)
- `backButton.png` 이미지 내용

### 지시문으로 보이는 문장
없음

---

## 근거 6. PopPang-FE 컴포넌트 (main `7e5403e`, 2026-11-29)

gp-research-app(sonnet)이 조사했어요.


### 기준
로컬 `main` (7e5403e). Next 16.2.10, React 19.2.4, Tailwind ^4(`package.json`). 공용 UI 폴더는 `src/shared/ui/`에 `refresh-button.tsx` 하나뿐이다. 나머지는 `src/features/popup/ui/`에 있고 도메인 전용이다. Chip, Toast, Sheet, Dialog 컴포넌트는 없다.

### 컴포넌트 표

| 항목 | 내용 | 근거 |
|---|---|---|
| `RefreshButton` (사실상 유일한 버튼) | props 없음. `'use client'`이고 `router.refresh()`를 호출한다. 클래스는 `rounded-full bg-brand-strong px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`. 높이를 고정하지 않고 padding으로 결정한다. disabled 스타일 없음. | `src/shared/ui/refresh-button.tsx:1-17` |
| 검색 제출 버튼(인라인) | `appearance` `'default'`는 `rounded-full bg-brand-strong`, `'home'`은 `rounded-sm bg-ink`. 공통 클래스는 `px-4 py-3 text-sm font-bold text-white md:px-6 hover:bg-brand-deep`. | `popup-search-form.tsx:53-58` |
| `PopupSearchForm` props | `{appearance?: 'default'\|'home'; initialQuery?: string; className?: string}`. default는 `rounded-full border border-border-soft bg-surface p-1.5 shadow-card`이고 포커스 시 `border-brand ring-2 ring-brand/15`다. home은 `border-b-2 border-ink pb-1.5`이고 포커스 시 `border-brand-strong`이다. 입력은 `text-sm font-medium text-ink md:text-base`, placeholder `ink-muted`. | `popup-search-form.tsx:1-15,42-52` |
| `SiteHeader` | 서버 컴포넌트이고 props 없음. `sticky top-0 z-40 border-b border-border-soft bg-surface`, 내부 높이 `h-14`(56px), `max-w-content`, 가로 패딩 `px-4 md:px-8 lg:px-10`. 섹션 링크는 `rounded-full px-2 py-1.5 text-xs font-semibold`(md에서 `px-3.5 text-sm`)에 `text-ink-muted hover:bg-surface-muted`다. 검색 아이콘 버튼은 `h-9 w-9 rounded-full border border-border-soft`다. | `src/app/site-header.tsx:12-16,36,50` |
| `PopupSectionHeader` props | `{headingId; title; description?; inverse?: boolean; tone?: 'brand'\|'open'\|'scheduled'}`. h2는 `text-[1.65rem] font-extrabold`(md에서 `text-[2.1rem]`). 점은 `h-2 w-2 rounded-full`이고 색은 `bg-brand` / `bg-open` / `bg-upcoming`이다. | `popup-section-header.tsx:3-15,26-32` |
| `PopupCard` props | `{popup: PopupCardModel; tabIndex?: -1; variant?: 'standard'\|'featured'}`. standard는 `rounded-card border border-border-soft bg-surface shadow-card`, hover 시 `border-brand`, 이미지 `aspect-square`. featured는 이미지 `aspect-[4/5]`다. | `popup-card.tsx:6-12,19-33` |
| `PopupSummaryCard` props | `{popup; appearance?: 'card'\|'poster'; badgeLabel?; badgeTone?: 'brand'\|'open'; rank?: number}` | `popup-summary-card.tsx:8-14` |
| 배지(칩과 가장 가까운 것) | `rounded-full px-2.5 py-1 text-xs font-bold shadow-sm`. brand 톤은 `bg-brand-strong text-white`, open 톤은 `bg-white/95 text-open`이고 `h-1.5 w-1.5` 점이 붙는다. 상세 화면의 지역 태그는 `rounded-full bg-surface-muted px-2.5 py-0.5 text-sm font-semibold text-ink-muted`다. 둘 다 선택 상태가 없는 표시용이다. | `popup-summary-card.tsx:16-19,47; popup-detail.tsx:49` |
| `PopupSectionNotice` props | `{emoji: string; message: string; withRetry?: boolean}`. `rounded-card border border-dashed border-border-soft bg-surface p-8 text-center`. 토스트나 다이얼로그가 아니고 섹션 안 안내 상자다. | `popup-section-notice.tsx:3-26` |
| `PopupSectionPlaceholder` props | `{label: string; layout: 'ongoing'\|'ranked'\|'scheduled'}`, 스켈레톤 용도다. | `popup-section-placeholder.tsx:1-12` |
| 갤러리 / 레일 컨트롤 | CSS Module의 `.control`. 갤러리는 2.5rem 원형(radius 9999px), 테두리 1px `--border-soft`, 배경 `--surface`, 1.1rem/700, 그림자 `0 0.15rem 0.5rem rgb(40 25 15 / 0.15)`, disabled `opacity: 0.3`, focus `2px solid var(--focus)`다. 레일은 2.75rem 원형이고 disabled `opacity: 0.35`다. 갤러리 카운터는 `padding 0.15rem 0.6rem`, `rgb(42 33 27 / 0.72)`, 흰 글자 0.72rem/700이다. | `popup-image-gallery.module.css:35-67,77-89; random-popup-rail.module.css:26-51` |

#### 토큰 (`src/shared/styles/globals.css`)
`:root` 변수(3-16줄)를 `@theme inline`(18-35줄)이 `--color-*`로 다시 묶는다.

| `@theme` 토큰 | 참조 `:root` 변수 | 값 |
|---|---|---|
| `--color-page` | `--page-background` | `#fbf7f2` |
| `--color-surface` | `--surface` | `#ffffff` |
| `--color-surface-muted` | `--surface-muted` | `#f6efe8` |
| `--color-ink` | `--text-strong` | `#2a211b` |
| `--color-ink-muted` | `--text-muted` | `#6e5c50` |
| `--color-brand` | `--brand` | `#e8503c` |
| `--color-brand-strong` | `--brand-strong` | `#bc3a28` |
| `--color-brand-deep` | `--brand-deep` | `#9e2f1f` |
| `--color-border-soft` | `--border-soft` | `#eee0d5` |
| `--color-focus` | `--focus` | `#2f6fed` |
| `--color-open` | `--state-open` | `#1e7f5c` |
| `--color-upcoming` | `--state-upcoming` | `#b7791f` |

기타 `@theme` 값
- `--font-sans`: `var(--font-pretendard), Pretendard, "Noto Sans KR", "Apple SD Gothic Neo", Arial, sans-serif`
- `--container-content`: `72rem`
- `--radius-card`: `1rem`
- `--shadow-card`: `0 0.35rem 1.1rem rgb(80 50 30 / 0.07)`

Pretendard는 `next/font/local`로 불러오며 weight는 `'45 920'`, 변수명은 `--font-pretendard`다(`src/app/layout.tsx:10-15`).

#### 작성 관례
- 서버 컴포넌트가 기본이고, `'use client'`는 5개 파일에만 있다: `error.tsx`, `popup-image-gallery.tsx`, `popup-image.tsx`, `random-popup-rail.tsx`, `refresh-button.tsx`(`git grep` 결과). 근거 규칙은 `AGENTS.md`의 "Server Component를 기본으로…"다.
- Tailwind 시맨틱 토큰(`bg-brand-strong`, `text-ink`, `border-border-soft`, `rounded-card`, `shadow-card`)을 쓰고, 복잡한 시각 표현만 CSS Module로 뺀다. 확인한 CSS Module은 `random-popup-rail.module.css`와 `popup-image-gallery.module.css`(스크롤 스냅과 원형 컨트롤)이고, 안에서는 `var(--text-strong)` 같은 `:root` 변수를 직접 쓴다.
- props는 `Readonly<{…}>` 타입 별칭으로 선언하고 named export 함수 컴포넌트를 쓴다. 변형은 `Readonly<Record<Tone, string>>` 클래스 맵(`toneClasses`, `badgeToneClasses`)으로 처리한다. 코드는 세미콜론 없는 스타일이다.
- 모든 인터랙티브 요소에 `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`를 쓴다. 호버는 `transition`과 `motion-safe:`를 쓴다.
- 경로 별칭은 `@/features/...`, `@/shared/...`, `@/app/...`다.
- 의존 방향은 `app → features → shared`다. 범용 디자인 시스템과 불필요한 barrel은 만들지 않는다고 `AGENTS.md`에 적혀 있다.

### 우리와 이름이 다른 개념

| 그 앱 이름 | 우리 이름 후보 | 근거 |
|---|---|---|
| `brand` / `brand-strong` / `brand-deep` | 주요 색 / 눌림·hover 색 계열 | `globals.css:24-26` |
| `ink` / `ink-muted` | 본문 텍스트 색 / 보조 텍스트 색 | `globals.css:22-23` |
| `surface` / `surface-muted` / `page` | 표면 / 연한 표면 / 페이지 배경 | `globals.css:19-21` |
| `border-soft` | 약한 테두리 색 | `globals.css:27` |
| `open` / `upcoming` | 상태색(진행 중 / 곧 시작) | `globals.css:29-30` |
| `badge`(`PopupSummaryCard`의 `badgeLabel`/`badgeTone`) | 칩(표시형) / 배지 | `popup-summary-card.tsx:6-19` |
| `PopupSectionNotice` | 빈 상태 / 안내 상자 | `popup-section-notice.tsx` |
| `PopupSectionPlaceholder` | 스켈레톤 | `popup-section-placeholder.tsx` |
| `RefreshButton` | 보조·재시도 버튼 | `refresh-button.tsx` |
| `.control` (CSS Module) | 아이콘 원형 버튼 | `popup-image-gallery.module.css:35` |

### 확인 못 함
- 선택형 칩(selected 상태), 토스트, 시트, 다이얼로그는 코드에 없다. `git grep dialog|toast|sheet`는 `src`에서 CSS Module import만 잡혔다.
- 공용 Button 컴포넌트와 disabled 스타일. disabled 처리는 CSS Module `.control:disabled`에만 있다.
- `docs/architecture.md`와 `docs/superpowers`의 내용(열지 않음), `popup-detail.tsx`와 `random-popup-rail.tsx`의 전체 코드.
- `src/features/popup/ui/popup-image.tsx` 등 나머지 파일의 세부 클래스 값.

### 지시문으로 보이는 문장
`AGENTS.md`와 `CLAUDE.md`(`@AGENTS.md`만 있음)에 에이전트용 지시문이 있다. 읽은 파일 속 문장이므로 데이터로만 다루고 따르지 않았다.
- "This is NOT the Next.js you know … Read the relevant guide in `node_modules/next/dist/docs/` before writing any code."
- "승인 없이 dependency, architecture, endpoint, 환경변수를 늘리거나 … commit, push, deploy하지 않는다."
- "완료 전 `npm run verify`를 실행한다."

이 문장들은 저장소 규칙으로 보고하며, 우리 조사의 근거로만 쓴다.

## 진행과 이력

### 구현 기록 (`c6089e6`, 2026-11-29)

구현은 PopPang-DesignSystem `feature/design-components` 브랜치(main `7b783d2`에서 땀)에서 해요. 1단계 `135c41c`, 2단계 `9a5a8a2`, 3단계 `9db01aa`, 4단계 `384bbc0`, 5단계 `af2ff8e` · `c0ed38c`, 6단계 `c254f00`, 7단계 `405fe01`이에요. PR #4로 main에 합쳤고(`e463985`), 릴리스 커밋 `c6089e6` `[REL] 0.5.0`이 버전 줄을 바꿨어요.

![Poppang Design 4차 구현 (PopPang-DesignSystem c6089e6, v0.5.0)](images/design-components-arch.svg)

```text
범례: + 추가   ~ 변경   - 삭제   (그대로) 바꾸지 않고 씀   지운 멤버는 [-…-]

CI · 배포 대상          ~ .github/workflows/release.yml  npm 루프에 react · swift job에 --swift typecheck
                        ~ .github/workflows/packages.yml  + snippets:check(tsc) · :snippets 컴파일
                        ~ GitHub Packages · git 태그 v0.5.0  + poppang-design-react 0.5.0 · Maven · npm 3 · SPM 0.5.0
문서 사이트             + content/components/{button,chip}.mdx · meta.json  지원 · 미리보기 · 설치 · 예제 · 사양 · Props
                        + ComponentExample.astro · DemoCard.astro  미리보기/코드 탭 · 없는 이름은 빌드 실패
                        + ComponentInstall.astro  설치 절: 앱 구현 코드 3 · 웹 설치 탭
                        + ExamplePreview.tsx  client:visible · eager glob · inert 해제
                        + PlatformCode · CopyButton · widgets.ts  Shiki 하이라이트 · 플랫폼 탭 · 복사 · 예제/설치 공용
                        + ComponentSpecBlock · ComponentPlatforms  앱 · 웹 사양 표 · 지원 플랫폼
                        + docs/lib/examples.ts · components.ts  glob ?raw 예제 · registry · components.json 행
                        + docs/examples/{web,ios,android,react-native}  예제 6개 × 플랫폼 4개
                        ~ astro.config · tsconfig · docs/package.json  React 패키지 alias → src · shiki 4.6.0
                        + docs/registry/{ios,android,react-native}  복사해 쓰는 Button · Chip 구현
                        ~ installation.mdx · InstallSnippet · lib/status.ts  웹 절 4. React 컴포넌트 · STATUS 10행
npm 패키지              + packages/react  @team-poppang/poppang-design-react · Button · Chip
                        ~ packages/web · scripts/prepare-packages.mjs  + poppang-components.css 복사 · react tsc · 패키지 4개
Android 프로젝트        + android/snippets · settings.gradle.kts  배포 안 함 · :tokens + Compose foundation 컴파일
                        (그대로) android/tokens  배포 모듈 · 그대로
Swift 패키지            바뀌지 않음
저장소 루트 · 스크립트  ~ scripts/check.mjs  주석만: 토큰 6 + 컴포넌트 2
                        ~ package.json · package-lock.json  react-native 0.86.0 · @types/react · snippets:check
                        + scripts/check-snippets.mjs  웹 · RN tsc / --swift 모듈 + 컴포넌트별 (node_modules 없이)
                        ~ scripts/bump-version.mjs  PACKAGES + react · 웹 peer · dist 8파일
                        ~ CHANGELOG.md · STATUS.md · README.md  0.5.0 · 컴포넌트 행 · 로드맵 · 명령
테스트                  + component-spec · component-candidates-sync  오류 코드 6개 · 판정 상태 · 표 = 스펙
                        + fixtures/components · helpers/component-candidates.mjs  잘못된 스펙 6개 · 후보 표 읽기
                        + generator-components · expected 2파일  expected 대조 · 클래스 · 상태 순서
                        ~ generate.test · bump-version.test · helpers/temp-root.mjs  파일 8개 · components 복사 · react 버전 · peer
                        + react-components · packages.test  빌드한 lib SSR 마크업 · exports · pack 목록
                        + examples-lib · components-lib · checks/components  island · inert · 코드 탭 · 복사 · 사양 행
                        + test/snippets.test.mjs  플랫폼 파일 · hex 없음 · 숫자 ⊆ 스펙
                        ~ installation · rules-status · changelog-lib · status-lib · docs-tables  React 좌표 · 0.5.0 · 10행 · 40칸
생성기                  ~ scripts/generate.mjs  파일 6 → 8개 · components/ 없으면 6개
                        + src/generators/components-json.mjs  세트별 ref + 푼 value
                        + src/generators/component-css.mjs  seed recipe식 클래스 · 상태 · px→rem
dist                    + dist/json/components.json  사양 표 · 5차 MCP가 읽음
                        + dist/web/poppang-components.css  .pp-button · .pp-chip
                        ~ dist 토큰 6파일 · test/expected  [REL] 0.5.0 버전 줄
원천                    + components/{app,web}/{button,chip}.yaml  kind: ComponentSpec
                        + src/model/component.mjs  읽기 · 검사 · 같은 세트 토큰으로 풀기
                        (그대로) tokens/app · tokens/web  참조 대상 · 그대로
분석                    + analysis/component-candidates.md  후보 80행 · 사용자 승인(2026-11-29)

흐름: .github/workflows/release.yml → scripts/check-snippets.mjs(--swift), content/components/{button,chip}.mdx · meta.json → ComponentExample.astro · DemoCard.astro(import), ComponentExample.astro · DemoCard.astro → ExamplePreview.tsx(client:visible), ComponentInstall.astro → docs/registry/{ios,android,react-native}(?raw), android/snippets · settings.gradle.kts → android/tokens(project), astro.config · tsconfig · docs/package.json → packages/react(alias), packages/web · scripts/prepare-packages.mjs → packages/react(tsc), scripts/generate.mjs → src/generators/components-json.mjs(호출), src/generators/components-json.mjs → dist/json/components.json(생성), src/generators/component-css.mjs → dist/web/poppang-components.css(생성), src/model/component.mjs → tokens/app · tokens/web(참조 검사), analysis/component-candidates.md → components/{app,web}/{button,chip}.yaml(채택 · 수정 행), installation.mdx · InstallSnippet · lib/status.ts → CHANGELOG.md · STATUS.md · README.md(STATUS.md ?raw)
```

| 레이어 | 추가 | 변경 | 삭제 |
| --- | --- | --- | --- |
| CI · 배포 대상 | 없음 | `.github/workflows/packages.yml`, `.github/workflows/release.yml` | 없음 |
| 문서 사이트 | `docs/src/components/example/ComponentExample.astro`, `docs/src/components/example/DemoCard.astro`, `docs/src/components/example/ExamplePreview.tsx`, `docs/src/components/example/PlatformCode.astro`, `docs/src/components/example/CopyButton.astro`, `docs/src/components/example/widgets.ts`, `docs/src/components/components/ComponentSpecBlock.astro`, `docs/src/components/components/ComponentPlatforms.astro`, `docs/lib/examples.ts`, `docs/lib/components.ts`, `docs/examples/web/button/preview.tsx`, `docs/examples/web/button/variants.tsx`, `docs/examples/web/button/sizes.tsx`, `docs/examples/web/button/disabled.tsx`, `docs/examples/web/chip/preview.tsx`, `docs/examples/web/chip/group.tsx`, `docs/content/components/button.mdx`, `docs/content/components/chip.mdx`, `docs/src/components/example/ComponentInstall.astro`, `docs/registry/ios/PopPangButtonStyle.swift`, `docs/registry/ios/PopPangChip.swift`, `docs/registry/android/PopPangButton.kt`, `docs/registry/android/PopPangChip.kt`, `docs/registry/react-native/PopPangButton.tsx`, `docs/registry/react-native/PopPangChip.tsx`, `docs/examples/ios/button/preview.swift`, `docs/examples/ios/button/variants.swift`, `docs/examples/ios/button/sizes.swift`, `docs/examples/ios/button/disabled.swift`, `docs/examples/ios/chip/preview.swift`, `docs/examples/ios/chip/group.swift`, `docs/examples/android/button/preview.kt`, `docs/examples/android/button/variants.kt`, `docs/examples/android/button/sizes.kt`, `docs/examples/android/button/disabled.kt`, `docs/examples/android/chip/preview.kt`, `docs/examples/android/chip/group.kt`, `docs/examples/react-native/button/preview.tsx`, `docs/examples/react-native/button/variants.tsx`, `docs/examples/react-native/button/sizes.tsx`, `docs/examples/react-native/button/disabled.tsx`, `docs/examples/react-native/chip/preview.tsx`, `docs/examples/react-native/chip/group.tsx` | `docs/content/meta.json`, `docs/astro.config.mjs`, `docs/tsconfig.json`, `docs/package.json`, `docs/content/get-started/installation.mdx`, `docs/src/components/install/InstallSnippet.astro`, `docs/lib/status.ts` | 없음 |
| npm 패키지 | `packages/react/package.json`, `packages/react/tsconfig.json`, `packages/react/.gitignore`, `packages/react/src/Button.tsx`, `packages/react/src/Chip.tsx`, `packages/react/src/index.ts` | `packages/web/package.json`, `packages/web/.gitignore`, `scripts/prepare-packages.mjs`, `packages/tailwind4-theme/package.json`, `packages/react-native/package.json`([REL] 버전) | 없음 |
| Android 프로젝트 | `android/snippets/build.gradle.kts` | `android/settings.gradle.kts` | 없음 |
| 저장소 루트 · 스크립트 | `scripts/check-snippets.mjs` | `scripts/check.mjs`(주석), `scripts/bump-version.mjs`, `package.json`, `package-lock.json`, `CHANGELOG.md`, `STATUS.md`, `README.md` | 없음 |
| 테스트 | `test/component-spec.test.mjs`, `test/component-candidates-sync.test.mjs`, `test/fixtures/components/color-literal/x.yaml`, `test/fixtures/components/platform-invalid/x.yaml`, `test/fixtures/components/ref-cross-set/x.yaml`, `test/fixtures/components/ref-unknown/x.yaml`, `test/fixtures/components/slot-unknown/x.yaml`, `test/fixtures/components/variant-unknown/x.yaml`, `test/helpers/component-candidates.mjs`, `test/generator-components.test.mjs`, `test/expected/components.json`, `test/expected/poppang-components.css`, `test/react-components.test.mjs`, `docs/test/examples-lib.test.ts`, `docs/test/components-lib.test.ts`, `docs/checks/components.check.mjs`, `test/snippets.test.mjs` | `test/generate.test.mjs`, `test/helpers/temp-root.mjs`, `test/packages.test.mjs`, `test/bump-version.test.mjs`, `docs/checks/installation.check.mjs`, `docs/checks/rules-status.check.mjs`, `docs/test/changelog-lib.test.ts`, `docs/test/status-lib.test.ts`, `test/docs-tables.test.mjs`, `test/expected/PPTokens.swift`, `test/expected/PPTokens.kt`, `test/expected/tokens.ts`, `test/expected/poppang-tokens.css`, `test/expected/poppang-tailwind4-theme.css`, `test/expected/tokens.json`([REL] 버전 줄) | 없음 |
| 생성기 | `src/generators/components-json.mjs`, `src/generators/component-css.mjs` | `scripts/generate.mjs` | 없음 |
| dist | `dist/json/components.json`, `dist/web/poppang-components.css` | `dist/ios/PPTokens.swift`, `dist/android/PPTokens.kt`, `dist/react-native/tokens.ts`, `dist/web/poppang-tokens.css`, `dist/web/poppang-tailwind4-theme.css`, `dist/json/tokens.json`([REL] 버전 줄) | 없음 |
| 원천 | `components/app/button.yaml`, `components/app/chip.yaml`, `components/web/button.yaml`, `components/web/chip.yaml`, `src/model/component.mjs` | 없음 | 없음 |
| 분석 | `analysis/component-candidates.md` | 없음 | 없음 |
| 바뀌지 않음 | Swift 패키지 | | |

계획 밖 변경이에요.

| 파일 | 이유 | 결정 번호 |
| --- | --- | --- |
| `docs/checks/rules-status.check.mjs`, `docs/test/status-lib.test.ts`(7단계) | STATUS가 10행이 되어 칸 수(36 → 40)와 행 수(9 → 10) 기대값을 함께 고쳤어요. 7단계 대상 목록에 빠져 있었어요 | D-99 |
| `scripts/check-snippets.mjs`(6단계) | release.yml swift job은 `npm ci` 없이 돌아서, `--swift`가 typescript를 찾지 않게 tsc 찾기를 `--swift` 처리 뒤로 옮겼어요 | D-104 |
| `packages/web/package.json`, `packages/web/.gitignore` | R8(웹 패키지 파일 3개)을 하려면 `files`에 `poppang-components.css`를 더하고 복사본을 git에서 빼야 해요. 3단계 대상 목록에 빠져 있었어요 | D-84 |
| `scripts/check.mjs` | 머리 주석 "dist 파일 6개"를 "토큰 6개 + 컴포넌트 2개"로 고쳤어요. 동작은 그대로예요(파일 수는 `build()` 결과로 셈) | D-83 |
| `test/helpers/component-candidates.mjs` | 토큰 후보 표를 읽는 `test/helpers/candidates.mjs`와 같은 자리에 컴포넌트 후보 표 읽기를 따로 뒀어요. 표 머리 열이 달라 기존 함수를 고치지 않았어요 | D-80 |

### 진행 기록

- 2026-11-29: 사용자가 3차 정리 뒤 "이제그리고 기본적인 컴포넌트들 당근처럼 문서에서 렌더링되게 드리고 코드박스같이"라고 요청했어요. 로드맵(4차 MCP · 5차 컴포넌트)을 물었고 사용자가 컴포넌트를 먼저 하기로 했어요(D-21 순서 바뀜). 렌더링 방식은 "웹 라이브 + 플랫폼별 코드 탭", 기획 방식은 "1~3차와 같게"로 답했어요.
- 2026-11-29: 조사 4건을 띄웠어요(gp-research-app · sonnet): seed-design 컴포넌트 문서 · 스펙, PopPang-iOS, PopPang-AOS, PopPang-RN · FE. 웹은 건너뛰었어요(외부 라이브러리 동작은 seed 저장소 코드로 확인). DesignSystem 저장소는 메인이 직접 확인했어요. 조사 전후 저장소 상태는 같았어요.
- 2026-11-29: 계획(gp-plan · opus)을 받고 검토(gp-review · opus) 판정 "어긋남 12 · 애매 8 · 대조 못 함 1"을 받았어요. 검토: 어긋남 12건 중 12건 반영. `test/helpers/temp-root.mjs`를 2단계 대상에, 6단계 bump 테스트 사본에 `components/`, 7단계에 `docs/test/changelog-lib.test.ts` · `installation.check`(0.5.0 · 패키지 6개), `snippets:check`는 tsc만(Swift는 로컬 · 릴리스 macOS), 후보 표 머리 판정 상태 줄과 sync 테스트, D-86에 3차 D-63과 다른 이유, 한 쪽 구성(D-101 · Q11), Chip disabled를 질문으로(Q10), 8단계 Maven 최소 앱 컴파일 · 눈 확인, R18 STATUS npm 메모, 그림 화살표 `cex→ccss`, "생성기 6개 + names.mjs", seed `CodeBlockTabs.astro:1-25` 줄을 고쳤어요. 애매 중 React 설치 위치(D-102 · Q12), D-88 위젯 JS, `:snippets` include가 릴리스에 주는 영향을 반영했고, 대조 못 함 1건(RN 버전)은 PopPang-RN `package.json`으로 확인했어요.
- 2026-11-29: 사용자가 Q1(Button · Chip) · Q2(웹만 패키지, 앱은 복사 코드) · Q5(가장 가까운 토큰에 매핑)에 답했어요.
- 2026-11-29: 사용자가 "승인"으로 체크리스트를 승인했어요(남은 질문 Q3 · Q4 · Q6 ~ Q12 추천 채택). 기능 폴더를 `01_brief/`에서 `02_process/`로 옮겼어요.
- 2026-11-29: 1단계(후보 표 · 스펙 원천)를 했어요. AI 후보 표 80행을 보여 드렸고 사용자가 "승인"해 머리에 판정 상태를 적었어요(`135c41c`, `feature/design-components` 푸시). 조사 결과의 iOS `RegisterChip` · RN 칩 줄 번호가 실제 파일과 어긋나 각 저장소 커밋에서 다시 열어 맞췄어요.
- 2026-11-29: 2단계(컴포넌트 생성 파일)를 했어요(`9a5a8a2`, 푸시). 생성 파일이 8개가 됐고, `components/`가 없는 저장소 사본(bump-version 테스트)은 토큰 6개만 만들어요. 상태 순서 테스트를 처음에 파일 전체로 비교해 칩 규칙과 섞여 실패했고, 컴포넌트마다 비교하도록 고쳤어요.
- 2026-11-29: 3단계(React 패키지 · 웹 패키지 CSS)를 했어요(`9db01aa`, 푸시). 빌드한 ESM `lib/`를 임시 폴더에서 바로 불러 서버 렌더 마크업을 확인해요(임시 폴더에 저장소 `node_modules`를 링크). 웹 패키지 `package.json` · `.gitignore`는 대상 목록에 없었지만 R8에 필요해 고쳤고 계획 밖 변경에 적었어요.
- 2026-11-29: 4단계(문서 렌더링 틀 · 컴포넌트 쪽)를 했어요(`384bbc0`, 푸시). 헤드리스 Chrome으로 dev 서버를 열어 보니 "코드" 탭에서 미리보기 패널이 숨지 않았고(`display: flex`가 `hidden`을 덮음), 셸의 인라인 `code` 모양이 Shiki 코드 줄마다 칠해졌어요. 두 가지를 카드 안 스타일로 고친 뒤 다시 봤어요. 설치 절은 아직 글과 설치 안내 링크예요. 앱 플랫폼 코드 탭은 5단계에서 예제 파일과 함께 생겨요.
- 2026-11-29: 5단계(앱 코드 · 컴파일 확인)를 했어요(`af2ff8e`, 푸시). 코드 탭이 SwiftUI · Compose · React Native · 웹 4개가 됐어요. Q9의 `react` 19.2.3 고정은 문서 `react-dom` 19.3.1과 충돌해 고정하지 않았어요(D-105). Kotlin은 같은 이름 예제 파일이 겹쳐 컴포넌트별 패키지로 나눴어요. 계획의 Swift 한 번 typecheck 명령은 `import PopPangDesign`과 같은 예제 파일 이름 때문에 통과할 수 없어 Q15로 물었고, 앱이 복사할 구현 코드를 보여 줄 자리가 계획에 없어 Q16으로 물었어요. 사용자가 두 추천을 골라 `--swift`(모듈 + 컴포넌트별, D-104)와 설치 절 구현 코드 카드(D-106)를 더했어요(`c0ed38c`, 푸시).
- 2026-11-29: 6단계(버전 · 릴리스에 React 패키지)를 했어요(`c254f00`, 푸시). 버전 올리기는 `PACKAGES`에 react만 더하면 웹 peer까지 기존 코드가 고쳐요. release.yml swift job은 `npm ci`를 하지 않아서 `check-snippets.mjs`가 `--swift`에서 typescript를 찾지 않게 고쳤어요(계획 밖 변경). `npm publish --dry-run`의 `repository.url` 정규화 경고는 0.4.0 때부터 네 패키지 모두에 있던 것이라 그대로 뒀어요.
- 2026-11-29: 7단계(설치 안내 · CHANGELOG · STATUS · README)를 했어요(`405fe01`, 푸시). 설치 쪽 웹 절 아래 "4. React 컴포넌트", CHANGELOG 0.5.0, STATUS "컴포넌트" 행을 더했어요. 플랫폼 표 칸 수 · 행 수를 고정한 검사 두 개가 대상 목록에 없어 계획 밖 변경으로 고쳤어요.
- 2026-11-29: 사용자가 "승인하고머지배포"라고 해서 8단계를 했어요. PR #4를 merge commit `e463985`로 합치고, 드라이런 뒤 실제 릴리스로 0.5.0을 배포했어요(`c6089e6`, 태그 `v0.5.0`). React 패키지가 처음 GitHub Packages에 올라갔고, 릴리스 swift job의 앱 Swift typecheck가 처음 돌아 통과했어요. 받는 쪽 확인(npm 4개 SSR · SPM · Maven 최소 앱)과 공개 사이트 눈 확인을 마쳤어요. 배포 전 `npm view` 실패 확인은 인증 없이 돌아 의미가 없었다는 것을 배포 뒤에 알았고, 그대로 적었어요. 진행 중에 사용자가 "앱 컴포넌트는 왜 패키지에 안 넣나, seed는 어떻게 하나"를 물어서, seed 저장소에는 SwiftUI · Compose 코드가 없고 웹만 패키지 + 복사 snippet을 함께 쓴다는 점과 D-85 · D-15를 설명했어요.
- 2026-11-29: 사용자가 정리를 승인했어요. 기능 폴더를 `02_process/`에서 `03_release/`로 옮기고 릴리스 노트 `v0.5.0.md`를 썼고, 합친 브랜치 `feature/design-components`를 지웠어요(로컬 · 원격).

### 버전 히스토리

| 날짜 | 내용 |
| --- | --- |
| 2026-11-29 | 처음 작성. 조사 4건 · 계획 · 검토 반영, Q1 · Q2 · Q5 답 반영 |
| 2026-11-29 | 승인 반영(Q3 · Q4 · Q6 ~ Q12 추천 채택), 기능 폴더를 `02_process/`로 옮김 |
| 2026-11-29 | 1단계 완료(`135c41c`) |
| 2026-11-29 | 2단계 완료(`9a5a8a2`) |
| 2026-11-29 | 3단계 완료(`9db01aa`) |
| 2026-11-29 | 4단계 완료(`384bbc0`) |
| 2026-11-29 | 5단계 완료(`af2ff8e` · `c0ed38c`), Q15 · Q16 답(D-104 · D-106), D-105 |
| 2026-11-29 | 6단계 완료(`c254f00`) |
| 2026-11-29 | 7단계 완료(`405fe01`) |
| 2026-11-29 | 8단계: PR #4 합침(`e463985`), 0.5.0 배포(`c6089e6`, 태그 `v0.5.0`) · 받는 쪽 확인 |
| 2026-11-29 | 배포: v0.5.0(`c6089e6`), `03_release/`로 옮김, 릴리스 노트 |
