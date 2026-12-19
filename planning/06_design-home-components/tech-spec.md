# Poppang Design 6차: 홈 화면 컴포넌트 · 컴포넌트 개요

- 프로젝트: design-system (PopPang-DesignSystem)
- 브랜치: PopPang-DesignSystem `feature/design-home-components` (main `e46c970`에서 땀, PR #6 merge `76db438`), 이어서 `feature/design-component-gallery` (PR #7 merge `a12f390`), `feature/design-overview-grid` (PR #8 merge `34a1d97`), `feature/design-overview-polish` (PR #10 merge `1cc73d9`), `fix/docs-mobile-width` (PR #11 merge `6290c8b`), `fix/overview-tile-panel` (PR #12 merge `2e38cb3`), `fix/overview-no-panel` (PR #13 merge `6e7f1ce`), `feature/design-docs-seed-look` (main `6e7f1ce`에서 땀)
- 상태: 구현 중 (단계 15/16, `9d95069`, 0.7.0 배포됨 `5efd6f8` 태그 `v0.7.0`, 8단계 iOS 시뮬레이터 눈 확인만 남음) 2026-12-19
- 작성일: 2026-12-01
- 출처: 사용자 요청(2026-12-01) "현재 ios기준 팝팡 홈화면에서 사용하는 컴포넌트들 웹에추가하고싶고, seed design처럼 여러 컴포넌트 한눈에 보고싶어", "popoang designsystem이야 착각이야", "응 디자인시스템에서 다시 기획해", "승인 진행해", "second brain이 아니라 poppang-designsystem에서 폴더만들어서 추가해 기획 거기에 모을거야", "기획대로 진행해 한브랜치에서", "이해안가는게 컴포넌트아니니 왜 홈화면이라는섹션으로 들어가니? 그리고 seed design처럼 여러컴포넌트를 한눈에 볼수있는화면도있으면좋겠다고했지만 지금은 각 섹션에서 각 UI만있잖아", "전체보기부분 seed design처럼 배치하고싶어", "왜 지역옆에 점선네모박스니", "https://seed-design.io/components 이거처럼 우리도컴포넌트 전체보기 좀 이쁘게보이고싶", "region, sortbutton은 왜 그림자없니 … 모바일로보면 헤더 양옆에 여백이너무없어", "탭바는 그림자 넣었으면서버튼은왜어안넣었니", "2로해", "흰바탕에 그림자는 굳이 라고 생각해서 고민이네 다시 복구하는거어떄", "머지까지", "기존 그림자 받침있던 헤더바같은건 유지해야지 즉 머지전으로복귀하는거야", (2026-12-19) "당근 참고해서 우리도 비슷하게 할건데 아직 어색한부분이 많아 … 당근처럼 고급스럽게 하고싶어", "Pretendard 싣고 PR까지 올려줘"
- 같은 내용: `tech-spec.html`

PopPang-iOS(`origin/main` `36c5d09`) 홈 화면이 쓰는 컴포넌트 10개(내비게이션 바 1, 섹션 헤더 3, 카드 3, 버튼 3)를 PopPang-DesignSystem에 넣는 기능이에요. 값은 앱 세트 후보 표 → `components/app/*.yaml` → `dist/json/components.json` 한 줄기로 들어가요. 문서 사이트는 이 값으로 iOS 모양 그대로 미리보기를 그려요. 사이드바 컴포넌트는 출처가 아니라 종류(버튼 · 칩, 카드, 헤더, 내비게이션)로 묶고, Seed Design 컴포넌트 목록처럼 12개(Button · Chip 포함)를 미리보기 칸과 이름의 카드 격자로 한눈에 보는 전체 보기 쪽 `components/overview`도 더해요. 문서 사이트의 틀 · 홈 · 글꼴(Pretendard)도 Seed Design 문서 사이트를 참고해 맞춰요. 웹 React 패키지와 앱 패키지는 바꾸지 않아요.

## 한눈에 보기: 목표 · 구조 · 개요 · 경계

PopPang-DesignSystem `e46c970`, PopPang-iOS `36c5d09` 기준이에요.

### ① 목표: iOS 홈 컴포넌트 10개를 문서 사이트에서 iOS 값 그대로 그려요

![① 목표: iOS 홈 컴포넌트 10개를 문서 사이트에서 iOS 값 그대로 그려요](images/overview-1.svg)

```text
PopPang-iOS 36c5d09 홈 → 문서 사이트 미리보기
+ 카드 3   + 헤더 3   + 내비게이션 바 1   + 버튼 3 (지역 · 정렬 · 위로 가기)
Best 194×271 · Coming 283×138 · Grid 172.5 (이미지 217)
컴포넌트 2 (Button · Chip) ──▶ 컴포넌트 12
미리보기 폭 390 · iOS 1pt = CSS 1px · 값이 다르면 iOS를 따라요
```

- 대상은 홈 화면 코드가 직접 그리는 10개예요. 시트와 광고 셀은 빼요(④).
- 값의 기준은 PopPang-iOS `36c5d09`예요. SDUI v0 예제와 Spec 1.x 값이 달라도 iOS를 따라요(D-2, D-11).
- Grid 카드 폭은 화면 폭에서 나와요. 미리보기 폭 390에서 (390 − 15×2 − 15) / 2 = 172.5예요.

### ② 구조: 값은 후보 표 → 앱 스펙 → components.json → CSS 변수 한 줄기로만 흘러요

![② 구조: 값은 후보 표 → 앱 스펙 → components.json → CSS 변수 한 줄기로만 흘러요](images/overview-2.svg)

```text
~ component-candidates.md
  ↓
+ components/app/*.yaml   (platforms: [ios])
  ↓
npm run generate
  ↓
~ components.json ──▶ + --pp-app-* 변수
그대로: 토큰 83개 · tokens/ · dist/web · packages/
```

- 후보 표 행이 먼저예요. 스펙 YAML은 후보 표와 같아야 하고 `component-candidates-sync` 검사가 봐요.
- 미리보기 CSS는 hex · px를 쓰지 않고 `var(--pp-app-*)`만 써요. 변수 값은 `components.json` 해석값에서 와요(D-6).
- 새 토큰은 없어요. 토큰 83개, `dist/web/*`, `packages/`는 그대로예요(D-15).

### ③ 전체 보기: Seed Design 목록처럼 컴포넌트 12개를 카드 격자로 한눈에 봐요

![③ 전체 보기: Seed Design 목록처럼 컴포넌트 12개를 카드 격자로 한눈에 봐요](images/overview-3.svg)

```text
components/overview = 전체 보기 (Seed Design 컴포넌트 목록 배치)
[미리보기 칸 16:9] [미리보기 칸 16:9] [미리보기 칸 16:9]   3열(좁으면 2 · 1열)
 BestPopupCell      Button             Chip               이름순
 ... 카드 12장, 누르면 /components/<id>/
사이드바는 종류별 묶음(버튼 · 칩, 카드, 헤더, 내비게이션)
```

- 전체 보기 쪽은 `docs/content/components/overview.mdx`(`/poppang-design/components/overview/`)이고, 사이드바 컴포넌트 맨 위에 있어요.
- 카드는 연한 미리보기 칸(대표 모습 하나, 정적)과 이름뿐이에요. 미리보기는 `overview-tiles.tsx`에 있고, 빠진 id가 있으면 빌드가 멈춰요(D-25).
- 사이드바 종류 묶음은 `docs/lib/component-kinds.ts`예요(D-23).

### ④ 경계: 패키지는 그대로이고, 시트·광고·상태 화면은 그리지 않아요

![④ 경계: 패키지는 그대로이고, 시트·광고·상태 화면은 그리지 않아요](images/overview-4.svg)

```text
그리지 않는 것                      대신 그리는 것
- 지역 · 정렬 시트 2개              S-Core Dream → system-ui (약관에서 웹 임베드 확인 전까지)
- HomeNativeAdGridCell(광고)        SF Symbol 3 → 선 아이콘
- 홈 전체 스크롤 · 헤더 고정        팝업 이미지 → 자리표시 그림
- 찜 · 지역 · 정렬 API
- 로딩 · 빈 · 오류 · 다크
- packages/ 변경 · 새 토큰
iOS PNG 7개는 복사해 mask로 색을 입혀요 (Q4)
```

- 시트는 README 로드맵 "7차 이후: 컴포넌트 더하기(토스트 · 시트 · 다이얼로그 등)"에 맞춰 이번에 넣지 않아요.
- 로딩 · 빈 · 오류 표시는 iOS 홈 화면 코드에 없어요. 쪽에 "iOS 홈에 없음"으로 적어요.

## 요약

iOS 홈 컴포넌트 10개를 앱 세트 스펙으로 넣고, 문서 사이트에 미리보기 쪽 10개와 컴포넌트 개요 쪽 하나를 더해요. 문서 사이트 틀 · 홈 · 자리표시 그림을 다듬고 문서 글꼴 Pretendard를 실어요. 구현은 2026-12-01에 승인을 받았어요.

### 범위

| 구분 | 내용 |
| --- | --- |
| 한다 | 후보 표 행과 `components/app/<id>.yaml` 10개(`platforms: [ios]`), `components.json` 2 → 12, 미리보기 함수 · 컴포넌트, 홈 컴포넌트 쪽 10개, 개요 쪽, 사이드바 · 첫 쪽 · README · STATUS 메모 · CHANGELOG, 문서 틀(절 메뉴 · 모바일 메뉴 · 목차 현재 위치 · 앞뒤 쪽 · 바닥글) · 홈 · 자리표시 그림, 문서 글꼴 Pretendard |
| 안 한다 | 웹 React 패키지 export, iOS · Android · RN 패키지와 `docs/registry`, 지역 · 정렬 시트, 광고 셀, 홈 전체 화면 조립(스크롤 · 헤더 고정 · 페이징), 찜 · 지역 · 정렬 API, 로딩 · 빈 · 오류 · 다크, S-Core Dream 파일과 그 `@font-face`, 문서 사이트 다크 모드 · 검색 모달 · 배포 구조(7차 기획 PR #14), 새 토큰, README:18 1~5차 문구 정리 |
| 정하지 않은 것 | Android · RN 홈 값과 앱 플랫폼 구현, 웹 제품(PopPang-FE)이 쓸지, 0.7.0 릴리스 시점, 약관 확인 뒤 S-Core Dream으로 바꾸는 방법 |

### 남은 결정

구현 승인(2026-12-01) 때 아래 추천을 모두 채택했어요.

| 번호 | 질문 | 추천 |
| --- | --- | --- |
| Q1 | 이 기획을 6차로 두고 llms.txt · 문서 MCP · Skill을 7차로 미룰까요? | 네 |
| Q2 | 홈 컴포넌트를 문서 사이트 미리보기로만 두고 React 패키지에는 넣지 않을까요? | 네 |
| Q3 | 홈 10개 후보 표 판정을 AI 제안 그대로 승인할까요? | 네 |
| Q4 | iOS PNG 7개는 복사해 쓰고, SF Symbol 3개는 자리표시로 둘까요? | 네 (공개 사이트라 디자이너 확인 한 번) |
| Q5 | 팝업 이미지는 `main-gray4` 자리표시로 그릴까요?(그림은 D-35) | 네 |
| Q6 | 대체 글꼴은 `system-ui, sans-serif`로 할까요? | 네 |
| Q7 | 홈 스펙 색은 팔레트 토큰을 참조할까요? | 네 |
| Q8 | 미리보기 폭을 390으로 할까요? | 네 |
| Q9 | 컴포넌트 id를 iOS 타입 이름의 kebab-case로 할까요? | 네 |
| Q10 | 개요와 홈 컴포넌트를 테크 스펙 하나로 둘까요? | 네 |
| Q11 | README:18에 6차 기획 위치(`planning/`)만 덧붙일까요? | 네 |
| Q12 | CHANGELOG에 `## 0.7.0` 절만 쓰고 릴리스는 따로 할까요? | 네 |
| Q13 | STATUS는 새 행 대신 기존 `컴포넌트` 행 메모에만 적을까요? | 네 |

### 확인 못 한 것

| 무엇 | 왜 못 했나 | 영향 받는 곳 | 확인할 방법 |
| --- | --- | --- | --- |
| S-Core Dream 웹 임베드 허용 | Spec 약관 표에서 웹폰트 조항을 찾지 못했어요. DesignSystem에는 약관도 파일도 없어요 | R12, D-3, Q6 | Spec `assets/S-Core-Dream-License.txt` 원문과 배포처 약관 |
| iOS PNG의 그림 · 해상도(@1x~3x) · 템플릿 렌더링 여부 · 사용 허락 | 파일을 열어 보지 않았어요 | R5~R12, Q4 | `Assets.xcassets/*/Contents.json`과 PNG 열기, 디자이너 확인 |
| SF Symbol의 웹 사용 조건 | 조사하지 않았어요 | R5, R7, Q4 | Apple SF Symbols 사용 조건 |
| 공개 문서 사이트에 앱 아이콘을 올려도 되는지 | 팀 정책 근거가 없어요 | R12 | 디자이너 · 팀 확인 |
| PopPangListKit 스크롤 · 헤더 고정 · 페이징 | 외부 패키지라 소스가 `Projects` 아래에 없어요 | 범위 밖(전체 화면 조립) | 패키지 소스 |
| 홈의 로딩 · 빈 · 오류 표시 | iOS 홈 화면 코드에 그리는 곳이 없어요(`isLoading`, `errorMessage`는 상태에만 있음) | R16 | 디자이너 확인 |
| 문서 사이트 다크 모드 | `global.css` · `shell/`을 grep만 했어요 | R16 | `global.css` 전체 읽기 |
| SwiftUI `HStack` 기본 간격 | iOS 코드에 값이 없어요 | D-21, R6, R7 | 시뮬레이터 캡처에서 간격을 재요 |
| 미리보기가 iOS 홈 화면과 같은지(나란히 비교) | 이번에는 문서 쪽 브라우저 캡처만 봤어요 | 8단계 눈 확인 | iOS 시뮬레이터 390 캡처와 대조 |
| 줄 높이 1.551 · 1.151이 실제 iOS 화면과 같은지 | Spec 문서 값만 봤어요 | D-9 | 8단계 시뮬레이터 캡처 비교 |
| Safari · Firefox에서 모바일 메뉴(`popover`)와 목차 현재 위치(`:target-current`)가 어떻게 보이는지 | Chrome에서만 봤어요 | R17, D-33 | 두 브라우저에서 Button 쪽을 열어요 |
| Android 홈 값 | 조사 범위 밖이에요 | D-7(`platforms: [ios]`) | PopPang-AOS 홈 조사 |
| Seed Design 개요 쪽 모양 | `/react/components`가 404였어요. 저장소 `docs`(Gatsby · Storybook)와 지금 사이트 구성이 다를 수 있어요 | R14(모양은 이 기획이 정해요) | 브라우저로 seed-design.io 확인 |
| README:18 경로와 second-brain 폴더(`03_release/01~05`)가 다름 | 저장소 밖 구조가 바뀌었어요 | Q11 | second-brain README와 대조 |
| `component-candidates.md` 인용(`UIConstants.swift:13` 등)이 지금 iOS와 같은지 | DesignSystem 조사에서 다른 저장소를 대조하지 않았어요 | R1 | 1단계에서 `36c5d09`와 대조 |

## 개념 정리

| 개념 | 한 줄 뜻 | 이 기능에서 왜 필요한가 | 자세한 곳 |
| --- | --- | --- | --- |
| 앱 세트 · 웹 세트 | 앱 세트는 iOS 값(`main-orange` #FF7A00 등), 웹 세트는 FE 값(brand #E8503C 등)이고 서로 독립이에요 | 홈 컴포넌트는 앱 세트만 쓰고, 문서 셸과 Button · Chip 미리보기는 웹 세트예요. 한 쪽에 두 세트가 같이 보여요 | 근거 1 |
| 앱 컴포넌트 미리보기 | 문서 사이트 안에서만 그리는 iOS 값 React 미리보기예요. 패키지로 내지 않아요 | "웹에 추가"를 웹 React 패키지로 오해하지 않게 해요 | D-5, D-12 |
| 추천 팝업 카드 (Best) | 194×271 포스터 카드. 코드 `best`, 서버 `random`, 헤더 문구 "님을 위한 팝업"이 같은 것이에요 | 이름이 세 가지라 본문은 "Best 카드"로 써요 | 근거 2 |
| 오픈 예정 카드 (Coming) | 283×138 가로 카드와 D-day. 섹션 id `comming`(철자 그대로), 서버 `upcoming`이 같은 것이에요 | 본문은 "Coming 카드"로 써요 | 근거 2 |
| 팝업 그리드 카드 (Grid) | 2열 카드와 찜 하트. 지역 · 정렬 필터 결과 목록이에요 | 폭이 화면 폭에서 나와서 미리보기 폭을 정해야 해요 | 근거 2 |
| 정의 키 · 상태 | `base:enabled`, `base:pressed`, `base:selected`(찜 켬) | 찜 켬 · 끔과 눌림을 스펙에 담아요 | 근거 1 |
| 해석값 | `components.json`의 `{ref, value}`예요. 미리보기는 `value`만 `--pp-app-<슬롯>-<속성>`으로 써요 | 값이 원천 한 줄기로만 와요 | D-6 |
| 굵기 숫자 | S-Core Dream 파일 번호(3~9)예요. 웹에서는 ×100(Black 9 → 900) | 앱 세트 굵기가 파일 번호로 저장돼요 | 근거 1 |
| 줄 높이 두 방식 | `ppStyleFont` · `ppStyleFontFixedSpacing` 글자는 1.551배, 방식 없는 `.font(.scdream)` 글자는 1.151배예요 | 대체 글꼴에서도 iOS와 상자 높이가 같아요. 앱 세트 `$line-height.ratio` 1.4는 iOS가 더하는 값이에요 | 근거 3 |
| 그림자 blur | CSS blur는 iOS `applyShadow`의 blur 값 그대로예요(SwiftUI radius는 blur ÷ 2) | Coming 13, Grid 찜 3, 위로 가기 4를 iOS와 맞춰요 | 근거 2 |
| 짧은 주소 | `roadAddress`를 공백으로 나눈 앞 두 낱말("서울 성동구 성수동" → "서울 성동구") | 카드 3종의 주소 글자예요 | 근거 2 |
| D-day 문구 | 오늘 0시와 시작일 0시의 차이가 1 이상이면 "오픈 D-N", 아니면 "오늘 오픈" | Coming 카드 예시예요. SDUI v0("진행 중")와 달라요 | 근거 2 |
| 아이콘 색 입히기 | PNG를 CSS mask로 쓰고 배경색에 스펙 색을 넣어요 | iOS가 템플릿 렌더링으로 찜 · 주소 · 위로 가기 색을 바꿔요 | 근거 2 |
| 카탈로그 데이터 (`catalog.json`) | PopPang-SDUI-Spec 릴리스 파일이에요. 이 기능의 개요 쪽과 다른 것이에요 | 이름이 겹쳐서 구분해요 | 근거 4 |

## 요구사항과 동작

| 번호  | 조건                      | 결과                                                                                                                                                                                                                                              | 예외 · 비고                                                                | 결정                |
| --- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------- |
| R1  | 홈 컴포넌트 10개를 후보 표에 넣을 때  | `analysis/component-candidates.md`에 `<id> · 앱 세트` 절 10개가 있어요. 행마다 iOS 값과 `파일:줄`, 제안 값, 판정, SDUI v0 차이 메모가 있어요                                                                                                                                   | AOS · RN · FE 열은 "—". 판정은 Q3                                           | D-7, Q3           |
| R2  | 후보 표에서 채택 · 수정한 행이 있으면  | `components/app/<id>.yaml` 10개(`set: app`, `platforms: [ios]`)가 후보 표와 같고 `component-candidates-sync`가 통과해요                                                                                                                                      | 색은 팔레트 참조, 토큰에 없는 치수는 `Npx`, Black 굵기는 숫자 `9`                          | D-7, D-8, D-15    |
| R3  | `npm run generate`를 돌리면 | `components.json` 컴포넌트가 12개예요. 홈 10개는 `sets.app`만 있어요. `poppang-components.css`와 토큰 파일은 그대로예요                                                                                                                                                   | 생성기 코드는 바꾸지 않아요. CSS 생성기는 web 세트만 읽어요                                  | D-6               |
| R4  | 미리보기가 값을 쓸 때            | `docs/lib/app-preview.ts`가 해석값을 `--pp-app-<슬롯>-<속성>` 변수로 바꿔요. 굵기는 ×100, 그림자는 색 · 투명도 · x · y · blur를 하나로 합쳐요                                                                                                                                    | 미리보기 CSS에는 hex · px가 없어요(검사)                                           | D-6, D-9, D-10    |
| R5  | 내비게이션 바 미리보기            | 높이 55, 위 여백 10, 좌우 15예요. "POP PANG"은 20, 굵기 9, `main-orange`, 줄 높이 1.551, 자간 0.02em이에요. 오른쪽은 검색(`SearchDark` 25), 알림(`Bell` 20, 안쪽 10, 반경 6), 제보 자리(21×21, 안쪽 10, y −1.5, `sub-black`) 순이에요                                                     | 예는 "일반"과 "관리자"(제보 관리 `tray.full` 자리 추가). 누르면 0.95배 · 불투명도 0.85 · 100ms | D-9, Q4           |
| R6  | 섹션 헤더 3종 미리보기           | Best: 닉네임 Bold 15 `main-orange` + "님을 위한 팝업" Bold 15 `main-black`. Coming: "COMING SOON" Medium 11 `main-orange`, 간격 3, "오픈 예정 팝업" Bold 15, 오른쪽 `navigationButton` 16×16. Filter: 지역명과 구 Medium 17(줄 높이 1.551), 오른쪽에 지역 버튼(leading −10)과 정렬 버튼  | Filter 예는 "전체"와 "서울 성동구", 닉네임 예는 "홍길동"                                 | D-9, D-11         |
| R7  | 지역 · 정렬 버튼 미리보기         | 알약 모양이에요. Light 10 `main-gray`와 `chevron.down` 10×10 자리, 안쪽 위아래 8 · 좌우 10, 최소 너비 지역 60 · 정렬 80, 배경 `sub-white`, 반경 17, 테두리 1 `main-gray5`                                                                                                       | 정렬 글자 예는 "최신순". 시트는 열지 않아요                                             | D-16, Q4          |
| R8  | 위로 가기 버튼 미리보기           | 지름 52 원, `sub-white`, 그림자 `sub-black` 0.05 · 0/4 · blur 4, `TopAnchor` 20 `main-black`이에요                                                                                                                                                       | 홈에서는 오른쪽 20 · 아래 20에 놓여요. 보임 · 숨김 페이드는 그리지 않아요                         | D-10              |
| R9  | Best 카드 미리보기            | 194×271, 직각이에요. 아래 높이 100 그라데이션(`main-black` 0 → 0.5 → 1, 위치 0 / 0.52 / 0.83), 안쪽 11, 제목 Bold 15 `sub-white` 한 줄 말줄임, `Address` 15 + 주소 Medium 12 `main-gray5`(간격 2)                                                                            | 예는 기본과 긴 제목                                                            | D-8, D-11         |
| R10 | Coming 카드 미리보기          | 283×138, 반경 5, `sub-white`, 테두리 `main-gray3` 0.05, 그림자 `main-gray3` 0.2 · 0/0 · blur 13이에요. 이미지 94.4×118(반경 5, 바깥 10), 글자 간격 5 · 위아래 15로 D-day Bold 11 `main-orange`, 이름 Medium 13(줄 제한 없음), 주소 Regular 11 `main-gray`                          | D-day는 남은 일수 1 이상이면 "오픈 D-N", 아니면 "오늘 오픈"(지난 날짜 포함). 예는 D-3과 오늘 오픈     | D-10, D-11        |
| R11 | Grid 카드 미리보기            | 폭 172.5, 이미지 높이 217이에요. 찜 25×25(바깥 10), 켬 `favorite_fill` `main-orange` · 끔 `favorite` `sub-white`, 그림자 `main-black` 0.25 · 0/1 · blur 3. 주소 Regular 12 `main-black`(위 10), 이름 Medium 14 한 줄(위 5), 기간 Regular 12 `main-gray` 자간 −1(위 5)         | 기간은 "yy.MM.dd - yy.MM.dd". 찜 켬은 `base:selected`                        | D-11, Q8          |
| R12 | 아이콘 · 이미지 · 글꼴          | PNG 7개(Address, favorite, favorite_fill, TopAnchor, navigationButton, SearchDark, Bell)는 복사해 mask로 색을 입혀요. SF Symbol 3개(`square.and.pencil`, `tray.full`, `chevron.down`)는 같은 크기 자리표시, 팝업 이미지는 앱 팔레트 색으로 직접 그린 자리표시 그림 4종(`PopupArt.tsx`), 글꼴은 `system-ui, sans-serif`예요 | `circle` · `circle_filled`는 시트를 빼서 쓰지 않아요. 문서가 공개 사이트라 아이콘도 공개돼요       | D-3, D-35, Q4, Q5, Q6   |
| R13 | 홈 컴포넌트 쪽 10개            | `docs/content/components/<id>.mdx`(`/components/<id>/`)가 `ComponentPlatforms`, `AppComponentPreview`(코드 탭 없음), `ComponentSpecBlock set="app"`, iOS 원본 위치 문장으로 이루어져요                                                                                             | MDX에 hex · px 없음. 쪽 머리 플랫폼은 iOS 하나                                     | D-12              |
| R14 | 전체 보기 쪽 | `components/overview`가 Seed Design 컴포넌트 목록처럼 `components.json`의 모든 컴포넌트를 이름순 카드 격자(3열, 좁으면 2 · 1열)로 그려요. 카드는 16:9 미리보기 칸(대표 모습, 정적 · inert)과 이름이고, 누르면 `/components/<id>/`예요 | 미리보기가 없는 id가 있으면 빌드가 실패해요. Button · Chip 미리보기는 웹 세트 React 컴포넌트예요 | D-25, D-17 |
| R15 | 사이드바와 안내 | `meta.json`의 컴포넌트 아래에 "전체 보기"와 종류별 묶음(`---버튼 · 칩---` · `---카드---` · `---헤더---` · `---내비게이션---`)이 있고, `index.mdx`에 전체 보기 링크가 있어요. README 폴더 줄 · 로드맵 · `:18`, STATUS `컴포넌트` 행 메모, CHANGELOG `## 0.7.0` 절이 이 기능을 적어요 | 출처(홈 화면)로 묶지 않아요. 차수는 Q1, 기획 위치는 Q11, STATUS는 Q13, 릴리스는 Q12 | D-23, Q1, Q11, Q12, Q13 |
| R16 | 경계                      | 토큰 83개, `packages/`, `dist/web/`, `docs/examples`, `docs/registry`는 바뀌지 않아요. 기존 `['button','chip']` 검사는 그대로 통과해요                                                                                                                                | 로딩 · 빈 · 오류 · 다크는 쪽에 "iOS 홈에 없음"으로 적어요                                 | D-5, D-14, D-15   |
| R17 | 문서 쪽을 열면 | 머리 메뉴에 절 3개(시작하기 · 기초 · 컴포넌트)가 있고 사이드바는 지금 절의 쪽만 보여요. 좁은 화면에서는 메뉴 버튼이 쪽 23개를 모두 보여 줘요. 목차는 지금 읽는 절을 표시하고, 본문 끝에 앞뒤 쪽 링크와 바닥글이 있어요 | 셸에 JS를 더하지 않아요(`popover` · CSS `:target-current`). 색은 웹 세트 `--pp-*`를 섞은 `--docs-*`예요 | D-33 |
| R18 | 홈을 열면 | 제목 · 소개 · 링크 2개(컴포넌트 보기 · 설치 안내) 아래에 홈 컴포넌트로 꾸민 앱 화면, 기초 카드, 토큰 세트 안내가 보여요. 색 · 타이포 · 간격 · 반경 쪽은 토큰 값으로 그린 표지로 시작해요 | 홈에는 사이드바와 목차가 없어요 | D-33, D-35 |
| R19 | 글꼴이 깔리지 않은 기기에서 문서를 열면 | 문서 글자가 Pretendard로 보여요. 글꼴은 사이트 안의 나눈 woff2 92개 중 쓰는 글자의 조각만 받고, 오기 전에는 시스템 글꼴로 보여요(`font-display: swap`). 타이포 쪽에서 라이선스 원문을 열 수 있어요 | 앱 미리보기는 `system-ui`(Q6), S-CoreDream 파일은 싣지 않아요(D-3) | D-34 |

## 구현 설계

![홈 화면 컴포넌트 · 컴포넌트 개요 쪽 아키텍처 (안)](images/design-home-components-arch-plan.svg)

```text
범례 (안): + 추가   ~ 변경   - 삭제   (그대로) 바꾸지 않고 씀   지운 멤버는 [-…-]

문서 사이트 docs/                 + ComponentOverview  components/overview.mdx · 카드 12장 · 목록은 components.json에서
                                  + components/home/*.mdx  홈 컴포넌트 쪽 10개
                                  + AppComponentPreview.astro  DemoCard 재사용 · 코드 탭 없음 · island 없음
                                  + app-preview/*  미리보기 React 10개 · CSS는 var()만 · 아이콘 PNG 7개
                                  + app-preview.ts  해석값 → --pp-app-* 변수
                                  (그대로) ComponentSpecBlock  set="app" 사양 표
                                  (그대로) components.ts  getComponent · componentPlatforms
                                  ~ meta.json · index.mdx  사이드바 개요 · 홈 화면 (iOS) 10개 · 첫 쪽 개요 링크
                                  + app-components · overview · sidebar-home.check.mjs  빌드 결과 검사
웹 React 소스 packages/react/src  (그대로) Button · Chip  개요 썸네일로 그대로 씀
생성물 dist/                      ~ components.json  컴포넌트 2 → 12 · poppang-components.css 그대로
생성기·검사 src/ · test/          ~ generator-components · component-spec 테스트  id 12개 · 홈은 app 세트 · ios만
                                  (그대로) component.mjs · components-json.mjs  코드 변경 없음
컴포넌트 스펙 components/app      + components/app/*.yaml  홈 10개 · platforms [ios]
토큰 원천 tokens/app              (그대로) tokens/app/  팔레트 · 글자 크기 · 간격 참조 · 토큰 83개 그대로
후보 표 analysis/                 ~ component-candidates.md  홈 10개 앱 세트 행
앱 구현 원문 docs/registry        바뀌지 않음
iOS·Android 패키지                바뀌지 않음

흐름: components/home/*.mdx → AppComponentPreview.astro(미리보기), components/home/*.mdx → ComponentSpecBlock(사양 표), AppComponentPreview.astro → app-preview/*(그림), ComponentOverview → app-preview/*(썸네일), ComponentOverview → Button · Chip(썸네일), ComponentOverview → components.ts(목록 · 플랫폼), app-preview/* → app-preview.ts(CSS 변수), app-preview.ts → components.json(해석값 읽기), ComponentSpecBlock → components.ts(specRows), components.ts → components.json(읽기), component.mjs · components-json.mjs → components/app/*.yaml(읽기 · 검사), component.mjs · components-json.mjs → components.json(npm run generate), components/app/*.yaml → tokens/app/($ 참조), components/app/*.yaml → component-candidates.md(candidates-sync)
```

### 레이어별로 둘 것

기준은 PopPang-DesignSystem `origin/main` `e46c970`이에요.

| 레이어 | 추가 | 변경 | 그대로 씀 |
| --- | --- | --- | --- |
| 후보 표 | — | `analysis/component-candidates.md`(홈 10개 앱 세트 절, 판정 머리 문장) | 기존 Button · Chip 행 |
| 컴포넌트 스펙 | `components/app/{home-navigation-bar, home-best-header, home-coming-header, home-filter-header, region-button, sort-button, home-top-anchor-button, best-popup-cell, coming-popup-cell, grid-popup-cell}.yaml` | — | `components/app/button.yaml` · `chip.yaml`, `components/web/*` |
| 토큰 원천 | — | — | `tokens/app/`(팔레트 `color.yaml:11-43`, 간격 `dimension.yaml:25-37`), 토큰 83개 |
| 생성기 · 검사 | — | `test/generator-components.test.mjs:20-26`(id 12개, 웹 세트 없는 컴포넌트 분기), `test/component-spec.test.mjs:12,15-19,21-26`(목록 · 플랫폼 · 상태 기대), 기대 파일 `test/expected/components.json`(`test/helpers/app-model.mjs:8`) | `src/model/component.mjs`(`:52-54` 플랫폼 부분 집합 허용), `src/generators/components-json.mjs`, `component-css.mjs`(web만, `:65`) |
| 생성물 | — | `dist/json/components.json`(2 → 12) | `dist/web/poppang-components.css`, `poppang-tokens.css`, 나머지 `dist/` |
| 웹 React 소스 | — | — | `packages/react/src` `Button` · `Chip`(개요 썸네일) |
| 앱 구현 원문 | — | — | `docs/registry/*` |
| 문서 사이트 | `docs/lib/app-preview.ts`, `docs/src/components/app-preview/*.tsx · *.css · icons/*.png · format.ts`, `docs/src/components/components/AppComponentPreview.astro` · `ComponentOverview.astro` · `overview-thumbnails.tsx`, `docs/content/components/home/*.mdx`(10), `docs/content/components/overview.mdx`, `docs/checks/{app-components, overview, sidebar-home}.check.mjs`, `docs/test/app-preview-{lib, controls, cards}.test.*`, `docs/test/helpers/literals.ts` | `docs/content/meta.json`, `docs/content/index.mdx`, `docs/test/content-literals.test.ts`(`findLiterals`를 헬퍼에서 가져옴) | `ComponentSpecBlock.astro`, `ComponentPlatforms.astro`, `DemoCard.astro`, `docs/lib/components.ts`, `components.check.mjs` |
| iOS · Android 패키지 | — | — | `Package.swift`, `android/` |
| 저장소 문서(레이어 밖) | — | `README.md`(폴더 줄 `:46`, 로드맵 `:206-207`, `:18`), `STATUS.md`(`:15` 컴포넌트 행 메모, `:16` MCP 차수), `CHANGELOG.md`(`## 0.7.0`) | `.github/workflows/*` |

### 데이터 · 값 · 렌더 설계

- **홈 컴포넌트를 어디에 낼지 (D-5)**: 문서 사이트 안 미리보기로만 둬요. React 패키지로 내면 웹 제품이 앱 값(#FF7A00)을 쓰게 돼 웹 세트(#E8503C, `tokens/web/color.yaml:25-27`)와 부딪히고 공개 API가 돼요. 앱 패키지까지 내는 안은 Android 홈 값을 확인하지 못해 범위 밖이에요.
- **iOS 값을 웹에서 쓰는 법 (D-6)**: `components.json` 해석값을 미리보기가 `--pp-app-*` 인라인 변수로 넣어요. 대안 셋은 이래요.
  - 앱 세트 토큰을 웹 CSS로도 내보내기: 색 · 크기 토큰만 풀리고 194×271 같은 치수는 따로 필요해요. 생성기 · check · README의 "8개"도 고쳐야 해요.
  - 웹 세트에 새 토큰 넣기: 앱 값이 두 곳에 복사되고 FE 기준 웹 세트와 83 고정값이 깨져요.
  - 갤러리 전용 CSS에 hex 쓰기: 원천과 어긋나도 잡는 검사가 없어요.
- **렌더 (D-12, D-16)**: 홈 쪽은 새 `AppComponentPreview.astro`가 `DemoCard`를 다시 써서 정적으로 그려요. `ComponentExample`은 `docs/examples/web` 예제와 "웹" 코드 탭을 요구해서, 미리보기 코드를 웹 사용 예로 잘못 보여 줄 수 있어요. 상태는 나란히 놓고 눌림만 CSS `:active`로 그려요.
- **검사 범위 (D-14)**: 새 검사는 대상 id를 `components.json`에서 골라요(`sets`가 `app`뿐인 것). 기존 `describe.each(['button','chip'])`(`components.check.mjs:25`), `examples-lib`, `snippets` 목록은 그대로 둬요. `component-spec.test.mjs`와 `generator-components.test.mjs`는 홈 스펙이 들어가면 실패하므로 1단계에서 같이 고쳐요.

## 결정과 질문

### 결정

| 번호 | 결정 | 이유 | 정한 사람 · 날짜 | 반영한 곳 |
| --- | --- | --- | --- | --- |
| D-1 | 대상 저장소는 PopPang-DesignSystem `e46c970`이에요 | 처음 PopPang-SDUI로 잘못 잡았고, 사용자가 "디자인시스템에서 다시 기획해"라고 했어요 | 사용자 · 2026-12-01 | 머리, 전체 |
| D-2 | 값의 기준은 PopPang-iOS `36c5d09`예요. SDUI v0 · Spec 1.x와 다르면 iOS를 따라요 | 요청 "ios기준" | 사용자 · 2026-12-01 | R5~R12, D-11 |
| D-3 | S-Core Dream은 약관에서 웹 임베드 허용을 확인하기 전에는 넣지 않고 대체 글꼴을 써요 | 재배포 무료는 확인했지만 웹폰트 조항은 못 찾았어요 | 사용자 · 2026-12-01 | R12, ④ |
| D-4 | 대체됨: D-18. 기획 문서는 second-brain `design-system/01_brief/06_design-home-components/`에 둬요 | 저장소 README:18이 기획 위치를 second-brain으로 적어요 | 메인(저장소 관례) · 2026-12-01 | — |
| D-5 | 홈 컴포넌트는 문서 사이트 미리보기로만 두고 React 패키지에는 넣지 않아요 | 위 "데이터 · 값 · 렌더 설계"의 대안 비교 | 계획 추천 · Q2 | R13, R16 |
| D-6 | 앱 값은 `components.json` 해석값을 `--pp-app-*` 변수로 넣어 쓰고, 구조 CSS는 `var()`만 써요 | 생성기 · `dist/` 파일 수 · 토큰 83개가 그대로이고 값이 한 줄기로 와요 | 계획 추천 · Q2 | R3, R4 |
| D-7 | 스펙은 `components/app/<id>.yaml`, `platforms: [ios]`에 두고 후보 표 행을 먼저 둬요 | 저장소 관례(`README.md:16`, `component-candidates.md:3`)예요. 검사기(`component.mjs:52-54`)는 부분 집합을 허용하지만 `component-spec.test.mjs:15-19`가 세 플랫폼을 요구해서 1단계에서 같이 고쳐요 | 계획 추천 | R1, R2 |
| D-8 | 색은 iOS 원색 이름 그대로 팔레트를 참조해요(`$color.palette.main-orange` 등) | 홈 코드는 `Color.mainOrange` 같은 원색 이름을 써요. 역할 `text-on-brand`(#F1F1F1)는 Best 제목 `bestPostTitle`(#FFFFFF)과 어긋나요 | 계획 추천 · Q7 | R2, R9 |
| D-9 | 줄 높이는 `ppStyleFont` 계열 1.551, 방식 없는 글자 1.151이에요. 자간은 `ppStyleFont` 0.02em, Grid 기간 −1이에요 | iOS DSKit은 글꼴 기본 줄 높이 1.151 위에 크기 × 0.4를 더해요(Spec `tokens/README.md:67`) | 계획 추천 | R4~R6 |
| D-10 | 그림자 CSS blur는 iOS `applyShadow`의 blur 값을 그대로 써요 | `applyShadow`가 blur를 SwiftUI radius(blur ÷ 2)로 바꿔요(`View+DSKit.swift:27-40`) | 계획 추천 | R8, R10, R11 |
| D-11 | 출처가 다르면 iOS를 따라요: Coming 그림자 `main-gray3` 0.2 blur 13, 찜 25, 지난 날짜 "오늘 오픈", Coming 이름 줄 제한 없음, 주소 아이콘 `Address`, Coming 화살표 `navigationButton` 16 | D-2를 값마다 적용했어요. SDUI v0 값은 근거 2 · 5에 남겨요 | 계획 추천(D-2에서 나옴) | R6, R9~R11 |
| D-12 | 대체됨: D-19. 홈 컴포넌트 쪽은 새 `AppComponentPreview.astro`(DemoCard 재사용, 코드 탭 · island 없음)로 그려요 | `ComponentExample`은 웹 예제와 "웹" 코드 탭이 있어야 해요(`ComponentExample.astro:17-27`) | 계획 추천 | R13 |
| D-13 | 대체됨: D-24. 개요 목록은 `components.json`에서 읽고, 썸네일 대응표에 빠진 id가 있으면 오류를 내요 | 손으로 고칠 목록(`['button','chip']` 같은)을 늘리지 않아요 | 계획 추천 | R14 |
| D-14 | 새 검사는 대상 id를 `components.json`에서 골라요. 기존 하드코딩 검사는 그대로 두고, `generator-components.test.mjs:20-26`과 `component-spec.test.mjs:12,15-19,21-26`만 고쳐요 | 기존 검사는 설치 카드 7탭처럼 웹+앱 컴포넌트 쪽 구조를 봐요(`components.check.mjs:25,43,76`). 홈 쪽은 구조가 달라요 | 계획 추천(검토 반영) | R14, R16 |
| D-15 | 토큰을 더하지 않아요. Black은 숫자 `9`, 11 · 2 · 3 · 17 · 6 · 94.4 같은 값은 `Npx`로 써요 | 글자 크기 · 굵기 3~6 · 간격 · 반경 5는 앱 세트에 있고, 83 고정값(`tokens.check.mjs:32`, `tokens-lib.test.ts:17,54`)도 그대로예요 | 계획 추천 | R2, R16 |
| D-16 | 미리보기는 정적으로 그리고, 상태는 나란히, 눌림만 CSS `:active`로 그려요 | 찜 API · 시트 · 스크롤 동작은 범위 밖이고, island가 없으면 hydrate 검사도 필요 없어요 | 계획 추천 | R7 |
| D-17 | 개요 쪽 경로는 `docs/content/components/overview.mdx`(`/poppang-design/components/overview/`)예요 | `meta.json`이 쪽을 명시 slug로 등록해요(`meta.json:3-19`) | 계획 추천 | R14 |
| D-19 | 홈 컴포넌트 쪽 미리보기는 `AppComponentPreview.astro`가 정적 React 컴포넌트 `AppExamples`(예 목록 `examples.tsx`)를 그려요. DemoCard는 쓰지 않고 같은 모양의 카드를 둬요 | DemoCard는 코드 탭 슬롯이 늘 있어요. `.astro` 식 안에 React 요소를 바로 넣으면 그려지지 않아서(5단계 첫 빌드에서 확인) 목록 전체를 React 컴포넌트 하나로 그려요 | 메인 · 2026-12-01 | R13, `3841df3` |
| D-20 | 홈 컴포넌트는 `root` 슬롯을 요구하지 않아요. `generator-components` 테스트는 Button · Chip만 `root`를 보고, 홈은 슬롯이 하나 이상인지 봐요 | `home-best-header` · `home-filter-header`는 iOS 코드에 root에 해당하는 고정 값이 없어요. 값을 지어내지 않으려고 검사를 나눴어요 | 메인 · 2026-12-01 | R2, `dda86dd` |
| D-21 | SwiftUI `HStack` 기본 간격(지역 · 정렬 버튼 글자와 화살표 사이, 필터 머리 요소 사이)은 `0.5em`으로 비슷하게 그려요 | iOS 코드에 값이 없어 스펙에 넣지 않았어요. 확인 못 한 것에 남겨요 | 메인 · 2026-12-01 | R6, R7, `db46d6e` |
| D-22 | 버전 목록이 고정된 검사 두 곳(`changelog-lib.test.ts`, `installation.check.mjs`)에 0.7.0을 더하고, 첫 쪽 개요 링크는 다른 안내 링크처럼 상대 경로(`components/overview/`)로 검사해요 | CHANGELOG에 `## 0.7.0`을 쓰면 두 검사가 실패해요(5차도 같은 테스트를 같이 고쳤어요). 첫 쪽 MDX 링크는 상대 경로로 그려져요 | 메인 · 2026-12-01 | R15, `25735cd` |
| D-23 | 컴포넌트는 출처가 아니라 종류로 묶어요. 사이드바는 컴포넌트 아래 "전체 보기"와 버튼 · 칩, 카드, 헤더, 내비게이션 묶음이고, 쪽 주소는 모두 `/components/<id>/`예요. 묶음은 `docs/lib/component-kinds.ts` 하나예요 | 사용자 지적 "컴포넌트아니니 왜 홈화면이라는섹션으로 들어가니?". 출처(iOS 홈 화면)는 쪽의 "원본" 절에만 적어요 | 사용자 · 2026-12-01 | R13, R15, `2e62cd3` |
| D-24 | 대체됨: D-25. 전체 보기는 썸네일 카드 격자 대신 갤러리예요. 한 쪽에 모든 컴포넌트를 종류별 절로, 실제 크기와 변형(예 목록)까지 그려요. 예가 없는 id가 있으면 빌드가 멈춰요 | 사용자 지적 "seed design처럼 여러컴포넌트를 한눈에 볼수있는화면". 작은 썸네일 카드는 한눈에 보는 화면으로 읽히지 않았어요 | 사용자 · 2026-12-01 | R14, `2e62cd3` |
| D-25 | 전체 보기는 Seed Design 컴포넌트 목록(`seed-design.io/docs/components`, 2026-12-01 캡처) 배치를 따라요. 3열 카드 격자, 카드 = 연한 16:9 미리보기 칸 + 이름, 이름순, 종류별 절 없음. 미리보기는 `overview-tiles.tsx`에 id마다 하나예요 | 사용자 요청 "전체보기부분 seed design처럼 배치하고싶어". Seed 목록은 3열 카드에 미리보기와 이름만 있고 이름순이에요 | 사용자 · 2026-12-01 | R14, `fa5bced` |
| D-26 | SF Symbol 3개(`chevron.down`, `square.and.pencil`, `tray.full`)는 점선 자리표시 대신 같은 뜻의 단순한 선 아이콘을 직접 그려(`sf-icons.tsx`, 24 × 24, currentColor) 스펙 크기 · 색으로 그려요. SF Symbol 그림은 베끼지 않아요 | 사용자 지적 "왜 지역옆에 점선네모박스니". 점선 상자가 깨진 그림처럼 보였어요 | 사용자 · 2026-12-01 | R5, R7, R12, `21405a6` |
| D-27 | 목차(h2 · h3)가 없는 쪽은 오른쪽 목차 칸을 빼고 본문을 넓혀요. 전체 보기는 제목을 크게, 미리보기 칸을 중립 회색으로, 미리보기를 칸에 맞춰 키워요 | 사용자 요청 "seed-design.io/components 이거처럼 … 이쁘게". Seed 목록은 넓은 본문 · 큰 제목 · 회색 칸 · 크게 보이는 미리보기예요 | 사용자 · 2026-12-01 | R14, `21405a6` |
| D-28 | 좁은 화면(40rem 이하)에서 쪽이 화면 밖으로 밀리지 않게 해요. 본문 열 `minmax(0, 1fr)`, `.docs-main` `min-width: 0`, 본문 안 긴 코드 줄바꿈, 사이트 헤더는 원천 버전을 숨기고 검색창을 남은 폭에 맞춰요. 화면 폭 미리보기 틀은 `min(390, 100%)`예요 | 사용자 지적 "모바일로보면 헤더 양옆에 여백이너무없어". 390 폭에서 표 · 390 미리보기 · 긴 경로 때문에 문서 폭이 528 ~ 630으로 늘어 오른쪽 여백이 사라졌어요(DevTools 흉내로 잼) | 사용자 · 2026-12-02 | R13, R14, `0cef36a` |
| D-29 | RegionButton · SortButton에는 그림자를 넣지 않아요 | iOS 코드에 그림자가 없어요(흰 바탕 · `mainGray5` 1pt 테두리, `RegionButton.swift:28-34`). 문서는 iOS 값 그대로 보여 줘요(D-2) | 메인 · 2026-12-02(사용자 질문에 답함) | R7 |
| D-30 | 대체됨: D-31. 전체 보기의 모든 칸은 같은 흰 받침(둥근 흰 판 + 옅은 그림자) 위에 컴포넌트를 올려요. 받침은 문서의 보여 주는 틀이고 컴포넌트 값이 아니에요 | 사용자 질문 "탭바는 그림자 넣었으면서 버튼은 왜 안 넣었니"에 화면 폭 컴포넌트에만 받침을 깔았던 탓이라 답했고, 사용자가 "모든 칸에 같은 받침"(2번)을 골랐어요 | 사용자 · 2026-12-02 | R14, `10775ea` |
| D-31 | 대체됨: D-32. 전체 보기 칸에는 받침 · 그림자를 두지 않아요. 버튼 · 칩 · 카드는 회색 칸 위에 컴포넌트만, 화면 폭 컴포넌트(헤더 · 내비게이션 바)만 iOS 홈 배경(`subWhite`) 흰 띠 위에 그려요(그림자 · 둥근 모서리 없음) | 사용자 "흰바탕에 그림자는 굳이". 세 안(PR #12 되돌리기 · 받침 모두 빼고 흰 띠 · 그림자만 빼기) 중 추천안(흰 띠)으로 "머지까지" 진행했어요. 흰 띠는 앱 홈 배경이라는 근거가 있어요 | 사용자 · 2026-12-02 | R14 |
| D-32 | 전체 보기는 PR #12 머지 전(`6290c8b`) 모습으로 돌아가요. 화면 폭 컴포넌트(헤더 · 내비게이션 바)만 흰 판 · 그림자 위에, 버튼 · 칩 · 카드는 칸 위에 컴포넌트만 둬요 | 사용자 "기존 그림자 받침있던 헤더바같은건 유지해야지 즉 머지전으로복귀하는거야". D-31(흰 띠, 그림자 없음)은 머지 전에 멈췄어요 | 사용자 · 2026-12-02 | R14 |
| D-33 | 문서 틀은 Seed Design 문서 사이트처럼 중립 색 · 넓은 여백 · 큰 제목으로 두고, 머리 메뉴가 절 3개를 골라 사이드바는 지금 절만 보여요. 모바일 메뉴는 HTML `popover`, 목차 현재 위치는 CSS만으로 해요. "규칙과 지원" 묶음의 쪽은 시작하기(플랫폼 지원 · 설치 · 변경 기록)와 기초(통일 규칙)로 나눠요 | 사용자 요청 "당근처럼 고급스럽게". 2차 결정 34(셸 JS는 검색 하나)와 35(셸 색은 `--pp-*`)를 지켜요. Seed의 그림 · 글은 가져오지 않아요 | 방향 사용자, 세부 메인 · 2026-12-19 | R17, R18, `529d4df` |
| D-34 | 문서 글꼴 Pretendard 1.3.9의 나눈 woff2 92개와 라이선스 원문을 `docs/src/fonts/pretendard/`에 두고 사이트가 직접 내줘요. `@font-face` 이름은 웹 세트 토큰과 같은 `Pretendard`예요. 2차 결정 42(글꼴 파일 넣지 않음)를 Pretendard만 대체해요 | 패키지의 `LICENSE.txt`가 SIL OFL 1.1이라 원문과 함께 다시 배포할 수 있어요. CDN은 방문자마다 외부 요청이 생기고, npm 의존성은 풀면 98MB라 쓰지 않아요. 조각은 모두 3.1MB이고 확인한 쪽 4개는 255 ~ 333KB만 받아요 | 사용자 · 2026-12-19 ("Pretendard 싣고") | R19, `9d95069` |
| D-35 | 팝업 이미지 자리에는 회색 면 대신 앱 팔레트 색으로 직접 그린 그림 4종(라이프스타일 · 디저트 · 패션 · 캐릭터)을 넣어요. 테두리가 옅은 RegionButton · SortButton은 흰 면 위에 놓아요 | 회색 무대 위의 회색 자리표시는 빈 칸처럼 보였어요. 운영 이미지를 올리지 않는 Q5의 이유는 그대로예요 | 메인 · 2026-12-19 | R12, R18, `529d4df` |
| D-18 | 기획 문서는 PopPang-DesignSystem 저장소 `planning/` 폴더에 모아요. 이 기능은 `planning/06_design-home-components/`예요 | 사용자가 기획을 저장소 안에 모으기로 했어요. `docs/`는 Astro 사이트 루트라 쓰지 않아요. 번호 06은 1~5차 다음 차수예요 | 사용자 · 2026-12-01 | 이 폴더, `CLAUDE.md` `## global-planning` |

### 질문

| 번호 | 질문 | 추천 | 이유 | 답 |
| --- | --- | --- | --- | --- |
| Q1 | 이 기획을 6차(`06_design-home-components`)로 두고 llms.txt · 문서 MCP · Skill을 7차로 미룰까요? | 네. 저장소 README 로드맵(`:206-207`), STATUS MCP 행(`:16`), second-brain `design-system/README.md:7`의 "6차"를 "7차"로 고쳐요 | 6차는 폴더 없이 "다음"으로만 적혀 있어요. 문서 MCP가 새 컴포넌트까지 담으려면 뒤에 하는 편이 나아요 | 승인 때 추천 채택 (사용자 "기획대로 진행해 한브랜치에서", 2026-12-01) |
| Q2 | 홈 컴포넌트를 문서 사이트 미리보기로만 두고 React 패키지에는 넣지 않을까요(D-5, D-6)? | 네 | 웹 세트 독립 규칙을 지키고, 공개 API와 패키지 릴리스 부담이 없어요. 나중에 패키지로 내도 스펙은 다시 써요 | 승인 때 추천 채택 (사용자 "기획대로 진행해 한브랜치에서", 2026-12-01) |
| Q3 | 홈 10개 후보 표 판정을 AI 제안 그대로 승인할까요? | 네. 5차처럼 "사용자 승인(날짜)"을 머리에 적어요 | `component-candidates.md:6` 선례가 있고 값이 iOS 코드 그대로예요 | 승인 때 추천 채택 (사용자 "기획대로 진행해 한브랜치에서", 2026-12-01) |
| Q4 | iOS PNG 7개는 복사해 쓰고, SF Symbol 3개는 같은 크기 자리표시로 둘까요?(자리표시는 D-26으로 바뀜) | 네. 공개 사이트라 디자이너에게 한 번 확인받아요 | 저장소에 아이콘이 하나도 없고, SF Symbol 웹 사용 조건은 확인하지 못했어요 | 승인 때 추천 채택 (사용자 "기획대로 진행해 한브랜치에서", 2026-12-01) |
| Q5 | 팝업 이미지는 `main-gray4` 자리표시로 그릴까요?(회색 면은 D-35의 그림으로 바뀜) | 네. 쪽에 "iOS Grid 로딩 자리표시는 `sub-white`"를 적어요 | 공개 문서에 운영 이미지를 올리지 않아요. iOS 로딩 자리표시 `sub-white`(`GridPopupCell.swift:85-89`)는 흰 배경에서 이미지 자리가 안 보여요. Spec `PPImage`도 같은 색이에요 | 승인 때 추천 채택 (사용자 "기획대로 진행해 한브랜치에서", 2026-12-01) |
| Q6 | 대체 글꼴은 문서 셸과 같은 `system-ui, sans-serif`로 할까요?(문서 셸은 D-34로 Pretendard를 실음. 앱 미리보기는 답 그대로) | 네 | Pretendard도 파일이 실려 있지 않아 결국 system-ui로 그려져요(`global.css:11`) | 승인 때 추천 채택 (사용자 "기획대로 진행해 한브랜치에서", 2026-12-01) |
| Q7 | 홈 스펙 색은 역할이 아니라 팔레트 토큰을 참조할까요(D-8)? | 네 | iOS 홈 코드가 원색 이름을 써요 | 승인 때 추천 채택 (사용자 "기획대로 진행해 한브랜치에서", 2026-12-01) |
| Q8 | 미리보기 기준 폭을 390으로 할까요? | 네 | Spec 스크린샷 촬영 폭이 390이고, Grid 카드 폭이 화면 폭으로 정해져요 | 승인 때 추천 채택 (사용자 "기획대로 진행해 한브랜치에서", 2026-12-01) |
| Q9 | 컴포넌트 id를 iOS 타입 이름의 kebab-case(`grid-popup-cell` 등)로 할까요? | 네 | 토큰 이름 규칙(iOS 이름 kebab-case)과 같아서 iOS 원본을 바로 찾아요 | 승인 때 추천 채택 (사용자 "기획대로 진행해 한브랜치에서", 2026-12-01) |
| Q10 | 개요와 홈 컴포넌트를 테크 스펙 하나로 둘까요? | 네. 8단계 안에 들어가요 | 개요 썸네일이 홈 미리보기 컴포넌트를 다시 써서 서로 기대요 | 승인 때 추천 채택 (사용자 "기획대로 진행해 한브랜치에서", 2026-12-01) |
| Q11 | README:18에 6차 기획 위치(`planning/06_design-home-components`)만 덧붙이고 1~5차 문구는 그대로 둘까요? | 네. 1~5차를 `planning/`으로 옮길지는 따로 정해요 | `readme-docs.test.ts:15-19`가 1 · 2차 문자열을 검사해요 | 승인 때 추천 채택 (사용자 "기획대로 진행해 한브랜치에서", 2026-12-01) |
| Q12 | CHANGELOG에 `## 0.7.0` 절만 쓰고 릴리스 실행은 따로 할까요? | 네 | 문서는 main push 때 배포되고 패키지 내용은 바뀌지 않아요 | 승인 때 추천 채택 (사용자 "기획대로 진행해 한브랜치에서", 2026-12-01) |
| Q13 | STATUS에는 새 행 대신 기존 `컴포넌트` 행(`STATUS.md:15`) 메모에 홈 미리보기를 적을까요? | 네 | `docs/lib/status.ts:5`가 행 10개로 고정이라 새 행은 쪽에 나오지 않아요. 늘리면 `docs-tables` · `status-lib` · `rules-status` 검사 4곳을 같이 고쳐야 해요 | 승인 때 추천 채택 (사용자 "기획대로 진행해 한브랜치에서", 2026-12-01) |

## 개발 체크리스트

검증 명령: `npm test` (package.json:15), `npm run generate` (package.json:16), `npm run check` (package.json:17), `npm run docs:build` (package.json:19), `npm run docs:check` (package.json:20), `npm run packages:build` (package.json:21), `npm run snippets:check` (package.json:22). 린트 스크립트는 없어요.

### 1. 후보 표 · 앱 스펙 · components.json (R1, R2, R3)

대상: 후보 표 `analysis/component-candidates.md`, 컴포넌트 스펙 `components/app/<홈 10개>.yaml`, 생성물 `dist/json/components.json`, 생성기·검사 `test/generator-components.test.mjs` · `test/component-spec.test.mjs`와 기대 파일 `test/expected/components.json`

건드리지 않을 것: `tokens/`, `components/web/`, `dist/web/*`, `src/`, `packages/`, `docs/`

완료 조건: `npm test` 종료 코드 0, `npm run check` 종료 코드 0

- [x] 검사 먼저: `generator-components.test.mjs:20-26`(id 12개, Button · Chip은 `['app','web']`, 홈 10개는 `['app']`와 `platforms ['ios']`, 웹 세트 없는 컴포넌트 분기)과 `component-spec.test.mjs:12,15-19,21-26`(목록 · 플랫폼 · 상태 기대)을 바꿔요. 지금 코드에서 `npm test -- generator-components component-spec` 종료 코드 1이 나와야 해요 — 확인: 실패 `npx vitest run test/generator-components.test.mjs test/component-spec.test.mjs` 종료 코드 1 → 통과 종료 코드 0 (`dda86dd`)
- [x] 후보 표에 홈 10개 `· 앱 세트` 절을 더해요. 행은 iOS 값과 `파일:줄`(PopPang-iOS 기준 커밋), 제안 값(팔레트 참조, `Npx`, 숫자 `9`), 판정(Q3), SDUI v0 차이 메모예요 — 확인: `npx vitest run test/component-candidates-sync.test.mjs` 종료 코드 0 (`dda86dd`)
- [x] YAML 10개를 써요. 슬롯 속성 이름은 camelCase예요(`width`, `height`, `gap`, `paddingTop`, `lineHeight`, `letterSpacing`, `shadowColor`, `shadowOpacity`, `shadowX`, `shadowY`, `shadowBlur` 등) — 확인: `npm test` 종료 코드 0 (`dda86dd`)
- [x] `npm run generate`를 돌리고 기대 파일을 갱신해요. `npm test -- component-candidates-sync` 종료 코드 0을 확인해요 — 확인: `npm run check` 종료 코드 0, `npm test` 종료 코드 0 (`dda86dd`)

### 2. 해석값 → CSS 변수 함수 (R4)

대상: 문서 사이트 `docs/lib/app-preview.ts`, `docs/test/app-preview-lib.test.ts`

건드리지 않을 것: `docs/lib/components.ts`, `dist/`, `components/`

완료 조건: `npm test -- app-preview-lib` 종료 코드 0

- [x] 검사 먼저: `appVars('grid-popup-cell')`에 찜 크기 25, `home-navigation-bar` 제목 굵기 900, 그림자 합성 문자열(`main-black` 0.25 · 0/1 · blur 3), 줄 높이 1.551 · 1.151이 나오는지 보는 테스트를 써요. 모듈이 없어 종료 코드 1이 나와야 해요 — 확인: 실패 `npx vitest run docs/test/app-preview-lib.test.ts` 종료 코드 1 → 통과 종료 코드 0 (`c306025`, 슬롯 이름 kebab-case 수정 `263b5d8`)
- [x] `appVars(id, { definition, state })`를 구현해요. 굵기 ×100, 그림자 합성, `--pp-app-<슬롯>-<속성>` 이름을 만들어요 — 확인: `npx vitest run docs/test/app-preview-lib.test.ts` 종료 코드 0 (`263b5d8`)

### 3. 내비게이션 바 · 헤더 · 버튼 미리보기 7개 (R5, R6, R7, R8)

대상: 문서 사이트 `docs/src/components/app-preview/{HomeNavigationBar, HomeBestHeader, HomeComingHeader, HomeFilterHeader, RegionButton, SortButton, HomeTopAnchorButton}.tsx · .css`, `docs/src/components/app-preview/icons/{SearchDark, Bell, navigationButton, TopAnchor}.png`, `docs/test/app-preview-controls.test.*`, `docs/test/helpers/literals.ts`, `docs/test/content-literals.test.ts`(import만)

건드리지 않을 것: 카드 3개 파일, `docs/lib/`, `docs/content/`, `packages/`

완료 조건: `npm test -- app-preview-controls content-literals` 종료 코드 0

눈 확인: 5단계 쪽에서 390 프레임으로 iOS 홈 위쪽과 비교해요

- [x] 검사 먼저: 7개의 정적 렌더에 `pp-app-<id>` 클래스가 있는지, 7개 CSS 파일에 `findLiterals` 결과가 0인지 보는 테스트를 써요. 파일이 없어 종료 코드 1이 나와야 해요 — 확인: 실패 `npx vitest run docs/test/app-preview-controls.test.ts docs/test/content-literals.test.ts` 종료 코드 1 → 통과 종료 코드 0 (`db46d6e`)
- [x] `findLiterals`를 `docs/test/helpers/literals.ts`로 옮기고 `content-literals.test.ts`가 가져다 쓰게 해요(테스트 파일 import로 `describe`가 두 번 돌지 않게) — 확인: `npx vitest run docs/test/content-literals.test.ts` 종료 코드 0 (`db46d6e`)
- [x] 7개 컴포넌트와 CSS를 써요(`var(--pp-app-*)`만, 글꼴 `system-ui, sans-serif`, 눌림 `:active` 0.95배 · 0.85 · 100ms) — 확인: `npx vitest run docs/test/app-preview-controls.test.ts` 종료 코드 0 (`db46d6e`)
- [x] PNG 4개를 복사하고 mask로 색을 입혀요. SF Symbol 3개는 같은 크기 자리표시예요(Q4) — 확인: 눈 확인 `/poppang-design/components/home/home-navigation-bar/`에서 검색 · 알림 아이콘과 SF 자리표시가 보여요 (`263b5d8` 뒤 빌드)

### 4. 카드 미리보기 3개 (R9, R10, R11, R12)

대상: 문서 사이트 `docs/src/components/app-preview/{BestPopupCell, ComingPopupCell, GridPopupCell}.tsx · .css`, `format.ts`(짧은 주소 · D-day · 기간), `icons/{Address, favorite, favorite_fill}.png`, `docs/test/app-preview-cards.test.*`

건드리지 않을 것: 3단계 파일, `docs/lib/`, `docs/content/`

완료 조건: `npm test -- app-preview-cards` 종료 코드 0

- [x] 검사 먼저: 테스트를 써요. 지금은 파일이 없어 종료 코드 1이 나와야 해요. 확인할 것은 다음과 같아요 — 확인: 실패 `npx vitest run docs/test/app-preview-cards.test.ts` 종료 코드 1 → 통과 종료 코드 0 (`722045a`)
  - `format.ts`: "서울 성동구 성수동" → "서울 성동구", 남은 3일 → "오픈 D-3", 0일과 −2일 → "오늘 오픈", 기간 "25.12.01 - 25.12.31" 형식. 기준일은 인자로 받아 빌드 결과가 늘 같아요
  - 카드 3개의 렌더 클래스
  - CSS 리터럴 0
- [x] 카드 3개를 구현해요. Best 그라데이션, Coming 그림자와 0.05 테두리, Grid 폭 172.5와 찜 켬 · 끔(`aria-pressed`)이에요 — 확인: `npx vitest run docs/test/app-preview-cards.test.ts` 종료 코드 0 (`722045a`)
- [x] 팝업 이미지 자리표시는 `main-gray4`예요(Q5) — 확인: 눈 확인 `/poppang-design/components/home/grid-popup-cell/`에서 회색 자리표시와 찜 끔 · 켬이 보여요 (`722045a`)

### 5. 홈 컴포넌트 쪽 10개 (R13)

대상: 문서 사이트 `docs/src/components/components/AppComponentPreview.astro`, `docs/content/components/home/<id>.mdx`(10개), `docs/checks/app-components.check.mjs`

건드리지 않을 것: `docs/content/meta.json`, `index.mdx`, 기존 `components/button.mdx` · `chip.mdx`, `components.check.mjs`

완료 조건: `npm run docs:build && npm run docs:check -- app-components` 종료 코드 0, `npm test -- content-literals` 종료 코드 0

눈 확인: `npm run docs:dev` → `/poppang-design/components/home/grid-popup-cell/`에서 찜 끔 · 켬 카드 두 장과 앱 세트 사양 표가 보여요. `/poppang-design/components/home/home-navigation-bar/`에서 일반 · 관리자 두 예가 보여요

- [x] 검사 먼저: `app-components.check.mjs`를 써요. 쪽이 없어 실패해야 해요. 확인할 것은 다음과 같아요 — 확인: 실패 `npm run docs:build && npm run docs:check -- app-components` 종료 코드 1 → 통과 종료 코드 0 (`3841df3`)
  - `components.json`에서 `sets`가 `app`뿐인 id마다 쪽이 있어요
  - `pp-app-<id>` 클래스가 있어요
  - `data-spec-row="app"` 수가 정의 값 수와 같아요
  - `data-install-card`와 `ExamplePreview` island가 없어요
  - `data-support-platform="ios"`만 있어요
- [x] `AppComponentPreview.astro`를 써요. DemoCard 미리보기 칸만 쓰고 390 프레임이에요 — 확인: `npm run docs:check -- app-components` 종료 코드 0 (`3841df3`, D-19)
- [x] MDX 10개를 써요. 미리보기 예, 사양 표, iOS 원본 위치, "로딩 · 빈 · 오류 상태는 iOS 홈에 없음"을 넣고 hex · px는 쓰지 않아요 — 확인: `npx vitest run docs/test/content-literals.test.ts` 종료 코드 0 (`3841df3`)

### 6. 컴포넌트 개요 쪽 (R14)

대상: 문서 사이트 `docs/content/components/overview.mdx`, `docs/src/components/components/ComponentOverview.astro`, `overview-thumbnails.tsx`, `docs/checks/overview.check.mjs`

건드리지 않을 것: `meta.json`, 5단계 파일, `packages/react/src`

완료 조건: `npm run docs:build && npm run docs:check -- overview` 종료 코드 0

눈 확인: `/poppang-design/components/overview/`에서 "기본 컴포넌트" 2장과 "홈 화면 (iOS)" 10장 카드가 썸네일과 함께 보이고, 카드를 누르면 각 쪽으로 가요

- [x] 검사 먼저: `overview.check.mjs`를 써요. 쪽이 없어 실패해야 해요. 카드 수가 `components.json` 컴포넌트 수(12)와 같은지, 링크마다 `out/`에 쪽이 있는지, 썸네일이 `inert` · `aria-hidden`인지 봐요 — 확인: 실패 `npm run docs:check -- overview` 종료 코드 1 → 통과 `npm run docs:build && npm run docs:check -- overview` 종료 코드 0 (`1100137`)
- [x] 썸네일 대응표를 만들어요. 빠진 id가 있으면 빌드 오류예요(D-13). Button · Chip은 React 패키지 컴포넌트를 정적으로 그려요 — 확인: `npm run docs:check -- overview` 종료 코드 0 (`1100137`)
- [x] `ComponentOverview.astro`와 `overview.mdx`를 써요 — 확인: 눈 확인 `/poppang-design/components/overview/`에서 기본 컴포넌트 2장 · 홈 화면 (iOS) 10장 카드가 보여요 (`1100137`)

### 7. 사이드바 · 안내 연결 (R15)

대상: 문서 사이트 `docs/content/meta.json` · `docs/content/index.mdx` · `docs/checks/sidebar-home.check.mjs`, 저장소 문서 `README.md` · `STATUS.md` · `CHANGELOG.md`, second-brain `design-system/README.md`(Q1)

건드리지 않을 것: 5 · 6단계 MDX와 컴포넌트, `docs/test/readme-docs.test.ts`의 기대 문자열(1 · 2차), `docs/lib/status.ts`(Q13)

완료 조건: `npm test` 종료 코드 0, `npm run docs:build && npm run docs:check` 종료 코드 0

- [x] 검사 먼저: `sidebar-home.check.mjs`를 써요. 사이드바에 개요와 홈 10개 링크가 있는지, 첫 쪽에 개요 링크가 있는지 봐요. 지금은 실패해야 해요 — 확인: 실패 `npm run docs:check -- sidebar-home` 종료 코드 1 → 통과 `npm run docs:check` 종료 코드 0 (`25735cd`)
- [x] `meta.json`에 `components/overview`와 `---홈 화면 (iOS)---` 10개를 넣고, `index.mdx`에 개요 안내를 더해요 — 확인: `npm run docs:build && npm run docs:check` 종료 코드 0 (`25735cd`)
- [x] README 폴더 줄(`:46`), 로드맵 6 · 7차(`:206-207`, Q1), `:18` 6차 위치(Q11)를 고쳐요. STATUS `컴포넌트` 행 메모(`:15`, Q13)와 MCP 차수(`:16`)를 고치고, CHANGELOG에 `## 0.7.0` 절을 써요(Q12). second-brain `design-system/README.md:7`의 차수도 고쳐요 — 확인: `npm test` 종료 코드 0 (`25735cd`, second-brain README는 커밋 전)

### 8. 통합 확인 (R16)

대상: 없음(확인만)

건드리지 않을 것: 모든 소스

완료 조건: `npm test`, `npm run check`, `npm run docs:build && npm run docs:check`, `npm run packages:build`, `npm run snippets:check`가 모두 종료 코드 0이고, `git diff --stat e46c970 -- packages/ dist/web/ tokens/ docs/registry/ docs/examples/` 출력이 비어 있어요

눈 확인: 개요 쪽과 카드 3쪽을 iOS 시뮬레이터 홈 화면 캡처(390)와 나란히 놓고 크기 · 색 · 간격을 비교해요

- [x] 검사 먼저: 위 명령을 1~7단계 전에 한 번 돌려 지금 모두 종료 코드 0인지 기록해요(통합 단계라 실패 대상은 없어요) — 확인: 실패 먼저 확인 안 함(통합 단계라 실패 대상이 없어요. 1단계 전 `npm test` · `npm run check`는 종료 코드 0이었어요)
- [x] 위 명령을 모두 돌려요 — 확인: `npm test` 종료 코드 0, `npm run check` 종료 코드 0, `npm run docs:build` 종료 코드 0, `npm run docs:check` 종료 코드 0, `npm run packages:build` 종료 코드 0, `npm run snippets:check` 종료 코드 0, `git diff --stat e46c970 -- packages/ dist/web/ tokens/ docs/registry/ docs/examples/` 빈 출력 (`25735cd`)
- [x] 토큰 83개를 확인해요(`npm run docs:check -- tokens`) — 확인: `npm run docs:check -- tokens` 종료 코드 0 (`25735cd`)
- [ ] 눈 확인 결과를 진행 기록에 남겨요 — iOS 시뮬레이터 홈 화면 캡처와 나란히 비교하지 못했어요. 문서 쪽 브라우저 캡처만 봤어요(진행 기록). 재개: 시뮬레이터 390 캡처와 대조

### 9. 종류별 묶음 · 전체 보기 갤러리 (R13, R14, R15)

대상: 문서 사이트 `docs/content/components/<id>.mdx`(10개 옮김), `docs/content/components/overview.mdx`, `docs/content/meta.json`, `docs/content/index.mdx`, `docs/lib/component-kinds.ts`, `docs/src/components/components/{ComponentOverview.astro, GalleryView.tsx · .css, gallery-examples.tsx}`, `docs/checks/{app-components, overview, sidebar-components}.check.mjs`, `docs/test/component-kinds.test.ts`, 저장소 문서 `README.md` · `CHANGELOG.md`

건드리지 않을 것: `components/`, `dist/`, `packages/`, 미리보기 컴포넌트(`app-preview/*`의 컴포넌트 파일)

완료 조건: `npm test` 종료 코드 0, `npm run docs:build && npm run docs:check` 종료 코드 0

눈 확인: `/poppang-design/components/overview/`에서 버튼 · 칩 5, 카드 3, 헤더 3, 내비게이션 1이 실제 크기와 변형으로 한 쪽에 보이고, 사이드바에 "홈 화면" 묶음이 없어요

- [x] 검사 먼저: `sidebar-components.check.mjs`(종류별 묶음 · `/components/<id>/` · "홈 화면" 없음), `overview.check.mjs`(갤러리 절 · 예 · 링크), `app-components.check.mjs` 경로를 바꿔요 — 확인: 실패 `npm run docs:check` 종료 코드 1 → 통과 `npm run docs:build && npm run docs:check` 종료 코드 0 (`2e62cd3`)
- [x] 쪽 10개를 `/components/<id>/`로 옮기고 `component-kinds.ts` · `meta.json` 묶음 · `component-kinds.test.ts`를 둬요 — 확인: `npm test` 종료 코드 0 (`2e62cd3`)
- [x] 전체 보기를 갤러리(`GalleryView`, `gallery-examples.tsx`)로 바꾸고 썸네일 격자 파일을 지워요 — 확인: 눈 확인 `/poppang-design/components/overview/`에서 종류별 12개와 변형이 한 쪽에 보여요 (`2e62cd3`)
- [x] README · CHANGELOG 문구를 종류별 묶음 · 전체 보기로 고쳐요 — 확인: `npm test` 종료 코드 0, `npm run snippets:check` 종료 코드 0 (`2e62cd3`)

### 10. 전체 보기를 Seed Design 목록 배치로 (R14)

대상: 문서 사이트 `docs/src/components/components/{ComponentOverview.astro, OverviewCards.tsx · .css, overview-tiles.tsx}`, `docs/content/components/overview.mdx`, `docs/checks/overview.check.mjs`

건드리지 않을 것: 사이드바(`meta.json`, `component-kinds.ts`), 컴포넌트 쪽 MDX, `app-preview/*`, `components/`, `dist/`, `packages/`

완료 조건: `npm run docs:build && npm run docs:check -- overview` 종료 코드 0, `npm test` 종료 코드 0

눈 확인: `/poppang-design/components/overview/`에서 3열 카드 12장이 이름순으로 보이고, 미리보기가 칸 안에 잘리지 않아요

- [x] 검사 먼저: `overview.check.mjs`를 이름순 카드 · 칸 inert · 상세 링크 · 격자 하나로 바꿔요 — 확인: 실패 `npm run docs:check -- overview` 종료 코드 1 → 통과 `npm run docs:build && npm run docs:check -- overview` 종료 코드 0 (`fa5bced`)
- [x] `OverviewCards` · `overview-tiles.tsx`로 카드 격자를 그리고 갤러리 파일을 지워요 — 확인: `npm test` 종료 코드 0, `npm run docs:check` 종료 코드 0 (`fa5bced`)
- [x] 미리보기 비율을 칸(약 237×133)에 맞춰요 — 확인: 눈 확인 `/poppang-design/components/overview/`에서 12장이 잘리지 않고 보여요 (`fa5bced`)

### 11. 전체 보기 다듬기 · SF Symbol 선 아이콘 (R5, R7, R12, R14)

대상: 문서 사이트 `docs/src/layouts/DocsLayout.astro`, `docs/src/styles/global.css`, `docs/src/components/components/{OverviewCards.css, overview-tiles.tsx}`, `docs/src/components/app-preview/{sf-icons.tsx, shared.tsx, shared.css}`, `docs/content/components/<앱 세트 10개>.mdx`(문구), `docs/checks/overview.check.mjs`, `docs/test/app-preview-controls.test.ts`

건드리지 않을 것: `components/`, `dist/`, `packages/`, 사이드바(`meta.json`)

완료 조건: `npm test` 종료 코드 0, `npm run docs:build && npm run docs:check` 종료 코드 0

눈 확인: `/poppang-design/components/overview/`가 목차 칸 없이 넓고, 큰 제목 아래 회색 칸 3열 카드에 미리보기가 크게 보이며, 점선 상자가 없어요

- [x] 검사 먼저: `overview.check`(목차 없는 넓은 쪽 · 점선 없음 · svg 아이콘), `app-preview-controls`(SF 아이콘 svg)를 바꿔요 — 확인: 실패 `npx vitest run docs/test/app-preview-controls.test.ts` 종료 코드 1, `npm run docs:check -- overview` 종료 코드 1 → 통과 종료 코드 0 (`21405a6`)
- [x] `DocsLayout` 목차 없는 쪽 넓히기, 전체 보기 제목 · 칸 · 비율 다듬기 — 확인: `npm run docs:build && npm run docs:check` 종료 코드 0 (`21405a6`)
- [x] SF Symbol 선 아이콘(`sf-icons.tsx`)과 MDX 문구 — 확인: `npm test` 종료 코드 0, 눈 확인 `/poppang-design/components/overview/`에서 아래 화살표 · 연필 네모 아이콘이 보여요 (`21405a6`)

### 12. 모바일 폭 (R13, R14)

대상: 문서 셸 `docs/src/styles/global.css`, `docs/src/components/app-preview/AppExamples.css`, `docs/checks/mobile.check.mjs`

건드리지 않을 것: 컴포넌트 미리보기 값(`app-preview/*.tsx`), `components/`, `dist/`, `packages/`

완료 조건: `npm run docs:build && npm run docs:check` 종료 코드 0, `npm test` 종료 코드 0

눈 확인: 폭 390 모바일 흉내에서 컴포넌트 쪽 · 전체 보기 · 기초 쪽의 문서 폭이 화면 폭과 같고 양옆 여백이 보여요

- [x] 검사 먼저: `mobile.check.mjs`(본문 열 minmax · docs-main min-width 0 · 긴 코드 줄바꿈 · 헤더 · 화면 폭 틀)를 써요 — 확인: 실패 `npm run docs:check -- mobile` 종료 코드 1 → 통과 종료 코드 0 (`0cef36a`)
- [x] `global.css` · `AppExamples.css` 고치기 — 확인: `npm run docs:build && npm run docs:check` 종료 코드 0, `npm test` 종료 코드 0 (`0cef36a`)
- [x] 모바일 폭 재기 — 확인: 눈 확인 DevTools 모바일 흉내(390)로 컴포넌트 쪽 12 · 전체 보기 · 첫 쪽 · 색 · 토큰 · 플랫폼 · 설치 쪽 18개 모두 `scrollWidth` 390 (`0cef36a`)

### 13. 전체 보기 칸 받침 통일 (R14)

대상: 문서 사이트 `docs/src/components/components/{OverviewCards.tsx, OverviewCards.css, overview-tiles.tsx}`, `docs/checks/overview.check.mjs`

건드리지 않을 것: 컴포넌트 미리보기(`app-preview/*`), 상세 쪽 미리보기(`AppExamples`), `components/`, `dist/`, `packages/`

완료 조건: `npm run docs:build && npm run docs:check` 종료 코드 0, `npm test` 종료 코드 0

눈 확인: `/poppang-design/components/overview/`에서 12칸 모두 같은 흰 받침 위에 컴포넌트가 잘리지 않고 보여요(데스크톱 · 모바일 390)

- [x] 검사 먼저: `overview.check`에 칸마다 받침 하나를 더해요 — 확인: 실패 `npm run docs:check -- overview` 종료 코드 1 → 통과 종료 코드 0 (`10775ea`)
- [x] 받침(`pp-overview-panel`)과 비율 조정 — 확인: `npm run docs:build && npm run docs:check` 종료 코드 0, `npm test` 종료 코드 0, 눈 확인 데스크톱 · 모바일(390, `scrollWidth` 390)에서 잘림 없음 (`10775ea`)

### 14. 전체 보기 받침을 PR #12 전으로 되돌리기 (R14)

대상: 문서 사이트 `docs/src/components/components/{OverviewCards.tsx, OverviewCards.css, overview-tiles.tsx}`, `docs/checks/overview.check.mjs`

건드리지 않을 것: 컴포넌트 미리보기(`app-preview/*`), 상세 쪽 미리보기, `components/`, `dist/`, `packages/`

완료 조건: `npm run docs:build && npm run docs:check` 종료 코드 0, `npm test` 종료 코드 0

눈 확인: `/poppang-design/components/overview/`에서 헤더 · 내비게이션 바만 흰 판 · 그림자 위에 있고, 버튼 · 카드에는 받침이 없어요

- [x] 검사 먼저: `overview.check`에 "화면 폭 4개만 흰 판 · 그림자, 받침 없음"을 더해요 — 확인: 실패 먼저 확인 안 함(코드를 `6290c8b`로 되돌린 뒤 검사를 더했어요), 통과 `npm run docs:check` 종료 코드 0
- [x] 코드 3개 파일을 `6290c8b`와 같게 — 확인: `git diff --stat 6290c8b -- docs/src/components/components` 빈 출력, `npm run docs:build && npm run docs:check` 종료 코드 0, `npm test` 종료 코드 0, 눈 확인 데스크톱 캡처

### 15. 문서 틀 · 홈 · 자리표시 그림 (R12, R17, R18)

대상: 문서 사이트 `docs/src/styles/global.css`, `docs/src/layouts/DocsLayout.astro`, `docs/src/components/{shell, home, tokens, example, install, components, search, app-preview}`, `docs/lib/nav.ts`, `docs/test/nav.test.ts`, `docs/content/`

건드리지 않을 것: `components/`, `tokens/`, `dist/`, `packages/`, `docs/registry`, `docs/examples`, 컴포넌트 값, 검색 동작

완료 조건: `npm run docs:build && npm run docs:check` 종료 코드 0, `npm test` 종료 코드 0, `npm run check` 종료 코드 0

눈 확인: 홈 · Button · 전체 보기 · 기초 쪽이 390 · 1024 · 1440에서 가로로 밀리지 않고, 모바일 메뉴 · 목차 표시 · 검색이 동작해요

- [x] 검사 먼저: `nav.test.ts`에 절 나누기 · 앞뒤 쪽 · 절 밖 묶음 오류를 둬요 — 확인: 실패 먼저 확인 안 함(구현과 같이 썼어요), 통과 `npm test` 종료 코드 0 (`529d4df`)
- [x] 틀 · 홈 · 기초 표지 · 자리표시 그림 — 확인: `npm run docs:build` 종료 코드 0(23쪽), `npm run docs:check` 종료 코드 0, `npm run check` 종료 코드 0, `npm run snippets:check` 종료 코드 0, 눈 확인 Chrome 390 · 1024 · 1440 · 1441에서 `scrollWidth`가 화면 폭과 같음, 모바일 메뉴 링크 23개 · Esc 닫힘, 검색 결과, 목차 현재 표시 (`529d4df`)

### 16. 문서 글꼴 Pretendard (R19)

대상: `docs/src/fonts/pretendard/`, `docs/src/styles/global.css`, `docs/content/foundations/typography.mdx`, `docs/src/components/tokens/TypeSpecimen.astro`(주석), `docs/checks/font.check.mjs`, `README.md`(폴더 줄)

건드리지 않을 것: 글꼴 파일 내용, 웹 세트 토큰 `$font-family.base`, 앱 미리보기 글꼴(`app-preview/shared.css`), npm 의존성, 설치 안내의 "글꼴 파일은 패키지에 없음" 문장

완료 조건: `npm run docs:build && npm run docs:check` 종료 코드 0, `npm test` 종료 코드 0

눈 확인: 문서 글자가 사이트가 내준 Pretendard로 그려지고 외부 글꼴 요청이 없어요

- [x] 검사 먼저: `font.check`에 글꼴 조각 92개 · 사이트 안 파일 · 라이선스 링크를 둬요 — 확인: 실패 `npm run docs:check -- font` 2건 실패 → 통과 종료 코드 0 (`9d95069`)
- [x] 글꼴 파일 · 라이선스 · 불러오기 · 안내 문구 — 확인: `npm run docs:build && npm run docs:check` 종료 코드 0, `npm test` 종료 코드 0, 눈 확인 Chrome DevTools에서 제목 · 본문 · 버튼이 "Pretendard Variable"(웹 글꼴)로 그려짐, 홈 333KB · 타이포 325KB · Button 307KB · 전체 보기 255KB, 외부 요청 0 (`9d95069`)

## 근거 1. PopPang-DesignSystem (origin/main `e46c970`, 2026-12-01)

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| 기획 위치 | 1~5차 기획은 second-brain `design-system/NN_*` 기능 폴더의 `tech-spec.md`예요. 저장소 안에는 기획 문서를 두지 않아요 | `README.md:18` |
| 웹 컴포넌트 | React 19 함수 컴포넌트 2개(Button, Chip)와 순수 CSS 클래스예요 | `packages/react/src/index.ts:1-4`, `Button.tsx:3-18` |
| 홈 컴포넌트와 겹침 | 내비게이션 바, 섹션 헤더, 지역 · 정렬 · 위로 가기 버튼, 시트, 카드 모두 없어요 | `components/` 목록 |
| 앱 세트 색 | `main-orange` #FF7A00, `main-black` #333333, `sub-black` #000000, `sub-white` #FFFFFF, `main-gray` #777777, `main-gray3` #CCCCCC, `main-gray4` #F8F8F8, `main-gray5` #EEEEEE | `tokens/app/color.yaml:11-43` |
| 웹 세트 | 웹 CSS 변수 14개, brand #E8503C 등 앱 세트와 독립된 값이에요 | `dist/web/poppang-tokens.css:4-17`, `tokens/web/color.yaml:25-27` |
| 간격 · 반경 | `$dimension.s15`(15), `screen-horizontal`(= s15), `$radius.small` 5 · medium 10 · large 16 | `tokens/app/dimension.yaml:25-37` |
| 글꼴 | 앱 세트 `S-CoreDream`, 웹 세트 `Pretendard`. 글꼴 파일 · `@font-face` 없음. 문서는 `var(--pp-font-family-base), system-ui` | `tokens/app/font-family.yaml:12`, `docs/src/styles/global.css:11` |
| 아이콘 | 이미지 자원 파일이 하나도 없어요 | `git ls-tree -r origin/main` |
| 문서 사이트 | Astro 7.4.13, `@fumadocs/astro` 0.3.0, base `/poppang-design`, outDir `./out`, collection dir `content` | `docs/package.json:12-20`, `docs/astro.config.mjs:9-23` |
| 컴포넌트 쪽 | 수동 MDX + `ComponentExample`(웹 예제 · 코드 탭) + `ComponentSpecBlock`(사양 표) | `docs/content/components/button.mdx:6-69`, `ComponentExample.astro:17-27` |
| 개요 쪽 | 없어요. 사이드바 컴포넌트는 button · chip 둘이에요 | `docs/content/index.mdx:8-29`, `docs/content/meta.json:11-13` |
| 하드코딩된 목록 | `describe.each(['button','chip'])`, `components.json` id 목록, 앱 세트 세 플랫폼, 상태 목록, 토큰 83 | `components.check.mjs:25`, `generator-components.test.mjs:20-26`, `component-spec.test.mjs:12,15-19,21-26`, `tokens.check.mjs:32` |
| STATUS 표 | 쪽은 `ROWS` 10개만 그리고 목록 밖 행은 건너뛰어요 | `docs/lib/status.ts:5,20`, `status-lib.test.ts:10` |
| MDX 리터럴 | `docs/content`의 MDX에 hex · px를 쓰지 않아요 | `docs/test/content-literals.test.ts:34-41` |
| 로드맵 | 6차 llms.txt · 문서 MCP · Skill(다음), 7차 이후 컴포넌트 더하기(토스트 · 시트 · 다이얼로그 등) | `README.md:206-207` |
| 검증 명령 | `test` · `generate` · `check` · `docs:build` · `docs:check` · `packages:build` · `snippets:check` | `package.json:15-22` |

## 근거 2. PopPang-iOS 홈 화면 (origin/main `36c5d09`, 2026-12-01)

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| 화면 순서 | HomeNavigationBar, 여백 16, best · comming · grid 섹션. 헤더는 고정, 헤더 아래 10 | `HomeFeatureView.swift:28-72,139-149` |
| 섹션 배치 | Best 셀 간격 15 · 좌우 15 · 아래 50, Coming 아래 65 · 그룹 페이징, Grid 2열 · 열 15 · 줄 20 · 아래 20 | `HomeFeatureView.swift:124-258` |
| 내비게이션 바 | 높이 55, 위 10, 좌우 15. "POP PANG" SCDream Black 20 `mainOrange`. 검색 `SearchDark` 25, 알림 `Bell` 20, 제보 `square.and.pencil`, 관리자만 `tray.full` | `CustomNavigationBar.swift:15-34`, `HomeNavigationBar.swift:11-84`(`:22`, `:28`, `:57`) |
| 헤더 | Best 닉네임 + "님을 위한 팝업" Bold 15, Coming "COMING SOON" Medium 11 + "오픈 예정 팝업" Bold 15 + `navigationButton` 16, Filter 지역 · 구 Medium 17 | `HomeBestHeader.swift:10-24`, `HomeComingHeader.swift:12-40`, `HomeFilterHeader.swift:12-38` |
| Best 카드 | 194×271, 아래 100 그라데이션 0 / 0.52 / 0.83, 안쪽 11, 제목 Bold 15 #FFFFFF, 주소 Medium 12 #EEEEEE + `Address` 15, 모서리 없음 | `BestPopupCell.swift:14-63`, `UIConstants.swift:28-30` |
| Coming 카드 | 283×138, 반경 5, 테두리 #CCCCCC 0.05, 그림자 #CCCCCC 0.2 blur 13, 이미지 94.4×118 | `ComingPopupCell.swift:15-59` |
| D-day | 1 이상 "오픈 D-N", 그 외 "오늘 오픈" | `ComingPopupCell.swift:68-81` |
| Grid 카드 | 폭 (화면 − 15×2 − 15) / 2, 이미지 217, 찜 25 · 바깥 10 · 그림자 `applyShadow(.mainBlack, 0.25, 0, 1, 3)`, 기간 Regular 12 자간 −1, 로딩 자리표시 `subWhite` | `GridPopupCell.swift:71-131`(`:85-89`, `:107`, `:123-124`) |
| 광고 셀 | `HomeNativeAdGridCell`, ADKit `AdNativeAdLayout.grid` | `GridPopupCell.swift:133~` |
| 위로 가기 | 지름 52, `subWhite`, 그림자 `subBlack` 0.05 · y 4 · blur 4, 오른쪽 · 아래 20 | `HomeTopAnchorButton.swift:11-38`(`:22`, `:35-36`) |
| 지역 · 정렬 버튼 | Light 10 `mainGray`, `chevron.down` 10, 여백 8/10, 최소 60 · 80, 반경 17, 테두리 1 `mainGray5` | `RegionButton.swift:12-35`, `SortButton.swift:17-62` |
| 정렬 시트 원 | `circle_filled` / `circle`, 색은 시스템 `.orange` / `.gray` | `SortButton.swift:100-103` |
| 눌림 효과 | 0.95배, 불투명도 0.85, 0.1초 | `IconButton.swift:21-42`, `PressableButtonStyle.swift:15-19` |
| 글꼴 적용 | `.font(.scdream)`(줄 높이 · 자간 없음), `ppStyleFont`(1.4 · 0.02em), `ppStyleFontFixedSpacing` | `FontStyleModifier.swift:52-92` |
| 짧은 주소 | 공백으로 나눈 앞 두 낱말 | `Core/.../String+Core.swift:4-8` |
| 아이콘 원본 | DSKit `Assets.xcassets`의 PNG: Address, favorite(likeTab), favorite_fill(bookmarkTabFilled), TopAnchor, navigationButton(navigationBtn), SearchDark, Bell, circle, circle_filled | `git ls-tree origin/main Projects/Shared/DSKit/Resources` |
| 로딩 · 빈 · 오류 | 상태(`isLoading`, `errorMessage`)만 있고 그리는 코드는 없어요 | `HomeFeature.swift:20-21` |
| 줄 번호 주의 | 조사 원문의 Header · NavigationBar · Button · GridPopupCell 줄 번호는 빈 줄을 뺀 번호라, 이 표는 메인이 `git show origin/main:`으로 다시 잡은 번호예요 | 메인 확인 |

## 근거 3. PopPang-SDUI-Spec (origin/main `b73c26d`, 2026-12-01)

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| iOS 줄 높이 | iOS DSKit은 S-Core Dream 기본 줄 높이 1.151배 위에 크기 × 0.4를 더해요. 그래서 1.551배예요 | `tokens/README.md:67` |
| 글꼴 약관 | SCDream 3 · 4 · 5 · 6 · 7 · 9 otf, 상업 · 재배포 무료, 파일 수정 금지, 저작권 안내 필요. 웹 임베드 조항은 확인 못 함 | `assets/README.md` |
| 스크린샷 폭 | 폭 390, 3배, ko | `screenshots/README.md` |
| PPImage | `placeholderColor` 기본 `backgroundSecondary`(#F8F8F8) | `elements/PPImage.json` |
| Studio · 웹 렌더러 | Studio는 TypeScript + React SPA(P3), 웹 렌더러는 나중(P5). DesignSystem과는 별개로 다뤄요 | `docs/decisions/0003-general-sdui.md:51-52` |

## 근거 4. Seed Design 문서 사이트 (2026-12-01 열람)

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| 사이트 | seed-design.io. 상단 Get Started · Foundations · Components · Patterns · Develop · AI & Tools · Updates | https://seed-design.io |
| 컴포넌트 상세 | 미리보기 + import 코드, Installation, Props 표, Examples(변형 · 상태), 오른쪽 목차 | https://seed-design.io/react/components/action-button |
| 개요 쪽 | `/react/components`는 404. 카드 개요 쪽이 있는지 확인 못 함 | https://seed-design.io/react/components |
| 저장소 | daangn/seed-design, Apache-2.0. 저장소 `docs`는 Gatsby · Storybook이지만 지금 사이트와 같은지는 확인 못 함 | https://github.com/daangn/seed-design |

## 근거 5. PopPang-SDUI v0 예제와 다른 값 (main `a96d3bd`, 2026-12-01)

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| Coming 그림자 | 검정 0.08, 반경 6, 테두리 없음 | `ios/Sources/SDUIExamples/PopupCarouselComponent.swift:107-134` |
| 찜 | SF `heart` 20pt, 그림자 반경 3, 누르면 화면 먼저 바꿈 | `PopupGridComponent.swift:54-87` |
| D-day 지난 날짜 | "진행 중" | `PopPangProps.swift:50-62` |
| Best 주소 | body.sm Regular 12 #FFFFFF + `mappin.and.ellipse` | `PopupCarouselComponent.swift:85-93` |
| Coming 이름 | 최대 2줄 | `PopupCarouselComponent.swift:120` |
| 헤더 화살표 | `chevron.right` 14pt, 터치 32×32 | `SectionHeaderComponent.swift:45-56` |

## 진행과 이력

### 구현 기록 (`9d95069`, 2026-12-19)

기준은 PopPang-DesignSystem `e46c970`이고, 브랜치 `feature/design-home-components`의 커밋 10개(PR #6, merge `76db438`)와 이어진 `feature/design-component-gallery`의 9단계 커밋 `2e62cd3`(PR #7, merge `a12f390`), `feature/design-overview-grid`의 10단계 커밋 `fa5bced`(PR #8, merge `34a1d97`), `feature/design-overview-polish`의 11단계 커밋 `21405a6`(PR #10, merge `1cc73d9`), `fix/docs-mobile-width`의 12단계 커밋 `0cef36a`(PR #11, merge `6290c8b`), `fix/overview-tile-panel`의 13단계 커밋 `10775ea`(PR #12, merge `2e38cb3`), `fix/overview-no-panel`의 14단계 커밋 `289d384`(PR #13, merge `6e7f1ce`), `feature/design-docs-seed-look`의 15단계 커밋 `529d4df` · 16단계 커밋 `9d95069`예요. 첫 커밋 `3f54d57`은 1~6차 기획을 `planning/`으로 옮긴 문서 커밋이라, 파일 표 검사(`check-spec --base`)는 그 뒤(`3f54d57`)를 기준으로 해요. 구현 커밋은 `dda86dd` · `c306025` · `db46d6e` · `722045a` · `263b5d8` · `3841df3` · `1100137` · `25735cd` · `2e62cd3` · `fa5bced` · `21405a6` · `0cef36a` · `10775ea` · `289d384` · `529d4df` · `9d95069`예요. 기획 폴더와 `CLAUDE.md` 변경은 빼고 적어요.

![홈 화면 컴포넌트 · 컴포넌트 개요 쪽 아키텍처 (구현)](images/design-home-components-arch.svg)

```text
범례: + 추가   ~ 변경   - 삭제   (그대로) 바꾸지 않고 씀   지운 멤버는 [-…-]

문서 사이트 docs/                 ~ DocsLayout · shell/*  절 메뉴 · 사이드바 · 목차 현재 위치 · global.css · + PrevNext · SiteFooter
                                  + home/* · FoundationCover  HomeHero · HomeShowcase · 기초 카드 · 표지
                                  + nav.ts  buildNav() · sectionOf() · neighbours()
                                  + fonts/pretendard  나눈 woff2 92개 · pretendard.css · LICENSE.txt
                                  + ComponentOverview · OverviewCards  전체 보기 · Seed 목록 배치 · 3열 카드 · 이름순 · overview-tiles.tsx
                                  + components/<id>.mdx  앱 세트 컴포넌트 쪽 10개
                                  + AppComponentPreview · AppExamples  examples.tsx · 정적 React · 코드 탭 없음
                                  + app-preview/*  미리보기 10개 · format.ts · shared · 자리표시 그림 PopupArt · 아이콘 PNG 7개
                                  + app-preview.ts  appVars() · appComponentIds()
                                  ~ components.ts  listComponents() 추가
                                  (그대로) ComponentSpecBlock · ComponentPlatforms  set="app" 사양 표 · iOS 지원
                                  ~ meta.json · index.mdx  절 3개 순서 · 종류별 묶음 4개 · 홈 본문
                                  + app-components · overview · sidebar-components · font.check  빌드 결과 검사
                                  + app-preview-lib · controls · cards.test  + component-kinds · nav.test · helpers/literals.ts · ~ content-literals · changelog-lib · installation
웹 React 소스 packages/react/src  (그대로) Button · Chip  개요 썸네일
생성물 dist/                      ~ components.json  컴포넌트 2 → 12
생성기·검사 src/ · test/          ~ generator-components · component-spec 테스트  홈은 app 세트 · ios만 · 기대 파일 · + helpers/home-components.mjs
                                  (그대로) component.mjs · components-json.mjs  코드 변경 없음
컴포넌트 스펙 components/app      + components/app/*.yaml  홈 10개 · platforms [ios]
토큰 원천 tokens/app              (그대로) tokens/app/  팔레트 · 글자 · 간격 참조, 83개 그대로
후보 표 analysis/                 ~ component-candidates.md  홈 10개 앱 세트 절 163행
저장소 문서                       ~ README · STATUS · CHANGELOG · .gitignore  planning/ · 로드맵 6 · 7차 · 0.7.0 · .obsidian/
앱 구현 원문 docs/registry        바뀌지 않음
iOS·Android 패키지                바뀌지 않음

흐름: DocsLayout · shell/* → nav.ts(절 · 앞뒤 쪽), DocsLayout · shell/* → fonts/pretendard(@import), home/* · FoundationCover → app-preview/*(앱 화면), components/<id>.mdx → AppComponentPreview · AppExamples(미리보기), components/<id>.mdx → ComponentSpecBlock · ComponentPlatforms(사양 표), AppComponentPreview · AppExamples → app-preview/*(그림), ComponentOverview · OverviewCards → app-preview/*(썸네일), ComponentOverview · OverviewCards → Button · Chip(썸네일), ComponentOverview · OverviewCards → components.ts(listComponents), app-preview/* → app-preview.ts(appVars), app-preview.ts → components.json(해석값), components.ts → components.json(읽기), component.mjs · components-json.mjs → components/app/*.yaml(읽기 · 검사), component.mjs · components-json.mjs → components.json(npm run generate), components/app/*.yaml → tokens/app/($ 참조), components/app/*.yaml → component-candidates.md(candidates-sync)
```

| 레이어 | 추가 | 변경 | 삭제 |
| --- | --- | --- | --- |
| 후보 표 | — | `analysis/component-candidates.md` | — |
| 컴포넌트 스펙 | `components/app/best-popup-cell.yaml`, `components/app/coming-popup-cell.yaml`, `components/app/grid-popup-cell.yaml`, `components/app/home-best-header.yaml`, `components/app/home-coming-header.yaml`, `components/app/home-filter-header.yaml`, `components/app/home-navigation-bar.yaml`, `components/app/home-top-anchor-button.yaml`, `components/app/region-button.yaml`, `components/app/sort-button.yaml` | — | — |
| 생성물 | — | `dist/json/components.json` | — |
| 생성기 · 검사 | `test/helpers/home-components.mjs` | `test/component-spec.test.mjs`, `test/generator-components.test.mjs`, `test/expected/components.json` | — |
| 문서 사이트 | `docs/lib/app-preview.ts`, `docs/src/components/app-preview/AppExamples.css`, `docs/src/components/app-preview/AppExamples.tsx`, `docs/src/components/app-preview/BestPopupCell.css`, `docs/src/components/app-preview/BestPopupCell.tsx`, `docs/src/components/app-preview/ComingPopupCell.css`, `docs/src/components/app-preview/ComingPopupCell.tsx`, `docs/src/components/app-preview/examples.tsx`, `docs/src/components/app-preview/format.ts`, `docs/src/components/app-preview/GridPopupCell.css`, `docs/src/components/app-preview/GridPopupCell.tsx`, `docs/src/components/app-preview/HomeBestHeader.css`, `docs/src/components/app-preview/HomeBestHeader.tsx`, `docs/src/components/app-preview/HomeComingHeader.css`, `docs/src/components/app-preview/HomeComingHeader.tsx`, `docs/src/components/app-preview/HomeFilterHeader.css`, `docs/src/components/app-preview/HomeFilterHeader.tsx`, `docs/src/components/app-preview/HomeNavigationBar.css`, `docs/src/components/app-preview/HomeNavigationBar.tsx`, `docs/src/components/app-preview/HomeTopAnchorButton.css`, `docs/src/components/app-preview/HomeTopAnchorButton.tsx`, `docs/src/components/app-preview/RegionButton.css`, `docs/src/components/app-preview/RegionButton.tsx`, `docs/src/components/app-preview/shared.css`, `docs/src/components/app-preview/shared.tsx`, `docs/src/components/app-preview/sf-icons.tsx`, `docs/src/components/app-preview/SortButton.css`, `docs/src/components/app-preview/SortButton.tsx`, `docs/src/components/app-preview/icons/Address.png`, `docs/src/components/app-preview/icons/Bell.png`, `docs/src/components/app-preview/icons/favorite_fill.png`, `docs/src/components/app-preview/icons/favorite.png`, `docs/src/components/app-preview/icons/navigationButton.png`, `docs/src/components/app-preview/icons/SearchDark.png`, `docs/src/components/app-preview/icons/TopAnchor.png`, `docs/src/components/components/AppComponentPreview.astro`, `docs/src/components/components/ComponentOverview.astro`, `docs/src/components/components/OverviewCards.css`, `docs/src/components/components/OverviewCards.tsx`, `docs/src/components/components/overview-tiles.tsx`, `docs/lib/component-kinds.ts`, `docs/content/components/overview.mdx`, `docs/content/components/best-popup-cell.mdx`, `docs/content/components/coming-popup-cell.mdx`, `docs/content/components/grid-popup-cell.mdx`, `docs/content/components/home-best-header.mdx`, `docs/content/components/home-coming-header.mdx`, `docs/content/components/home-filter-header.mdx`, `docs/content/components/home-navigation-bar.mdx`, `docs/content/components/home-top-anchor-button.mdx`, `docs/content/components/region-button.mdx`, `docs/content/components/sort-button.mdx`, `docs/checks/app-components.check.mjs`, `docs/checks/overview.check.mjs`, `docs/checks/sidebar-components.check.mjs`, `docs/checks/mobile.check.mjs`, `docs/test/app-preview-cards.test.ts`, `docs/test/app-preview-controls.test.ts`, `docs/test/app-preview-lib.test.ts`, `docs/test/component-kinds.test.ts`, `docs/test/helpers/literals.ts` | `docs/lib/components.ts`, `docs/content/index.mdx`, `docs/content/meta.json`, `docs/checks/installation.check.mjs`, `docs/test/changelog-lib.test.ts`, `docs/test/content-literals.test.ts`, `docs/test/readme-docs.test.ts` | — |
| 문서 셸 | `docs/lib/nav.ts`, `docs/src/components/shell/PrevNext.astro`, `docs/src/components/shell/SiteFooter.astro`, `docs/test/nav.test.ts` | `docs/src/layouts/DocsLayout.astro`, `docs/src/styles/global.css`, `docs/src/components/search/SearchDialog.tsx`, `docs/src/components/shell/Sidebar.astro`, `docs/src/components/shell/SiteHeader.astro`, `docs/src/components/shell/Toc.astro` | — |
| 문서 홈 · 기초 쪽 · 부품(15단계) | `docs/src/components/app-preview/PopupArt.tsx`, `docs/src/components/home/FoundationCards.astro`, `docs/src/components/home/HomeHero.astro`, `docs/src/components/home/HomeShowcase.css`, `docs/src/components/home/HomeShowcase.tsx`, `docs/src/components/home/TokenSets.astro`, `docs/src/components/tokens/FoundationCover.astro` | `docs/content/foundations/color.mdx`, `docs/content/foundations/radius.mdx`, `docs/content/foundations/spacing.mdx`, `docs/content/foundations/typography.mdx`, `docs/src/components/components/ComponentPlatforms.astro`, `docs/src/components/components/ComponentSpecBlock.astro`, `docs/src/components/example/ComponentInstall.astro`, `docs/src/components/example/CopyButton.astro`, `docs/src/components/example/DemoCard.astro`, `docs/src/components/example/PlatformCode.astro`, `docs/src/components/install/ChangelogList.astro`, `docs/src/components/install/InstallSnippet.astro`, `docs/src/components/tokens/ColorSwatchGrid.astro`, `docs/src/components/tokens/PlatformStatusTable.astro`, `docs/src/components/tokens/TokenPreview.astro`, `docs/src/components/tokens/TokenTable.astro`, `docs/src/components/tokens/TypeSpecimen.astro` | — |
| 문서 글꼴(16단계) | `docs/checks/font.check.mjs`, `docs/src/fonts/pretendard/LICENSE.txt`, `docs/src/fonts/pretendard/PretendardVariable.subset.0.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.1.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.10.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.11.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.12.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.13.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.14.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.15.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.16.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.17.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.18.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.19.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.2.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.20.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.21.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.22.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.23.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.24.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.25.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.26.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.27.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.28.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.29.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.3.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.30.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.31.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.32.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.33.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.34.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.35.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.36.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.37.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.38.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.39.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.4.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.40.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.41.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.42.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.43.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.44.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.45.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.46.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.47.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.48.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.49.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.5.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.50.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.51.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.52.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.53.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.54.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.55.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.56.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.57.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.58.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.59.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.6.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.60.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.61.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.62.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.63.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.64.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.65.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.66.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.67.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.68.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.69.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.7.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.70.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.71.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.72.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.73.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.74.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.75.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.76.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.77.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.78.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.79.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.8.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.80.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.81.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.82.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.83.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.84.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.85.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.86.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.87.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.88.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.89.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.9.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.90.woff2`, `docs/src/fonts/pretendard/PretendardVariable.subset.91.woff2`, `docs/src/fonts/pretendard/pretendard.css` | — | — |
| 저장소 문서 | — | `README.md`, `STATUS.md`, `CHANGELOG.md`, `.gitignore` | — |
| 다른 차수 기획(바뀐 결정 표시) | — | `planning/02_design-docs-site/tech-spec.md`, `planning/02_design-docs-site/tech-spec.html` | — |
| 릴리스 0.7.0(`[REL] 0.7.0` `5efd6f8`, 릴리스 워크플로가 버전 숫자만 바꿈) | — | `dist/android/PPTokens.kt`, `dist/ios/PPTokens.swift`, `dist/json/tokens.json`, `dist/react-native/tokens.ts`, `dist/web/poppang-components.css`, `dist/web/poppang-tailwind4-theme.css`, `dist/web/poppang-tokens.css`, `package-lock.json`, `package.json`, `packages/react-native-components/package.json`, `packages/react-native/package.json`, `packages/react/package.json`, `packages/tailwind4-theme/package.json`, `packages/web/package.json`, `test/expected/PPTokens.kt`, `test/expected/PPTokens.swift`, `test/expected/poppang-components.css`, `test/expected/poppang-tailwind4-theme.css`, `test/expected/poppang-tokens.css`, `test/expected/tokens.json`, `test/expected/tokens.ts` | — |
| 토큰 원천 · 웹 React 소스 · 앱 구현 원문 · iOS · Android 패키지 | 바뀌지 않음 | | |

계획 밖 변경:

| 파일 | 이유 | 결정 번호 |
| --- | --- | --- |
| `test/helpers/home-components.mjs` | 테스트 파일끼리 import하면 테스트가 두 번 돌아서 홈 컴포넌트 목록을 헬퍼로 뺐어요 | D-14 |
| `docs/src/components/app-preview/AppExamples.tsx` · `AppExamples.css` · `examples.tsx` | `.astro` 식 안의 React 요소가 그려지지 않아 미리보기 목록을 React 컴포넌트로 옮겼어요 | D-19 |
| `docs/src/components/app-preview/shared.tsx` · `shared.css` | 공통 변수 · SF Symbol 자리표시 · 버튼 초기화를 한 곳에 뒀어요 | D-6, Q4 |
| `docs/lib/component-kinds.ts`, `docs/test/component-kinds.test.ts` | 9단계(사용자 피드백): 종류별 사이드바 묶음 | D-23 |
| `docs/src/components/components/OverviewCards.tsx` · `OverviewCards.css` · `overview-tiles.tsx` | 10 · 13 · 14단계(사용자 피드백): Seed Design 목록 배치의 카드 격자, 받침 통일(D-30)을 PR #12 전 모습으로 되돌림 | D-25, D-30, D-32 |
| `docs/src/layouts/DocsLayout.astro`, `docs/src/styles/global.css`, `docs/src/components/app-preview/sf-icons.tsx` | 11 · 12단계(사용자 피드백): 목차 없는 쪽 넓히기, SF Symbol 선 아이콘, 모바일 폭 | D-26, D-27, D-28 |
| 문서 셸 행과 "문서 홈 · 기초 쪽 · 부품" 행의 파일 | 15단계(사용자 피드백): 문서 틀 · 홈 · 자리표시 그림을 Seed Design처럼 | D-33, D-35 |
| 문서 글꼴 행의 파일 | 16단계(사용자 요청): Pretendard 싣기 | D-34 |
| `docs/lib/components.ts` | 개요가 모든 컴포넌트를 읽도록 `listComponents()`를 더했어요 | D-13 |
| `docs/checks/installation.check.mjs`, `docs/test/changelog-lib.test.ts` | CHANGELOG 0.7.0 절 때문에 고정 버전 목록을 고쳤어요 | D-22 |
| `docs/test/readme-docs.test.ts`, `.gitignore` | 기획 위치를 `planning/`으로 옮기며 고쳤어요(`3f54d57`) | D-18 |
| `docs/src/components/app-preview/icons/Address.png` · `favorite.png` · `favorite_fill.png` | 4단계 대상이지만 3단계 커밋(`db46d6e`)에 같이 들어갔어요 | — |

- 바꾸지 않고 쓴 것: `component.mjs` · `components-json.mjs`(생성기), `ComponentSpecBlock` · `ComponentPlatforms`, React `Button` · `Chip`, 앱 세트 토큰 83개.
- 연동한 것: PopPang-iOS `origin/main` `36c5d09`의 값과 DSKit 아이콘 PNG 7개(@2x · @3x 파일)를 복사했어요. 서버 · API 연동은 없어요.
- 검증(2026-12-19, `9d95069`): `npm test` 종료 코드 0(테스트 167개), `npm run check` 0, `npm run docs:build` 0(23쪽), `npm run docs:check` 0(92개), `npm run snippets:check` 0, `git diff --stat 6e7f1ce -- packages dist tokens components src android analysis docs/registry docs/examples` 빈 출력. `npm run packages:build`는 패키지 소스가 그대로라 따로 돌리지 않았어요.
- 범위에서 뺀 것: 지역 · 정렬 시트, 광고 셀, 홈 전체 화면 조립, API, 로딩 · 빈 · 오류 · 다크(기획 그대로).
- 안과 달라진 점: 사이드바는 "홈 화면 (iOS)" 묶음 대신 종류별 묶음이고 쪽 주소는 `/components/<id>/`(D-23), 전체 보기는 Seed Design 목록 배치의 카드 격자(D-25, 중간에 갤러리 D-24를 거침)와 넓은 쪽 · 큰 제목(D-27), SF Symbol은 직접 그린 선 아이콘(D-26), 미리보기 카드는 DemoCard 대신 `AppExamples`(D-19), 홈 `root` 슬롯 검사 나눔(D-20), HStack 기본 간격 근사(D-21), 버전 목록 검사 두 곳 수정(D-22), 문서 틀 · 홈 · 글꼴 · 자리표시 그림(D-33 ~ D-35)은 처음 안에 없던 일이에요.

### 진행 기록

- 2026-12-01: agent-skillbook에서 global-planning 스킬을 다시 받았어요(원본과 차이 없음).
- 2026-12-01: 처음에 PopPang-SDUI를 대상으로 조사 · 계획했어요. 사용자가 "popoang designsystem이야 착각이야"라고 해서 PopPang-SDUI에 만든 폴더를 지우고 이 저장소로 다시 시작했어요.
- 2026-12-01: 조사했어요. PopPang-DesignSystem(gp-research-code), PopPang-iOS · PopPang-SDUI-Spec(gp-research-app), Seed Design(gp-research-web), PopPang-SDUI(참고)예요. 조사 전후 `git status --porcelain`은 같았어요.
- 2026-12-01: 사용자 답은 값 기준 iOS 앱 실제 값, 글꼴은 약관 확인 뒤 넣기예요. 이후 "승인 진행해"라고 해서 남은 질문은 추천을 임시로 적용했어요.
- 2026-12-01: 계획(gp-plan)을 세웠어요. 검토: 어긋남 6건 중 6건 반영(`component-spec.test.mjs` 추가, `generator-components.test.mjs:20-26`, STATUS 행은 Q13, `package.json` 줄 번호, `README.md:16`, `color.yaml:25-27`), 애매 7건 중 7건 반영(상자 문구, Q5 이유, Q1 second-brain README, `findLiterals` 헬퍼, 확인된 3건 정리, base 경로, 이름 대응 개념).
- 2026-12-01: 기획 폴더를 저장소 관례대로 second-brain `01_brief/06_design-home-components/`에 만들었어요.
- 2026-12-19: 사용자가 문서 사이트가 아직 어색하다고 해서 Seed Design 문서 사이트(화면과 공개 저장소)를 보고 틀 · 홈 · 자리표시 그림을 다듬었어요(15단계, `529d4df`). 이어서 "Pretendard 싣고 PR까지"라고 해서 라이선스 원문을 확인하고 글꼴을 실었어요(16단계, `9d95069`). 열려 있는 7차 기획(PR #14)의 절 메뉴 · 모바일 메뉴 · 목차 현재 위치 · 앞뒤 쪽 · 바닥글과 겹쳐요. 7차는 승인 전이라 고치지 않았고, 구현 전에 남은 일(검색 모달 · 다크 모드 · MDX 블록 · 404 · 마지막 수정일 · 배포)로 다시 맞춰야 해요. 검토 에이전트 `gp-review`는 이 환경에 없어서 띄우지 못했고, 파일 표는 `check-spec --base 3f54d57`로 맞춰 봤어요.
- 2026-12-02: 0.7.0 릴리스 성공(`[REL] 0.7.0` `5efd6f8`, 태그 `v0.7.0`, npm 5 · Maven 2 모두 0.7.0 확인). PR #12(받침 통일)를 릴리스 뒤 머지했어요(`2e38cb3`). 사용자가 흰 받침 그림자가 굳이 필요 없다고 해서 받침을 빼고 화면 폭만 흰 띠로 두는 안(D-31)을 PR #13에 올렸다가, 사용자가 "머지 전으로 복귀"를 뜻했다고 해서 머지 전에 멈추고 PR #12 전 모습으로 되돌렸어요(14단계, D-32).
- 2026-12-02: PR #11(모바일 폭)을 머지하고(`6290c8b`) 0.7.0 실제 릴리스를 다시 띄웠어요(run `46681964310`). 그동안 사용자가 고른 대로 전체 보기 모든 칸에 같은 흰 받침을 깔았어요(`10775ea`, D-30). 이 PR은 릴리스가 main에 `[REL]` 커밋을 푸시한 뒤 머지해요.
- 2026-12-02: 0.7.0 첫 dry run은 macOS 러너가 15분 동안 배정되지 않아 취소됐고, 다시 돌린 dry run은 `1cc73d9`에서 통과했어요. 실제 릴리스는 러너를 기다리는 동안 사용자가 모바일 여백을 지적해서, 시작 전에 취소하고(푸시 · 배포 없음) 12단계(D-28)를 먼저 고쳤어요(`0cef36a`).
- 2026-12-01: PR #8 · #9(CHANGELOG 문구)를 머지하고 0.7.0 dry run을 띄웠어요. 사용자가 점선 상자와 Seed `/components`처럼 예쁘게 보이길 원해서 11단계(D-26 · D-27)로 다듬었어요(`21405a6`).
- 2026-12-01: PR #7(종류별 묶음 · 갤러리)을 머지했어요(`a12f390`). 사용자가 전체 보기를 Seed Design처럼 배치하길 원해서, Seed 목록 쪽을 캡처해 배치(3열 카드 · 미리보기 칸 + 이름 · 이름순)를 확인하고 10단계로 바꿨어요(`fa5bced`, D-25).
- 2026-12-01: PR #6을 CI 통과 뒤 머지했어요(`76db438`). 배포된 사이트를 본 사용자가 "홈 화면" 묶음과 한눈에 보는 화면이 없다는 점을 지적해서, 종류별 묶음(D-23) · 갤러리 전체 보기(D-24)를 9단계로 더해 `feature/design-component-gallery`에 커밋했어요(`2e62cd3`).
- 2026-12-01: 구현 1~8단계를 `feature/design-home-components`에 커밋했어요(`dda86dd` ~ `25735cd`). 5단계 화면 확인에서 내비게이션 바 아이콘이 0 크기로 그려지는 버그(슬롯 이름 kebab-case)를 찾아 `263b5d8`로 고쳤어요.
- 2026-12-01: 눈 확인은 로컬 서버로 빌드 결과를 열어 Chrome 헤드리스 캡처로 했어요(홈 컴포넌트 쪽 6개 · 개요 쪽). iOS 시뮬레이터와 나란히 비교하지는 못했어요.
- 2026-12-01: 1~5차 기획도 second-brain에서 `planning/`으로 옮겼어요. README:18과 `docs/test/readme-docs.test.ts`를 `planning/` 경로로 고쳤어요.
- 2026-12-01: 사용자가 기획을 저장소 안에 모으기로 해서 폴더째 PopPang-DesignSystem `planning/06_design-home-components/`로 옮기고(D-18), `CLAUDE.md`에 저장 경로 `planning`을 적었어요. second-brain에는 남기지 않았어요.

### 버전 히스토리

| 날짜 | 내용 |
| --- | --- |
| 2026-12-01 | 첫 작성 (조사 · 계획 · 검토 반영) |
| 2026-12-01 | 기획 위치를 저장소 `planning/`으로 옮김(D-18) |
| 2026-12-01 | 구현 승인, 질문 Q1~Q13 추천 채택, 브랜치 `feature/design-home-components` |
| 2026-12-01 | 구현 1~8단계 최신화(체크리스트 25/26, 구현 기록, D-19 ~ D-22) |
| 2026-12-01 | 9단계 종류별 묶음 · 전체 보기 갤러리(D-23 · D-24, R13 ~ R15, 카드 ③) |
| 2026-12-01 | 10단계 전체 보기를 Seed Design 목록 배치로(D-25, R14, 카드 ③) |
| 2026-12-01 | 11단계 전체 보기 다듬기 · SF Symbol 선 아이콘(D-26 · D-27) |
| 2026-12-02 | 12단계 모바일 폭(D-28), 그림자 답(D-29) |
| 2026-12-02 | 13단계 전체 보기 칸 받침 통일(D-30) |
| 2026-12-02 | 0.7.0 배포, 14단계 받침 빼기(D-31) |
| 2026-12-02 | 14단계를 PR #12 전으로 되돌리기로 바꿈(D-32) |
| 2026-12-19 | 15단계 문서 틀 · 홈 · 자리표시 그림(D-33 · D-35, R17 · R18), 16단계 Pretendard 싣기(D-34, R19) |
