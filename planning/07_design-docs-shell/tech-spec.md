# Poppang Design 7차: Seed 문서 사이트 틀 · 한 저장소 배포

- 프로젝트: design-system (PopPang-DesignSystem)
- 브랜치: `docs/planning-07-docs-shell` (main `6e7f1ce`에서 땀, 테크 스펙만)
- 상태: 기획 (단계 0/9, 승인 전) 2026-12-13
- 작성일: 2026-12-13
- 출처: 사용자 요청(2026-12-13) "https://github.com/daangn/seed-design, https://seed-design.io 보고 조금 더 가져올 부분있으면 가져오자 UI적인부분 사이트 틀", "그리고 PopPang-DesignSystem에서 사출물로 poppang-design 레포에서 사이트만들어지는데 poppang-design 안만들고 즉 하나의레포에사 사이트열게 안될까", "드래프트 pr로열고 미리보기 urle도보여줘"
- 같은 내용: `tech-spec.html` · 아티팩트 https://claude.ai/artifact/8oUYmbwybhMdA2K6nXY4y4

Seed Design 문서 사이트(seed-design `f3bbe9f`, `https://seed-design.io`)의 틀 8가지를 Poppang Design 문서 사이트에 가져와요. 8가지는 헤더 섹션 탭과 검색 모달, 모바일 서랍, 목차 scroll-spy, 다크 모드, 본문 머리와 끝, MDX 블록, 검색 결과 다듬기, 푸터와 404예요. 함께 배포 구조도 바꿔요. 소스 저장소 `PopPang-DesignSystem`을 공개로 바꾸고, 그 저장소의 Actions가 GitHub Pages에 바로 게시해요. 그래서 빌드 결과를 받던 별도 공개 저장소 `poppang-design`이 필요 없어져요. 새 주소는 `https://team-poppang.github.io/PopPang-DesignSystem/`예요. 셸 JS는 기능마다 작은 바닐라 모듈로 두고, React island는 검색 하나와 기존 예제 미리보기만 둬요.

## 한눈에 보기: 목표 · 동작 · 구조 · 경계

PopPang-DesignSystem `6e7f1ce`, seed-design `f3bbe9f`, GitHub 문서(2026-12-13 확인) 기준이에요.

### ① 목표: Seed 틀 8가지를 가져오고 사이트를 소스 저장소 하나에서 열어요

![① 목표: Seed 틀 8가지를 가져오고 사이트를 소스 저장소 하나에서 열어요](images/overview-1.svg)

```text
Seed Design 문서 사이트(f3bbe9f)에서 가져올 것 8가지
+ 헤더 섹션 탭 · 검색 모달   + 모바일 서랍
+ 목차 scroll-spy           + 다크 모드
+ 본문 머리 · 끝            + MDX 블록
+ 검색 결과 다듬기           + 푸터 · 404
저장소 2 (PopPang-DesignSystem + poppang-design) ──▶ 저장소 1 (PopPang-DesignSystem 공개)
React island: 검색 1 (+ 예제 미리보기) · ClientRouter 없음
```

- 8가지는 사용자가 고른 것이에요. 홈 랜딩, 배너, 버전 전환기, "LLMS.txt" 쪽 복사 메뉴는 가져오지 않아요(④).
- 배포는 9단계 중 8단계 하나로 해요(D-3, D-5).
- 셸 JS는 바닐라 모듈 4개(`theme.ts` · `drawer.ts` · `toc-spy.ts` · `heading-links.ts`)이고 React island는 늘지 않아요(D-7).

### ② 동작: 헤더 탭으로 섹션을 고르면 사이드바는 그 섹션만 보여요

![② 동작: 헤더 탭으로 섹션을 고르면 사이드바는 그 섹션만 보여요](images/overview-2.svg)

```text
헤더 섹션 탭 (23쪽)
[시작하기 3] [기초 6] [컴포넌트 13] [플랫폼 1]
컴포넌트 탭 ──▶ 사이드바: 전체 보기 · 버튼 · 칩 · 카드 · 헤더 · 내비게이션
돋보기 · ⌘K ──▶ 모달: 컴포넌트 6 · 토큰 8 · 문서 12 · 빈 입력이면 최근 방문 6
64rem 이하 ──▶ ☰ 서랍: 탭 + 현재 섹션 목록
```

- 섹션은 주소 앞부분으로 정해요(`sectionOf(url)`, D-6). `meta.json`은 평평한 목록 그대로 두고 순서만 옮겨요(Q5).
- 검색은 헤더의 입력창 대신 돋보기 버튼이고, ⌘K · Ctrl+K로도 열어요(R4).
- 서랍 경계 64rem은 지금 목차를 숨기는 경계(`global.css:228`)와 같아요(Q6).

### ③ 구조: 다크 값은 웹 세트 원천에서 생성 CSS를 거쳐 셸로 가요

![③ 구조: 다크 값은 웹 세트 원천에서 생성 CSS를 거쳐 셸로 가요](images/overview-3.svg)

```text
~ analysis/candidates.md 웹 세트          사람이 채택
  ↓
~ tokens/web/color.yaml                  theme-dark 12색
  ↓ npm run generate (css.mjs)
~ dist/web/poppang-tokens.css            :root[data-theme="dark"]
  ↓
문서 셸 <html data-theme>  ◀──  테마 버튼 · pp-theme · 시스템 설정
앱 미리보기는 라이트
코드 카드는 Shiki 라이트 · 다크
```

- 다크 값은 셸 CSS에 직접 쓰지 않고 웹 세트 원천에 둬요(D-9, 사용자).
- 생성 CSS의 다크 블록은 `data-theme="dark"`일 때만 켜져요. 웹 패키지를 쓰는 화면은 시스템 다크에서 저절로 바뀌지 않아요(D-10).
- 앱 세트에는 다크 값이 없어서 앱 화면 미리보기는 라이트로 남아요(Q8).

### ④ 경계: main push와 수동 실행만 Pages로 배포하고, 공개될 것을 먼저 확인해요

![④ 경계: main push와 수동 실행만 Pages로 배포하고, 공개될 것을 먼저 확인해요](images/overview-4.svg)

```text
PR ──▶ 빌드 · 검사만 (배포 없음)
main push · workflow_dispatch ──▶ upload-pages-artifact → deploy-pages
새 주소 team-poppang.github.io/PopPang-DesignSystem/
/poppang-design/… ──▶ 경로마다 새 주소로 넘김
- PAGES_DEPLOY_KEY
공개: git 이력 · 후보 표 · Actions 로그 · Maven 2
npm 5는 비공개
```

- GitHub Free 조직은 공개 저장소에서만 Pages를 쓸 수 있어요(근거 3).
- 공개로 바꾸면 git 이력, `analysis/` 후보 표, `docs/registry/` 앱 소스, `planning/`, Actions 로그가 공개돼요. Maven 패키지 2개는 저장소 가시성을 따라 공개돼요. npm 패키지 5개는 따로 정해요(Q2, Q3).
- 공개 전환과 Pages 설정은 사람이 해요. 이력 비밀 키 점검 결과가 0줄일 때만 진행해요(R21).

## 요약

Seed 문서 사이트 틀 8가지와 한 저장소 Pages 배포를 테크 스펙 하나, 9단계로 해요. 지금은 기획이고 구현 승인 전이에요.

### 범위

| 구분 | 내용 |
| --- | --- |
| 한다 | 헤더 섹션 탭 4개와 섹션별 사이드바, 모바일 서랍, ⌘K 검색 모달(묶음 · 최근 방문 · 빈 결과 · 키보드), 목차 scroll-spy와 세로 트랙, 다크 모드(웹 세트 `theme-dark` 원천 + 테마 버튼 + 시스템 따라가기), 섹션 라벨 · 이전 · 다음 카드 · 마지막 수정일, 콜아웃 · 설치 조각 복사 · 제목 앵커 복사, 푸터 · 404, 저장소 공개 전환과 Actions Pages 배포 · 새 base · 옛 주소 넘김 · 설치 안내 공개 문구, README · STATUS 정리 |
| 안 한다 | llms.txt · 문서 MCP · Skill · "LLMS.txt" 쪽 복사 메뉴, 홈 랜딩(gsap · lenis), 배너, 버전 전환기, ClientRouter, Tailwind, 검색 섹션 필터 칩, 테마 단축키 `d`, 빈 결과 ASCII 얼굴, 사이드바 접기 · 펼치기, featured 점, MDX 코드 울타리(`pre`) 바꾸기(쓰는 곳 0), PR마다 사이트 미리보기 배포(Q14), 릴리스(버전 올리기), 앱 세트 다크 값 |
| 정하지 않은 것 | 질문 Q1~Q14의 답, 다크 12색의 실제 값(후보 표에서 사람이 채택), 옛 `poppang-design` 저장소를 언제 보관할지 |

### 남은 결정

| 번호 | 질문 | 추천 |
| --- | --- | --- |
| Q1 | llms.txt · 문서 MCP · Skill을 8차로 미루고 README 로드맵 · STATUS를 고칠까요? | 네 |
| Q2 | 이력 비밀 키 점검이 0줄이면 공개 범위(이력 · 후보 표 · `docs/registry` · `planning` · Actions 로그 · Maven 2)대로 공개할까요? | 네 |
| Q3 | npm 패키지 5개는 비공개로 둘까요? | 네 |
| Q4 | 옛 `poppang-design`을 경로마다 넘김 쪽으로 바꾸고 deploy key와 `PAGES_DEPLOY_KEY`를 지울까요? | 네 |
| Q5 | 섹션 배정(시작하기 3 · 기초 6 · 컴포넌트 13 · 플랫폼 1)과 `meta.json` 순서 옮기기 | 네 |
| Q6 | 서랍 경계를 64rem 이하로 할까요? | 네 |
| Q7 | 6차 결정 28의 40rem `.search {flex:1}` 규칙을 없앨까요? | 네 |
| Q8 | 다크에서도 앱 화면 미리보기는 라이트로 둘까요? | 네 |
| Q9 | 테마 버튼을 두 상태(라이트 ↔ 다크, 처음은 시스템)로 할까요? | 네 |
| Q10 | 마지막 수정일을 파일별 마지막 git 커밋 날짜로 하고 CI checkout을 `fetch-depth: 0`으로 할까요? | 네 |
| Q11 | 푸터 구성(이름 · 원천 버전, "문서" 4섹션, "더 보기" GitHub · 설치 안내 · 변경 기록) | 네 |
| Q12 | 콜아웃 첫 사용처를 `platforms.mdx` 첫 단락으로 할까요? | 네 |
| Q13 | 이전 차수 결정(2차 35 · 48 · 53 · 54, 6차 23 · 27 · 32)을 지킬까요? | 네 |
| Q14 | 사이트 미리보기는 PR 본문의 로컬 캡처와 `docs-out` 산출물로 하고, PR마다 배포하지 않을까요? | 네 |

### 확인 못 한 것

| 무엇 | 왜 못 했나 | 영향 받는 곳 | 확인할 방법 |
| --- | --- | --- | --- |
| Actions Pages 배포가 Jekyll을 거치는지, `.nojekyll`이 필요한지, `include-hidden-files`가 v5에서 같은지 | 문서에 명시가 없고 README는 v3 기준이에요 | D-24, 8단계 | 배포 뒤 `_astro/*.css`를 curl로 받아 200인지 봐요 |
| Pages 액션 주 버전 | 문서 예시(`configure-pages@v5` · `upload-pages-artifact@v4` · `deploy-pages@v4`)와 최신 릴리스(v6 · v5 · v5.0.1)가 달라요 | D-23 | 8단계 PR의 Actions 실행 결과 |
| 공개 전환 때 별 · 관찰자가 지워지는지 | 같은 문서를 두 번 읽었는데 내용이 달랐어요 | Q2 | 전환 확인 창의 목록 |
| npm 패키지 가시성이 저장소 공개를 따라 바뀌는지, npm · Maven 익명 설치 | 직접 적은 문장이 없어요 | Q3, R25 | 전환 뒤 `gh api orgs/team-PopPang/packages?package_type=npm` |
| 공개 전환 때 꺼지는 push ruleset을 이 저장소가 쓰는지 | 조사 범위 밖이에요 | R21 | `gh api repos/team-PopPang/PopPang-DesignSystem/rulesets` |
| 보관(archive)한 저장소에서 Pages가 유지되는지, 저장소를 지우면 Pages가 내려가는지 | 문서에 없어요 | D-26, Q4 | 필요할 때 시험 저장소로 확인 |
| 프로젝트 Pages 경로의 저장소 이름 대소문자 구분 | 외부 두 곳을 관측한 결과뿐이에요 | D-22, R23 | 8단계에서 소문자 경로를 curl로 봐요 |
| 프로젝트 Pages가 하위 경로에서 `404.html`을 내주는지 | 조사하지 않았어요 | R20 | 배포 뒤 없는 주소를 curl로 봐요 |
| `useStaticSearch` 결과 행 id 형식(`token:` 접두가 남는지) | `SearchDialog.tsx`만 읽었어요 | D-12, R5 | `search-groups` 테스트에 실제 `search.json` 표본을 넣어요 |
| `validate.mjs` · `json.mjs` · `tailwind.mjs`가 웹 색 둘째 모드를 어떻게 다루는지 | 생성기는 `css.mjs`만 읽었어요 | D-10, 7단계 | 7단계 검사 먼저 때 전체 테스트를 돌려요 |
| CI 얕은 checkout에서 파일별 git 날짜가 나오는지, seed `getMarkdownPageLastModified` 구현 | 조사하지 않았어요 | D-18, R15 | 5단계 산출물에서 쪽마다 날짜가 다른지 봐요 |
| `SiteHeader` 맨 앞 inline 테마 초기화가 번쩍이지 않는지 | 그려 보지 않았어요 | D-8, R10 | 다크를 저장한 채 새로고침해서 봐요 |
| seed 검색 모달 · 서랍을 연 모습 | 헤드리스에서 클릭이 안 됐어요 | R4, R8 | 모양은 코드 기준. 2 · 3단계 눈 확인 |
| seed 사이드바 폭(저장소 240 · 208 · 184px, 1440 캡처에서 약 216px) | 안쪽 여백 포함 여부를 못 봤어요 | R2 | 이 기획은 폭을 바꾸지 않아요 |
| 서랍 안 섹션 탭 `<nav>`와 `nav[data-sidebar]`의 관계 | 검사 정규식이 첫 `</nav>`에서 끊겨요 | R8, 2단계 | 탭을 `nav[data-sidebar]` 밖에 두고 2단계 검사로 확인해요 |

## 개념 정리

| 개념 | 한 줄 뜻 | 이 기능에서 왜 필요한가 | 자세한 곳 |
| --- | --- | --- | --- |
| 섹션 | 시작하기 · 기초 · 컴포넌트 · 플랫폼 4개예요. `docs/lib/sections.ts`의 `sectionOf(url)`이 주소 앞부분으로 정해요(seed `SECTIONS`) | 헤더 탭, 사이드바 거르기, 본문 라벨이 같은 값을 써요 | D-6, 근거 1 |
| 섹션 사이드바 | page tree에서 현재 섹션의 쪽과 그 앞 구분선(`---이름---`)만 남긴 목록이에요(seed `SectionNav`) | 사이드바 묶음 검사가 읽는 쪽이 바뀌어요 | R2, 근거 2 |
| 서랍 | 64rem 이하에서 ☰ 버튼으로 여는 왼쪽 패널이에요(seed `SidePanel`) | 모바일에서 사이드바가 본문을 밀어내는 문제를 풀어요 | R8 |
| scroll-spy | 읽는 절의 목차 링크에 `aria-current="true"`를 붙이고 세로 트랙의 그 구간을 brand 색으로 칠해요(seed는 `data-active`) | 2차 R7("scroll-spy 없음")을 뒤집는 기능이에요 | R9, D-16 |
| `data-theme` | `<html>` 속성 `light` · `dark`예요. 저장 키는 localStorage `pp-theme`예요 | 생성 CSS의 다크 블록이 이 속성으로 켜져요 | D-8, D-10 |
| `theme-dark` 모드 | 웹 세트 `color` 컬렉션의 둘째 모드, 12색이에요 | 다크 값이 사람이 채택한 원천에서 나오게 해요 | D-9 |
| 최근 방문 | localStorage `pp-docs-recent`에 쪽을 로드할 때마다 앞에 넣고 6개까지 둬요(seed `seed-docs-recent`) | 빈 입력 상태의 검색 모달 내용이에요 | R6, D-13 |
| 쪽 순서 | `meta.json`의 평평한 쪽 순서(구분선 제외)예요 | 이전 · 다음 카드를 계산해요 | D-17 |
| Pages 아티팩트 배포 | `upload-pages-artifact`가 `docs/out`을 올리고 `deploy-pages`가 환경 `github-pages`에 게시해요 | SSH deploy key와 별도 저장소가 필요 없어져요 | D-23, 근거 3 |
| base | Astro `base`예요. `/PopPang-DesignSystem`이 되고 대소문자를 그대로 써요 | 모든 링크 · 검사(`out.mjs` BASE) · README 주소가 이 값을 따라요 | D-22, R23 |
| 저장소 범위 패키지 | Maven은 저장소 가시성을 이어받고, npm은 가시성을 따로 정해요 | 공개 전환 뒤 설치 안내 문구가 바뀌어요 | R25, 근거 3 |

## 요구사항과 동작

| 번호 | 조건 | 결과 | 예외 · 비고 | 결정 |
| --- | --- | --- | --- | --- |
| R1 | 문서 쪽을 열어요 | 헤더 가운데에 탭 4개(시작하기 · 기초 · 컴포넌트 · 플랫폼)가 있고, 현재 쪽의 섹션 탭에 `aria-current="page"`가 붙어요. 탭은 섹션 첫 쪽(`/` · `/foundations/color/` · `/components/overview/` · `/platforms/`)으로 가고 `withBase`와 끝 `/`를 써요 | 64rem 이하에서는 헤더 탭을 숨기고 서랍 위쪽에 둬요. 헤더 높이는 목차 `top:4.5rem`과 제목 `scroll-margin-top:5rem`을 넘지 않아요 | D-6 |
| R2 | 문서 쪽을 열어요 | 사이드바에는 현재 섹션의 쪽과 그 앞 구분선 이름만 보여요. 컴포넌트 섹션은 "전체 보기", 버튼 · 칩, 카드, 헤더, 내비게이션 순서예요 | 링크는 정적 HTML의 `nav[data-sidebar]` 안에 있어요 | D-6 |
| R3 | 빌드해요 | 23쪽이 모두 정확히 한 섹션에 들어요 | 배정은 Q5 | D-6 |
| R4 | 돋보기 버튼(aria-label "검색")을 누르거나 ⌘K · Ctrl+K를 눌러요 | 검색 모달이 열리고 입력창에 포커스가 가요. Esc, 바깥 클릭, ⌘K를 다시 누르면 닫혀요 | 단축키는 입력 중에도 동작해요. island가 `client:idle`이라 hydrate 전에는 열리지 않아요 | D-7, D-11 |
| R5 | 검색어를 입력해요 | 결과를 컴포넌트(최대 6) · 토큰(최대 8) · 문서(최대 12) 순으로 묶음 라벨을 달아 보여 줘요 | 문서 상한 12는 지금 값이에요 | D-12 |
| R6 | 입력창이 비어 있어요 | 최근 방문한 쪽을 최대 6개 보여 줘요. 기록이 없으면 "무엇이든 검색해 보세요"를 보여 줘요 | localStorage를 못 쓰면 문구만 보여 줘요 | D-13 |
| R7 | 결과가 없거나 키보드로 골라요 | 결과가 없으면 "검색 결과가 없어요"를 보여 줘요. ↑↓로 하이라이트를 옮기고 Enter로 이동해요. 포커스는 입력창에 남아요 | 섹션 필터 칩과 ASCII 얼굴은 없어요 | D-12 |
| R8 | 폭이 64rem 이하예요 | 사이드바를 숨기고 본문이 먼저 보여요. ☰ 버튼(aria-label "메뉴 열기", `aria-expanded`)이 왼쪽 서랍을 열어요. 서랍에는 섹션 탭과 현재 섹션 목록이 있고 Esc, 배경, 닫기 버튼으로 닫혀요 | 섹션 탭은 `nav[data-sidebar]` 밖에 둬요 | D-14 |
| R9 | 목차가 있는 쪽을 스크롤해요 | 읽고 있는 절의 목차 링크에 `aria-current="true"`가 붙고, 회색 세로 선 위에 그 구간이 brand 색으로 보여요 | JS 전에는 정적 목록이에요. 목차 없는 쪽은 오른쪽 칸을 빼요(6차 결정 27). 제목 "이 쪽에서"는 그대로예요 | D-16 |
| R10 | 테마 버튼(aria-label "테마 전환")을 눌러요 | `<html data-theme>`가 light와 dark를 오가고 localStorage `pp-theme`에 저장돼요. 저장값이 없으면 시스템 설정을 따르고 시스템이 바뀌어도 따라가요 | 첫 칠하기 전에 적용해요 | D-8, D-27 |
| R11 | `data-theme="dark"`예요 | 웹 세트 12색(셸이 쓰는 9종 포함)의 `--pp-color-role-*`가 `theme-dark` 값으로 바뀌어요 | 값은 후보 표에서 사람이 채택해요 | D-9, D-10 |
| R12 | 다크에서 코드 카드와 미리보기를 봐요 | 코드 카드는 Shiki 다크 테마로 바뀌어요 | 앱 화면 미리보기는 라이트 그대로예요(Q8) | D-9 |
| R13 | 홈이 아닌 쪽을 열어요 | `h1` 위에 섹션 이름 라벨이 붙어요 | 홈은 라벨이 없어요 | D-6 |
| R14 | 본문 끝에 이르러요 | 2열 카드가 보여요. 왼쪽 "← 이전 쪽", 오른쪽 "다음 쪽 →"이고 그 아래에 쪽 제목이 있어요 | 첫 쪽은 이전이 없고 끝 쪽은 다음이 없어요. 한쪽만 있어도 자리를 지켜요 | D-17 |
| R15 | 본문 끝에 이르러요 | "마지막 수정 2026. 12. 13." 형식(ko-KR, Asia/Seoul)으로 보여요 | 날짜 원천은 Q10 | D-18 |
| R16 | MDX에서 `Callout`을 import해 써요 | 종류 4개(info · tip · warning · danger)를 왼쪽 선 색으로 나누고 배경은 `surface-muted`예요 | 새 색 값은 없어요. MDX마다 import해요(2차 결정 48) | D-20 |
| R17 | 설치 조각(`InstallSnippet`)을 봐요 | 복사 버튼이 있고 누르면 "복사"가 2초 동안 "복사됨"으로 바뀌어요 | 탭 코드 카드(`PlatformCode`)의 복사는 그대로예요 | D-19 |
| R18 | `h2` · `h3`에 마우스를 올리거나 포커스해요 | 제목 옆에 앵커 링크 버튼이 보이고, 누르면 그 절 주소가 복사돼요 | 버튼은 `<h2>` · `<h3>` 요소 밖에 둬서 제목 안에는 글자만 있어요. id와 `scroll-margin-top`은 그대로예요 | D-19 |
| R19 | 모든 문서 쪽 맨 아래예요 | 위쪽 경계선이 있는 푸터가 보여요(구성은 Q11) | 콘텐츠 폭에 맞춰요 | D-28 |
| R20 | 없는 주소로 가요 | 사이드바 없는 404 쪽에 "쪽을 찾을 수 없어요"와 "홈으로" 링크가 보여요 | Pages가 하위 경로에서 `404.html`을 내주는지는 확인 못 함 | D-28 |
| R21 | 공개로 바꾸기 전이에요 | 공개될 것(git 이력, `analysis/`, `docs/registry/`, `planning/`, Actions 로그, Maven 2, 비공개 포크 분리, GHAS 자동 적용, 활동 공개)을 사용자가 확인하고, 이력에 비밀 키 문자열이 없음을 확인해요 | 되돌려도 이미 공개된 것은 남아요 | D-1 |
| R22 | main push 또는 workflow_dispatch예요 | 공개 저장소 `PopPang-DesignSystem`에서 Actions(`upload-pages-artifact` → `deploy-pages`)로 게시해요. PR은 빌드와 검사만 해요 | `release.yml`의 "docs redeploy"는 그대로 동작해요. `github-pages` 환경은 main만 배포해요 | D-23, D-25 |
| R23 | 사이트를 열어요 | `https://team-poppang.github.io/PopPang-DesignSystem/`에서 열리고 모든 링크가 이 base 아래에 있어요 | 경로의 저장소 이름은 대소문자를 구분해요(관측) | D-22 |
| R24 | 옛 주소 `team-poppang.github.io/poppang-design/...`로 가요 | 같은 경로의 새 주소로 넘어가요. deploy key와 secret `PAGES_DEPLOY_KEY`는 없어요 | GitHub 자동 넘김은 없어요 | D-26 |
| R25 | 설치 안내를 열어요 | "모두 비공개", "비공개 저장소를 받아요" 문구가 바뀐 가시성과 맞아요. SPM 저장소는 공개, Maven은 저장소 가시성을 따르고, npm은 Q3대로예요 | 공개 패키지도 설치 때 토큰이 필요해요(문서 기준) | D-1 |

## 구현 설계

![7차 문서 사이트 틀 · 한 저장소 배포 아키텍처 (안)](images/design-docs-shell-arch-plan.svg)

```text

페이지 라우트 docs/src/pages                      ~ [...slug].astro  Content components: h2 · h3
                                                  + 404.astro  쪽을 찾을 수 없어요 · 홈으로
                                                  (그대로) api/search.json.ts  정적 색인 그대로
레이아웃 docs/src/layouts                         ~ DocsLayout.astro  섹션 라벨 · 이전 · 다음 · 마지막 수정 · 푸터 · 사이드바 없는 변형(404)
셸 컴포넌트 docs/src/components/shell             ~ SiteHeader.astro  탭 · 테마 · ☰ 버튼 · 테마 초기화 inline
                                                  + SectionTabs.astro  시작하기 · 기초 · 컴포넌트 · 플랫폼
                                                  + ThemeButton.astro  theme.ts · pp-theme
                                                  ~ Sidebar.astro  현재 섹션만 · drawer.ts 서랍
                                                  ~ Toc.astro  toc-spy.ts · 세로 트랙
                                                  + PrevNext.astro · LastUpdated.astro  이전 쪽 · 다음 쪽 · 마지막 수정
                                                  + SiteFooter.astro  문서 · 더 보기 링크
island docs/src/components/search                 ~ SearchDialog.tsx  돋보기 + ⌘K 모달(dialog) · 묶음 · 최근 방문 · 키보드
MDX 블록 docs/src/components                      + Callout.astro  info · tip · warning · danger
                                                  + Heading.astro  h2 · h3 앵커 복사(제목 밖 버튼)
                                                  ~ InstallSnippet.astro  복사 버튼
                                                  ~ PlatformCode.astro  Shiki 라이트 · 다크
                                                  (그대로) CopyButton · widgets.ts  copy 위젯 그대로 씀
콘텐츠 원천 docs/content                          ~ meta.json  설치 · 변경 기록 · 통일 규칙 순서만
                                                  ~ platforms.mdx · installation.mdx  Callout 1곳 · 공개 문구
                                                  (그대로) source.ts  getPageTree · 검색 색인
스타일 docs/src/styles                            ~ global.css  @import만 남김
                                                  + 영역별 CSS 7개  base · layout · header · sidebar · search · toc · article
데이터 함수 docs/lib                              + sections.ts  sectionOf(url) · 섹션 4개
                                                  + page-order.ts · last-modified.ts  이전 · 다음 · git 날짜
                                                  + search-groups.ts · recent-pages.ts  컴포넌트 6 · 토큰 8 · 문서 12 · 최근 6
                                                  + toc-active.ts  읽는 절 고르기
검사 · 테스트 docs/checks · docs/test · test      ~ shell · sidebar · mobile · installation · out.mjs  섹션 사이드바 · 40rem · BASE
                                                  + 새 check 8개  header · search · toc · article · footer · notfound · mdx · dark
                                                  + docs/test 6개 · generator-css  순수 함수 · 다크 블록
CI · 설정 .github/workflows · docs                ~ docs.yml  deploy-pages · fetch-depth 0 · [-SSH deploy key · force push-]
                                                  ~ astro.config.mjs  base /PopPang-DesignSystem
                                                  (그대로) release.yml  docs redeploy 그대로
토큰 원천 tokens/web · src/generators · dist/web  ~ collections.yaml · color.yaml  theme-dark 모드 · 12색
                                                  ~ css.mjs  :root[data-theme=dark] 블록
                                                  ~ poppang-tokens.css  npm run generate로만

흐름: [...slug].astro → DocsLayout.astro(레이아웃), [...slug].astro → Heading.astro(components), 404.astro → DocsLayout.astro(사이드바 없음), DocsLayout.astro → SiteHeader.astro(머리), DocsLayout.astro → Sidebar.astro(사이드바), DocsLayout.astro → Toc.astro(목차), DocsLayout.astro → PrevNext.astro · LastUpdated.astro(본문 끝), DocsLayout.astro → SiteFooter.astro(푸터), SiteHeader.astro → SectionTabs.astro(탭), SiteHeader.astro → ThemeButton.astro(테마), SiteHeader.astro → SearchDialog.tsx(client:idle), SectionTabs.astro → sections.ts(sectionOf), Sidebar.astro → sections.ts(sectionOf), Sidebar.astro → source.ts(getPageTree), PrevNext.astro · LastUpdated.astro → page-order.ts · last-modified.ts(순서 · 날짜), SearchDialog.tsx → search-groups.ts · recent-pages.ts(묶음 · 최근), SearchDialog.tsx → api/search.json.ts(fetch), Toc.astro → toc-active.ts(활성 절), platforms.mdx · installation.mdx → Callout.astro(import), InstallSnippet.astro → CopyButton · widgets.ts(copy), global.css → 영역별 CSS 7개(@import), 영역별 CSS 7개 → poppang-tokens.css(--pp-*), css.mjs → collections.yaml · color.yaml(읽기), css.mjs → poppang-tokens.css(generate), release.yml → docs.yml(workflow_dispatch)
```

### 레이어별로 둘 것

| 레이어 | 추가 | 변경 | 그대로 씀 |
| --- | --- | --- | --- |
| 페이지 라우트 | `404.astro` | `[...slug].astro` (`Content components`에 h2 · h3, `[...slug].astro:14-19`) | `api/search.json.ts` |
| 레이아웃 | 없음 | `DocsLayout.astro` (섹션 라벨, 이전 · 다음 · 마지막 수정 · 푸터, 사이드바 없는 변형, `DocsLayout.astro:31-44`) | `docs--no-toc` 분기(`DocsLayout.astro:18,33`) |
| 셸 컴포넌트 | `SectionTabs.astro`, `ThemeButton.astro` + `theme.ts`, `PrevNext.astro`, `LastUpdated.astro`, `SiteFooter.astro` | `SiteHeader.astro`(탭 · 테마 · ☰ · inline 초기화, `SiteHeader.astro:8-10`), `Sidebar.astro`(섹션 거르기 · `drawer.ts`, `Sidebar.astro:14-19`), `Toc.astro`(`toc-spy.ts` · 트랙, `Toc.astro:20-33`) | "원천 버전" 문구(`shell.check.mjs:10`) |
| island | 없음 | `SearchDialog.tsx`(버튼 + `<dialog>`, ⌘K, 묶음, 최근, 키보드, `SearchDialog.tsx:46-72`) | `ExamplePreview.tsx` |
| MDX 블록 | `Callout.astro`, `Heading.astro` + `heading-links.ts` | `InstallSnippet.astro`(복사 버튼, `InstallSnippet.astro:71-75`), `PlatformCode.astro`(Shiki 라이트 · 다크, `PlatformCode.astro:18,89`) | `CopyButton.astro` · `widgets.ts` copy(`widgets.ts:53-66`) |
| 콘텐츠 원천 | 없음 | `meta.json`(순서만, Q5), `platforms.mdx`(Callout 1곳, Q12), `installation.mdx:3,8,23`(공개 문구) | `source.ts`, `content.config.ts` |
| 스타일 | `styles/base · layout · header · sidebar · search · toc · article.css` | `global.css`(`@import`만) | `poppang-tokens.css` 읽기 |
| 데이터 함수 | `sections.ts`, `page-order.ts`, `last-modified.ts`, `search-groups.ts`, `recent-pages.ts`, `toc-active.ts` | 없음 | `component-kinds.ts`, `tokens.ts` |
| 검사 · 테스트 | `header · search · toc · article · footer · notfound · mdx · dark.check.mjs`, `docs/test` 6개(sections · search-groups · recent-pages · toc-active · page-order · last-modified) | `shell · sidebar-components · mobile · installation.check.mjs`, `out.mjs:7`, `test/generator-css.test.mjs`, `readme-docs.test.ts:11` | `overview.check.mjs`(통과 유지) |
| CI · 설정 | 없음 | `docs.yml`(Pages 배포 · `fetch-depth: 0`, `docs.yml:18-19,42-80`), `astro.config.mjs:8-10` | `release.yml` docs redeploy(`release.yml:166-170`) |
| 토큰 원천 | 없음 | `tokens/web/collections.yaml:9-11` · `color.yaml`(`theme-dark`), `analysis/candidates.md` 웹 세트 표(`:109~`), `src/generators/css.mjs:18-24`, `dist/web/poppang-tokens.css`(생성) | 앱 세트 `tokens/app/` |
| GitHub 설정(사람) | Pages Source = GitHub Actions, 환경 `github-pages`(main만) | 가시성 PRIVATE → PUBLIC, 옛 `poppang-design` 내용 | 조직 Free 플랜 |

### 데이터 · 상태 · 배포 설계

- 섹션 판단(D-6): 주소 앞부분 규칙 `sectionOf(url)`을 데이터 함수 하나에 둬요. `meta.json` 구조, 주소, 검색 색인은 그대로예요.
- 클라이언트 JS(D-7): 기능마다 바닐라 모듈 하나를 그 기능의 `.astro` `<script>`에서 불러요. `widgets.ts`처럼 document 이벤트 위임을 써요. 순수 계산(`toc-active` · `search-groups` · `recent-pages` · `page-order`)은 `docs/lib`에 두고 vitest로 확인해요.
- 상태 저장: localStorage `pp-theme`(테마), `pp-docs-recent`(최근 방문 6). 기존 `pp-tabs-sync`와 앞머리를 맞춰요. 저장소를 못 쓰면 기본 동작으로 그려요.
- 다크 값(D-9 · D-10): 웹 세트 원천의 둘째 모드에서 `css.mjs`가 `:root[data-theme="dark"]` 블록을 만들어요. 셸 CSS는 `--pp-*`만 읽어요(2차 결정 35).
- 배포(D-23 · D-24 · D-25): build 잡이 `docs/out`에 `.nojekyll`을 만들고 `upload-pages-artifact@v5`(`include-hidden-files: true`)로 올려요. deploy 잡은 `pages: write` · `id-token: write`, `environment: github-pages`, `deploy-pages@v5`예요. `configure-pages`는 쓰지 않아요. base는 `astro.config.mjs`가 정해요.

## 결정과 질문

### 결정

| 번호 | 결정 | 이유 | 정한 사람 · 날짜 | 반영한 곳 |
| --- | --- | --- | --- | --- |
| D-1 | 소스 저장소 `PopPang-DesignSystem`을 공개로 바꾸고 그 저장소의 Pages로 게시해요. 2 · 3차 결정 36(소스 비공개, 별도 공개 저장소 Pages)을 대체해요 | A 소스 공개: 가장 단순하고 비용이 없어요 / B Team 플랜: 유료 / C Cloudflare Pages: 외부 계정 · 비밀 값 / 지금 구조 유지. 사용자가 A를 골랐어요 | 사용자 · 2026-12-13 | R21, R25, 8단계 |
| D-2 | Seed 틀 8가지를 가져와요. 2차 결정 34(island는 검색만)와 2차 R7(scroll-spy · 다크 토글 없음)을 대체해요. ClientRouter는 쓰지 않아요 | 사용자가 8가지를 모두 골랐어요. ClientRouter는 선택지에 없었고 seed도 사이드바 상태 유지에만 써요(근거 1) | 사용자 · 2026-12-13 | R1~R20 |
| D-3 | 배포 변경을 7차에 한 단계로 넣어요 | 사용자 답 "7차에 한 단계로" | 사용자 · 2026-12-13 | 8단계 |
| D-4 | 이전 차수 결정 중 2차 35 · 48 · 53 · 54, 6차 23 · 27 · 32를 지켜요 | 이번 범위가 이 결정을 바꿀 이유가 없어요. 6차 28은 Q7로 따로 물어요 | 답 전(Q13) | 2~6단계 |
| D-5 | 테크 스펙 하나, 9단계로 해요 | A 둘로 나눔(틀 8 + 배포 5): 규칙의 8단계 기준을 지켜요 / B 하나로 9단계: 한 곳에서 진행을 봐요. 사용자가 B를 골랐어요 | 사용자 · 2026-12-13 | 개발 체크리스트 |
| D-6 | 섹션은 주소 앞부분 규칙 `sectionOf(url)`(섹션 4개)로 정하고 `meta.json`은 평평한 목록 그대로 두고 순서만 옮겨요 | A 주소 규칙: 주소 · 색인 · 검사가 그대로예요 / B 섹션별 폴더 `meta.json`: page tree 모양이 바뀌어 Sidebar와 검사를 다시 써요 / C 파일 옮기기: 주소가 바뀌어 trailing slash 검사(2차 결정 53)가 깨져요. A를 추천 | 추천 · 2026-12-13 (Q5) | R1~R3, R13 |
| D-7 | 셸 JS는 기능마다 바닐라 모듈(`theme.ts` · `drawer.ts` · `toc-spy.ts` · `heading-links.ts`)이고, React island는 검색과 예제 미리보기만 둬요 | A 바닐라 모듈: `widgets.ts` 방식을 따르고 JS가 가장 작아요 / B 기능마다 React island(seed `Toc.tsx`): `client:idle` island가 3개 늘어요 / C 셸 전체 React(seed `SiteHeader` · `DocsNav`): ClientRouter 없이는 이득이 적어요. A를 추천 | 추천 · 2026-12-13 | R4, R8, R9, R10, R18 |
| D-8 | 테마 초기화는 `SiteHeader.astro` 맨 앞 `<script is:inline>`에 둬요. 번쩍이면 5단계에서 `DocsLayout` head로 옮겨요 | head(seed 방식)에 두면 2단계와 5단계가 `DocsLayout`을 겹쳐 고쳐요. body 첫 요소라 본문을 칠하기 전에 돌아요 | 추천 · 2026-12-13 | R10 |
| D-9 | 다크 색 값은 웹 세트 원천 `tokens/web/color.yaml`의 `theme-dark` 모드에 둬요. AI가 대비 수치를 붙인 초안을 `analysis/candidates.md` 웹 세트 표에 올리고 사람이 채택한 값만 넣어요 | A 웹 세트 원천: 값 원칙(README)과 2차 결정 35를 지켜요 / B 셸 전용 값: `global.css:1` "값은 여기에 쓰지 않아요"를 어겨요 / C `color-mix` 파생: 대비를 보장 못 해요. 사용자가 A를 골랐어요 | 사용자 · 2026-12-13 | R11, R12, 7단계 |
| D-10 | 생성 CSS의 다크 블록은 `:root[data-theme="dark"]`일 때만 적용돼요 | A opt-in 속성: 웹 패키지를 쓰는 화면에 영향이 없어요 / B `prefers-color-scheme` 미디어: 소비자 화면이 시스템 다크에서 저절로 바뀌어요 / C `.dark` 클래스: 이 저장소에 쓰는 곳이 없어요. A를 추천 | 추천 · 2026-12-13 | R11 |
| D-11 | 검색 모달은 `SearchDialog.tsx` 안에서 네이티브 `<dialog>`와 `showModal()`로 만들어요 | seed의 Base UI Dialog는 새 의존성이고 fumadocs-ui는 2차에서 뺐어요. React 19만으로 돼요 | 추천 · 2026-12-13 | R4 |
| D-12 | 검색 묶음은 순수 함수 `docs/lib/search-groups.ts`가 나눠요. id가 `token:`으로 시작하면 토큰, 주소가 `/components/`면 컴포넌트, 나머지는 문서예요. 상한은 6 · 8 · 12예요 | `source.ts`를 바꾸지 않아요. 상한은 seed `component-search.ts:12` · `token-search.ts:12`와 지금 문서 상한(`SearchDialog.tsx:42`)이에요 | 추천 · 2026-12-13 | R5, R7 |
| D-13 | 최근 방문은 `SearchDialog`가 mount될 때 현재 쪽을 `pp-docs-recent` 앞에 넣고 중복을 빼 6개까지 둬요 | ClientRouter가 없어 쪽마다 새로 로드되고, 검색 island는 모든 쪽에 있어요 | 추천 · 2026-12-13 | R6 |
| D-14 | 서랍 경계는 64rem 이하예요 | 지금 목차를 숨기는 경계(`global.css:228`)와 같아 경계가 늘지 않고 seed 968px(약 60.5rem)와 가까워요 | 답 전(Q6) | R1, R8 |
| D-15 | 6차 결정 28의 40rem 헤더 규칙 중 `.search {flex:1}`을 없애요. 원천 버전 숨김, 본문 열 `minmax(0, 1fr)`, `.docs-main min-width:0`, 긴 코드 줄바꿈은 그대로예요 | 검색창이 버튼이 되면 그 규칙은 뜻이 없어요 | 답 전(Q7) | 2단계 |
| D-16 | 목차 트랙은 항목마다 왼쪽 선(회색, 활성은 brand)으로 그리고 활성 절은 `IntersectionObserver`와 순수 함수 `toc-active.ts`로 골라요 | seed의 SVG + `clip-path` + `ResizeObserver`(`Toc.tsx:40-91`)는 코드가 커요. 선 하나로도 구간이 이어져 보여요 | 추천 · 2026-12-13 | R9 |
| D-17 | 이전 · 다음은 `meta.json` 전체 순서를 따르고 섹션을 넘어가요 | 플랫폼 섹션은 1쪽뿐이라 섹션 안에서만 고르면 그 쪽에는 이전도 다음도 없어요 | 추천 · 2026-12-13 | R14 |
| D-18 | 마지막 수정일은 파일별 마지막 git 커밋 날짜이고 CI build 잡 checkout은 `fetch-depth: 0`이에요 | A git 날짜: 사람이 고칠 필드가 늘지 않아요 / B frontmatter 필드: 매번 고쳐야 하고 fumadocs 스키마 허용 여부를 확인 못 했어요. A를 추천 | 답 전(Q10) | R15, 5 · 8단계 |
| D-19 | `[...slug].astro`의 `<Content components={{ h2, h3 }} />`로 제목을 `Heading.astro`에 맞추고, 설치 조각은 `InstallSnippet.astro`에 복사 버튼을 더해요. MDX 블록(Callout)은 계속 MDX마다 import해요 | 2차 결정 48의 단서("안 되면 공식 방식")를 써요. A components 바꾸기: 정적 HTML에 버튼이 있어요 / B 런타임 스크립트로 붙이기: JS 전에는 버튼이 없어요 / C rehype 플러그인: 새 의존성. A를 추천. MDX 코드 울타리는 0개라 `pre`는 바꾸지 않아요 | 추천 · 2026-12-13 | R17, R18 |
| D-20 | 콜아웃 4종의 선 색은 info=`focus`, tip=`state-open`, warning=`state-upcoming`, danger=`brand-strong`이고 배경은 `surface-muted`예요 | 웹 세트에 있는 색만 써요. seed 6종(`callout.tsx:5-48`)에서 줄였어요 | 추천 · 2026-12-13 | R16 |
| D-21 | `global.css`를 영역별 파일 7개로 나누는 일을 1단계로 따로 둬요. `mobile.check.mjs`는 1단계에서 읽는 파일 목록만, 2단계에서 헤더 단정만 고쳐요 | 여러 단계가 `global.css`를 함께 고치는 겹침을 없애요. `mobile.check.mjs`는 두 단계가 다른 줄을 고치는 예외예요 | 추천 · 2026-12-13 | 1 · 2단계 |
| D-22 | 저장소 이름은 그대로 두고 새 주소를 `https://team-poppang.github.io/PopPang-DesignSystem/`, base를 `/PopPang-DesignSystem`으로 해요 | A 이름 유지: SPM 저장소 주소(`README.md:9`)를 건드리지 않아요 / B `poppang-design`으로 이름 바꾸기: 주소는 지키지만 SPM · Maven 주소가 리다이렉트에 기대고 이름 충돌 처리를 확인 못 했어요. 사용자가 A를 골랐어요 | 사용자 · 2026-12-13 | R23, 8단계 |
| D-23 | 공식 Actions 배포(`upload-pages-artifact@v5` · `deploy-pages@v5`)로 바꾸고 SSH · force push 단계는 빼요. `configure-pages`(최신 v6)는 쓰지 않아요 | A 공식 배포: secret이 필요 없어요 / B gh-pages 브랜치: 빌드 결과 커밋이 소스 이력에 섞여요. base는 Astro 설정이 정해서 `configure-pages`가 할 일이 없어요 | 추천 · 2026-12-13 | R22, 8단계 |
| D-24 | 빌드 결과에 `.nojekyll`을 만들고 `include-hidden-files: true`로 올려요 | Actions 배포가 Jekyll을 거치는지 확인 못 해서 `_astro` 보호 이유(`docs.yml:72-73`)를 그대로 지켜요 | 추천 · 2026-12-13 | R22 |
| D-25 | `github-pages` 환경의 배포 브랜치를 main으로 제한해요 | GitHub 문서 권장이고 공개 저장소라 Free에서도 환경을 설정할 수 있어요 | 추천 · 2026-12-13 | R22 |
| D-26 | 옛 `poppang-design` 저장소를 경로마다 meta refresh 쪽으로 바꾸고, deploy key와 secret `PAGES_DEPLOY_KEY`를 지워요 | A 넘김 쪽: 옛 링크가 살아요 / B 보관: Pages 유지 여부를 확인 못 했어요 / C 삭제: Pages가 내려가는지 확인 못 했고 옛 링크가 끊길 수 있어요. A를 추천 | 답 전(Q4) | R24 |
| D-27 | 테마 버튼은 두 상태(라이트 ↔ 다크 저장)이고 처음에는 시스템을 따라요 | seed 동작(`root-attributes.ts:23,78-81`)과 같아요. 세 상태는 한 번 더 눌러야 해요 | 답 전(Q9) | R10 |
| D-28 | 404는 `docs/src/pages/404.astro`가 `DocsLayout`의 사이드바 없는 변형으로 그리고, 푸터는 `SiteFooter.astro`로 `DocsLayout` 아래에 둬요 | 셸을 하나로 유지해요. seed도 사이드바 없는 문서 셸을 써요(`404.astro:16-26`) | 추천 · 2026-12-13 | R19, R20 |

### 질문

| 번호 | 질문 | 추천 | 이유 | 답 |
| --- | --- | --- | --- | --- |
| Q1 | 6차에서 7차로 미룬 llms.txt · 문서 MCP · Skill을 8차로 미루고 README 로드맵 · STATUS를 9단계에서 고칠까요? | 네 | 이번 기획이 7차 번호를 써서 약속과 겹쳐요 | |
| Q2 | 공개하면 git 이력, `analysis/` 후보 표, `docs/registry/` 앱 소스, `planning/`, Actions 로그가 공개되고, Maven 2개가 공개로 바뀌고, 비공개 포크가 떨어져 나가고, GHAS가 켜지고, 활동이 공개돼요. 이력 비밀 키 점검이 0줄이면 이대로 공개할까요? | 네 | 사용자가 고른 안 A의 범위예요. `README.md:84`의 "후보 표는 비공개 그대로"는 이 결정으로 사라져요 | |
| Q3 | npm 패키지 5개는 비공개로 둘까요? | 네 | npm은 저장소 가시성을 따라가지 않고, 공개해도 설치에 토큰이 필요하다는 문서라 얻는 게 적어요 | |
| Q4 | 옛 `poppang-design` 저장소를 경로마다 새 주소로 넘기는 쪽으로 바꾸고 deploy key와 `PAGES_DEPLOY_KEY`를 지울까요? | 네 | GitHub은 옛 Pages 주소를 넘겨 주지 않아요(D-26) | |
| Q5 | 섹션을 시작하기 3(홈 · 설치 안내 · 변경 기록을 홈 바로 아래로), 기초 6(색 ~ 토큰 레퍼런스 + 통일 규칙을 토큰 레퍼런스 다음으로), 컴포넌트 13(그대로), 플랫폼 1(플랫폼 지원)로 나누고 `meta.json`은 순서만 옮길까요? | 네 | 23쪽이 빠짐없이 들어가고 컴포넌트 묶음 순서(6차 결정 23)가 그대로예요 | |
| Q6 | 서랍 경계를 64rem 이하로 할까요? | 네 | D-14 | |
| Q7 | 6차 결정 28의 40rem `.search {flex:1}` 규칙을 없애고 `mobile.check`를 맞출까요? | 네 | D-15 | |
| Q8 | 다크에서도 앱 화면 미리보기(홈 컴포넌트 · Button 등)는 앱 색(라이트) 그대로 둘까요? | 네 | 앱 세트에는 다크 값이 없어요(`README.md:82`) | |
| Q9 | 테마 버튼을 두 상태(라이트 ↔ 다크, 처음은 시스템)로 할까요? | 네 | D-27 | |
| Q10 | 마지막 수정일을 파일별 마지막 git 커밋 날짜로 하고 CI checkout을 `fetch-depth: 0`으로 할까요? | 네 | D-18 | |
| Q11 | 푸터를 왼쪽 "Poppang Design"과 원천 버전, 오른쪽 열 "문서"(섹션 4개)와 "더 보기"(GitHub 저장소 · 설치 안내 · 변경 기록)로 하고 저작권 줄은 뺄까요? | 네 | 저장소가 공개돼 GitHub 링크에 뜻이 생겨요. seed 푸터 열(`footer-content.ts:45-72`)을 줄였어요 | |
| Q12 | 콜아웃 첫 사용처를 `platforms.mdx` 첫 단락("STATUS.md를 빌드 때 읽어요" 안내) 한 곳으로 할까요? | 네 | 콜아웃 사용처가 지금 없어서 한 곳은 있어야 눈 확인과 검사를 해요. `installation.mdx`는 8단계가 고쳐서 피해요 | |
| Q13 | 이전 차수 결정 2차 35 · 48 · 53 · 54, 6차 23 · 27 · 32를 지킬까요? | 네 | D-4 | |
| Q14 | 사이트 변경 미리보기는 PR 본문에 로컬 빌드 캡처(1440 · 390)와 Actions `docs-out` 산출물 링크로 하고, PR마다 배포하지 않을까요? | 네 | Pages는 저장소당 사이트 하나예요. 2차 결정 44도 브랜치 프리뷰를 규모 대비 크다고 뺐어요 | |

## 개발 체크리스트

검증 명령: `npm test` (package.json:15, vitest 이름 거르기 `npm test -- <이름>`), `npm run check` (package.json:17), `npm run docs:build` (package.json:19), `npm run docs:check` (package.json:20, 이름 거르기 `npm run docs:check -- <이름> …`)

### 1. 셸 CSS 나누기 (R1, R8, R9 준비)

대상: `docs/src/styles/global.css`, 새 `docs/src/styles/{base,layout,header,sidebar,search,toc,article}.css`, `docs/checks/mobile.check.mjs`의 읽는 파일 목록(`mobile.check.mjs:5-7`)

건드리지 않을 것: 규칙 내용(옮기기만 해요), 마크업, `OverviewCards.css`

완료 조건: `npm run docs:build && npm run docs:check` 종료 코드 0

눈 확인: 1440 · 390에서 홈 · Button · 전체 보기 쪽이 나누기 전과 같아요

- [ ] 검사 먼저: `mobile.check.mjs`가 나눈 파일들을 읽게 고쳐요. 파일이 없어 실패해야 해요
- [ ] 규칙을 영역 파일로 옮기고 `global.css`에는 `@import`만 남겨요. 40rem · 64rem 규칙은 각 영역 파일로 나눠요

### 2. 헤더 탭 · 섹션 사이드바 · 서랍 · 테마 버튼 (R1, R2, R3, R8, R10)

대상: `docs/lib/sections.ts`, `docs/test/sections.test.ts`, `SiteHeader.astro`, 새 `SectionTabs.astro` · `ThemeButton.astro` · `theme.ts`, `Sidebar.astro`, 새 `drawer.ts`, `docs/content/meta.json`(순서), `header.css` · `sidebar.css` · `layout.css`, `shell.check.mjs` · `sidebar-components.check.mjs` · `mobile.check.mjs`(헤더 단정), 새 `header.check.mjs`

건드리지 않을 것: `DocsLayout.astro`(5단계), `SearchDialog.tsx`(3단계), 컴포넌트 묶음 이름과 순서(6차 결정 23), 본문 열 · `.docs-main min-width:0` 규칙

완료 조건: `npm test -- sections component-kinds && npm run docs:build && npm run docs:check -- shell header sidebar mobile` 종료 코드 0

눈 확인: 1440에서 탭 4개가 보이고 컴포넌트 쪽에서 "컴포넌트" 탭이 강조되며 사이드바는 그 섹션뿐이에요. 390에서 본문이 먼저 보이고 ☰가 탭과 목록이 든 서랍을 열어요. 테마 버튼을 누르면 `<html data-theme>`가 바뀌어요

- [ ] 검사 먼저: `sections.test.ts`(23쪽 모두 한 섹션, Q5 배정)와 `header.check.mjs`(탭 4개, `aria-current`, aria-label "테마 전환" · "메뉴 열기", 탭이 `nav[data-sidebar]` 밖)를 더해요. 실패해야 해요
- [ ] `sidebar-components.check.mjs:12,19`가 `components/overview/index.html`의 사이드바를 읽게 고치고, 홈 사이드바에는 컴포넌트 링크가 없다는 단정을 더해요
- [ ] `mobile.check.mjs`의 헤더 단정을 Q7 답대로 고쳐요
- [ ] `sections.ts`, `SectionTabs`(`Astro.url`로 현재 섹션), Sidebar 거르기 · 서랍, `ThemeButton`과 `SiteHeader` 맨 앞 inline 초기화(D-8), `meta.json` 순서 옮기기
- [ ] `Sidebar.astro:2` 주석의 2차 결정 34를 D-2로 바꿔요

### 3. 검색 모달과 결과 (R4, R5, R6, R7)

대상: `SearchDialog.tsx`, `search.css`, 새 `docs/lib/search-groups.ts` · `recent-pages.ts`, `docs/test/search-groups.test.ts` · `recent-pages.test.ts`, 새 `search.check.mjs`

건드리지 않을 것: `source.ts`, `api/search.json.ts`, `SiteHeader.astro`(mount 줄 그대로)

완료 조건: `npm test -- search-groups recent-pages && npm run docs:build && npm run docs:check -- search shell` 종료 코드 0

눈 확인: 1440에서 ⌘K로 모달이 열리고 컴포넌트 · 토큰 · 문서 묶음이 보이며 ↑↓ · Enter · Esc가 동작해요. 390에서 돋보기 버튼이 거의 전체 폭 모달을 열어요. 빈 입력에서 최근 방문이나 "무엇이든 검색해 보세요"가 보여요

- [ ] 검사 먼저: 묶음 · 상한 6/8/12, 최근 6개와 중복 빼기의 순수 함수 테스트와 `search.check.mjs`(헤더에 `<input type="search">`가 없고 aria-label "검색" 버튼이 있음)를 더해요. 실패해야 해요
- [ ] `<dialog>` 모달, ⌘K · Ctrl+K, 키보드, 묶음 라벨, 문구를 넣고 `SearchDialog.tsx:1` 주석을 고쳐요

### 4. 목차 scroll-spy (R9)

대상: `Toc.astro`, 새 `toc-spy.ts` · `docs/lib/toc-active.ts`, `docs/test/toc-active.test.ts`, `toc.css`, 새 `toc.check.mjs`

건드리지 않을 것: 목차 깊이 h2 · h3, `docs--no-toc` 분기, `overview.check.mjs`

완료 조건: `npm test -- toc-active && npm run docs:build && npm run docs:check -- toc overview` 종료 코드 0

눈 확인: 1440 Button 쪽을 스크롤하면 강조와 트랙 구간이 따라와요. 390에서는 목차가 숨겨져 있어요

- [ ] 검사 먼저: `toc-active` 테스트(제목 위치와 스크롤 → 활성 id)와 `toc.check`(`aside.toc`에 트랙 표지 속성)를 더해요. 실패해야 해요
- [ ] 스크립트와 트랙 CSS를 넣고 `Toc.astro:2` 주석을 고쳐요

### 5. 본문 머리 · 끝, 푸터, 404 (R13, R14, R15, R19, R20)

대상: `DocsLayout.astro`, 새 `PrevNext.astro` · `LastUpdated.astro` · `SiteFooter.astro` · `docs/src/pages/404.astro`, 새 `docs/lib/page-order.ts` · `last-modified.ts`, `docs/test/page-order.test.ts` · `last-modified.test.ts`, `article.css`, 새 `article · footer · notfound.check.mjs`

건드리지 않을 것: `<div class="docs docs--no-toc"` 마크업(`overview.check.mjs:44`), `[...slug].astro`(6단계), `docs.yml`(8단계)

완료 조건: `npm test -- page-order last-modified && npm run docs:build && npm run docs:check -- article footer notfound overview shell` 종료 코드 0

눈 확인: 1440 Button 쪽에서 h1 위에 "컴포넌트", 끝에 이전 · 다음 카드와 마지막 수정일, 아래에 푸터가 보여요. 390에서 카드가 세로로 쌓여요. 없는 주소에서 404 쪽이 보여요

- [ ] 검사 먼저: `page-order` 테스트(홈은 이전 없음, 플랫폼 지원은 다음 없음, Q5 순서), `last-modified` 테스트(ko-KR · Asia/Seoul 형식), 세 check(라벨, 카드 href가 빌드된 쪽, "마지막 수정", 푸터 링크, `out/404.html`에 `data-sidebar` 없음)를 더해요. 실패해야 해요
- [ ] 컴포넌트와 `DocsLayout` 배치를 넣어요. 테마 번쩍임이 보이면 D-8대로 초기화를 head로 옮겨요

### 6. MDX 블록 (R16, R17, R18)

대상: 새 `Callout.astro` · `Heading.astro` · `heading-links.ts`, `InstallSnippet.astro`, `[...slug].astro`, `docs/content/platforms.mdx`(Callout 1곳, Q12), 새 `mdx.check.mjs`

건드리지 않을 것: `PlatformCode.astro`(7단계), `widgets.ts`, 제목 글자 · id, `installation.mdx` · `installation.check.mjs`(8단계)

완료 조건: `npm test -- content-literals && npm run docs:build && npm run docs:check -- mdx installation` 종료 코드 0

눈 확인: 1440에서 제목에 마우스를 올리면 링크 버튼이 보이고, 플랫폼 지원 쪽 콜아웃과 설치 조각 "복사" 버튼이 동작해요. 390에서 콜아웃과 버튼이 넘치지 않아요

- [ ] 검사 먼저: `mdx.check`(콜아웃 `data-callout`, 설치 조각 `data-widget="copy"`, Button 쪽 h2 옆 앵커 버튼)를 더해요. 실패해야 해요
- [ ] `installation.check.mjs:43,52`의 `<h2>…</h2>` 정규식이 그대로 통과하는지 봐요(버튼이 제목 밖이라 통과해야 해요)

### 7. 다크 색 (R11, R12)

대상: `analysis/candidates.md` 웹 세트 표(`:109~`), `tokens/web/collections.yaml` · `color.yaml`, `src/generators/css.mjs`, `test/generator-css.test.mjs` · `test/expected`, `dist/`(`npm run generate`로만), `base.css`(`color-scheme`), `PlatformCode.astro`, 새 `dark.check.mjs`

건드리지 않을 것: 앱 세트 `tokens/app/`, 미리보기 `--pp-app-*`(Q8), README(9단계)

완료 조건: `npm test && npm run check && npm run docs:build && npm run docs:check -- dark` 종료 코드 0

눈 확인: 1440 · 390에서 다크로 바꾸면 헤더 · 사이드바 · 본문 · 검색 모달 · 코드 카드가 어두워지고 앱 미리보기는 라이트로 남아요

- [ ] 검사 먼저: `generator-css` 테스트에 `theme-dark` 모드 → `:root[data-theme="dark"]` 블록 케이스를 더해요. 실패해야 해요(`css.mjs:20`은 첫 모드만 써요)
- [ ] 다크 12색 초안을 대비 수치와 함께 후보 표에 올리고, 사람이 채택한 값만 원천에 넣고 `npm run generate`를 돌려요
- [ ] Shiki를 라이트 · 다크 두 테마로 바꾸고 `pre` 배경 `!important`(`PlatformCode.astro:89`)를 다크에서도 맞춰요

### 8. 한 저장소 배포 (R21, R22, R23, R24, R25)

대상: 저장소 git 이력(읽기만), `.github/workflows/docs.yml`, `docs/astro.config.mjs`, `docs/checks/out.mjs`, `docs/content/get-started/installation.mdx:3,8,23`, `docs/checks/installation.check.mjs`, GitHub 설정(사람: 가시성 · Pages Source · 환경), 옛 `team-PopPang/poppang-design` 저장소 내용 · deploy key, secret `PAGES_DEPLOY_KEY`

건드리지 않을 것: `README.md` · `STATUS.md` · `readme-docs.test.ts`(9단계), `release.yml`, 패키지 이름 `@team-poppang/poppang-design-*` · `com.poppang.design:poppang-design-android*`, build 잡의 검사 단계 순서

완료 조건: `npm run docs:build && npm run docs:check` 종료 코드 0, `gh repo view team-PopPang/PopPang-DesignSystem --json visibility` 출력 `PUBLIC`, `curl -s -o /dev/null -w '%{http_code}' https://team-poppang.github.io/PopPang-DesignSystem/` 출력 `200`, `curl -s https://team-poppang.github.io/poppang-design/components/button/ | grep -c 'PopPang-DesignSystem/components/button/'` 출력 1 이상, `gh secret list -R team-PopPang/PopPang-DesignSystem`에 `PAGES_DEPLOY_KEY` 없음

눈 확인: 1440 · 390에서 새 주소의 홈과 `components/button/`이 스타일(`_astro` CSS)째로 보이고, 설치 안내의 공개 문구가 바뀌어 있어요

- [ ] 검사 먼저: `git log --all -p | grep -cE 'BEGIN [A-Z ]*PRIVATE KEY|gh[pousr]_[A-Za-z0-9]{36}|github_pat_|npm_[A-Za-z0-9]{36}'` 출력을 기록해요. 1 이상이면 공개를 멈추고 질문으로 돌려요. 새 주소 curl `404`와 `installation.check.mjs`에 "모두 비공개" · "비공개 저장소" 문구가 없다는 단정(지금 실패)도 기록해요
- [ ] Q2 답대로 공개 범위를 확인받아요
- [ ] `astro.config.mjs` base와 주석(2차 결정 36 → D-1, D-22), `out.mjs:7` BASE를 바꿔요
- [ ] `docs.yml`: checkout `fetch-depth: 0`(Q10), `touch docs/out/.nojekyll`, `upload-pages-artifact@v5`(path `docs/out`, `include-hidden-files: true`), deploy 잡 `pages: write` · `id-token: write` · `environment: github-pages` · `deploy-pages@v5`, SSH 단계 지우기, 머리 주석 고치기(D-23, D-24)
- [ ] `installation.mdx` 공개 문구를 실제 가시성(`gh api orgs/team-PopPang/packages?package_type=maven` · `npm`)에 맞춰 고쳐요(Q3)
- [ ] 사람: 가시성 공개, Pages Source = GitHub Actions, `github-pages` 환경 배포 브랜치 main(D-25). 그 뒤 이 단계 PR을 main에 합쳐요
- [ ] `gh workflow run docs.yml --ref main`(`release.yml:170`과 같은 호출)으로 배포가 한 번 더 도는지, 소문자 경로가 404인지 기록해요
- [ ] 옛 저장소에 `docs/out`의 `index.html` 경로마다 meta refresh 쪽을 올리고 deploy key와 secret을 지워요(Q4)

### 9. 통합 확인과 문서 (R1~R25)

대상: `README.md`(`:5,30,84,203` 주소 · 배포 규칙, `:82` 다크 문구, `:18` 기획 폴더, 로드맵), `STATUS.md:14,16`, `docs/test/readme-docs.test.ts:11`, 2차 `tech-spec.md`의 결정 34 · R7 줄에 "7차에서 바뀜" 표시

건드리지 않을 것: 코드

완료 조건: `npm test && npm run check && npm run docs:build && npm run docs:check` 종료 코드 0

눈 확인: 홈 · Button · 전체 보기 · 설치 안내 · 404 쪽을 1440과 390에서, 라이트와 다크로 모두 봐요

- [ ] 검사 먼저: `readme-docs.test.ts:11`의 기대 주소를 새 주소로 바꿔요. 지금 README로는 실패해야 해요
- [ ] README · STATUS 주소와 배포 규칙 줄, 다크 문구, 7차 기획 폴더, Q1 답대로 로드맵을 고쳐요

## 근거 1. Seed Design 문서 사이트 (seed-design `f3bbe9f` · seed-design.io, 2026-12-13)

gp-research-app(sonnet) 조사예요. 경로는 `docs/` 기준이에요. 캡처는 1440 · 390으로 seed와 우리 사이트를 같이 찍었어요.

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| 셸 | Astro 정적 셸 + fumadocs 데이터 엔진이에요 | `AGENTS.md:3` |
| 헤더 | 로고, 가운데 섹션 탭 7개(현재 섹션 배경 강조), 오른쪽 테마 · 검색 원형 버튼이에요. sticky, 높이 76 · 72 · 64px(≥1120 · ≥968 · 그 밖)예요. GitHub 링크는 푸터에만 있어요 | `src/shell/SiteHeader.tsx:74-89,161-195`, `components/header/nav-items.ts:36-49` |
| 단축키 | Meta/Ctrl+K로 검색을 열고 닫아요(입력 중에도). `d`는 테마 전환(입력 중 제외)이에요 | `src/shell/client.ts:46-49` |
| 사이드바 | 현재 섹션 것만 보여요. `---이름---` 구분선이 묶음 제목이에요. 폭 240 · 208 · 184px(≥1280 · ≥1120 · ≥968)예요. 폴더 접기, featured 점이 있어요 | `src/shell/nav-model.ts:12-57`, `DocsNav.tsx:123-197`, `DocsShell.astro:116-152` |
| 모바일 | 968px 미만은 사이드바를 숨기고 ☰ 버튼이 전체 폭 `SidePanel` 서랍을 열어요 | `DocsNav.tsx:233,315-319`, `mobile-nav-panel.tsx:55-80` |
| 목차 | 제목 "목차", 폭 200px, ≥1280px에서만 보여요. scroll-spy(`fumadocs-core/toc`, `data-active`)와 SVG 트랙(1.5px, `clip-path`)이 있어요. `client:idle`이에요 | `Toc.tsx:8,40-91,146,167-180`, `DocsArticle.astro:144` |
| 레이아웃 | 전체 최대 97rem, 본문 900px 가운데(`full`이면 1285px)예요 | `DocsShell.astro:107-157`, `DocsArticle.astro:47-48` |
| 본문 머리 | 제목 위 섹션 라벨, 설명, 컴포넌트 쪽 플랫폼 상태 체크 줄, 오른쪽 "LLMS.txt ▾" 메뉴가 있어요 | `DocsArticle.astro:52-66`, `platform-status-table.tsx:18-31`, `PageActions.tsx:23` |
| 본문 끝 | "← 이전 문서" · "다음 문서 →" 2열 카드(사이드바 순서, 한쪽만 있어도 자리 고정), "Last updated on" 날짜(ko-KR, Asia/Seoul)예요. 편집 링크는 없어요 | `src/layouts/PrevNext.astro:15-40`, `source.ts:586-604`, `DocsArticle.astro:29-31,86-91` |
| 푸터 | 경계선 위, 슬로건 · 저작권, 열 Menu · More(GitHub 포함) · Contact예요 | `components/layout/site-footer.tsx:15-47`, `footer-content.ts:45-72` |
| 검색 | Base UI Dialog, 폭 720px, 섹션 필터 칩, 컴포넌트 최대 6 · 토큰 최대 8 · 문서 묶음, ↑↓←→ · Enter · Esc, 빈 입력이면 최근 방문 6(`seed-docs-recent`), 빈 결과는 ASCII 얼굴 + "검색결과가 없어요."예요 | `components/search/search.tsx:78-100,161,253-281`, `lib/component-search.ts:12`, `lib/token-search.ts:12`, `lib/recent-pages.ts:15-19`, `no-results.tsx:80-121` |
| MDX 블록 | 코드 블록 복사(aria-label "코드 복사"), `Callout` 6종(info · warn · error · success · idea), 제목 앵커 복사, `CatalogGrid`, 아코디언, 탭, 표, `Badge` 등이에요 | `src/mdx/CodeBlock.astro:14-50`, `components/callout.tsx:5-48`, `src/mdx/Heading.astro:16-30` |
| 컴포넌트 쪽 | 디자인 쪽(대표 이미지 · Anatomy · Properties · Guidelines · Specification)과 React 쪽(Installation · Props · Examples)이 따로 있어요 | `content/components/action-button.mdx`, `content/react/components/action-button.mdx:6-45` |
| 다크 | `<html class="light|dark">`, head inline 스크립트가 첫 칠하기 전에 적용, localStorage `theme`, 없으면 `prefers-color-scheme`를 따라요. 홈은 light 고정이에요 | `src/shell/root-attributes.ts:8-23,78-81,112-166` |
| 404 | 사이드바 없는 문서 셸, "페이지를 찾을 수 없습니다.", "홈으로" 버튼이에요 | `src/pages/404.astro:16-26` |
| 클라이언트 라우팅 | `ClientRouter`를 문서 셸에만 두고 사이드바를 `transition:persist`해요. 이유는 폴더 상태 · 스크롤 유지예요 | `DocsShell.astro:5-14,57-85`, `DocsNav.tsx:3-23` |
| 지시문으로 보이는 문장 | `docs/AGENTS.md`(작업자 규칙: 검증 목록을 넓히지 말 것 등), `src/mdx/components.ts` 머리 주석(llms 룰 추가 절차)이 있어요. 따르지 않고 사실로만 썼어요 | `docs/AGENTS.md`, `src/mdx/components.ts:1-30` |

## 근거 2. PopPang-DesignSystem 문서 사이트 (origin/main `6e7f1ce`, 2026-12-13)

gp-research-code(sonnet) 조사와 메인이 직접 확인한 것이에요.

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| 헤더 | 사이트 제목, "원천 버전 {버전}", 항상 보이는 검색 입력창이 전부예요 | `SiteHeader.astro:8-10` |
| 사이드바 | page tree를 평평하게 펴서 구분선 `<li>`와 쪽 `<a>`로 그려요. 현재 쪽은 `aria-current="page"`예요. 접기는 없어요 | `Sidebar.astro:14-33`, `global.css:159-163` |
| 콘텐츠 순서 | `meta.json`은 평평한 23쪽 목록이고 구분선 `---기초---` · `---컴포넌트---` · `---버튼 · 칩---` · `---카드---` · `---헤더---` · `---내비게이션---` · `---규칙과 지원---`이 있어요 | `docs/content/meta.json:4-33` |
| 목차 | h2 · h3, 제목 "이 쪽에서", scroll-spy 없음, h2 · h3이 없으면 `docs--no-toc`로 칸을 빼요 | `Toc.astro:17-33`, `DocsLayout.astro:18,33` |
| 본문 머리 | `<h1>`과 설명 한 단락뿐이에요. 이전 · 다음 · 편집 링크는 없어요 | `DocsLayout.astro:37-39` |
| 검색 | 입력창 아래 결과 목록(모달 아님), 단축키 없음, 최대 12행, 바깥 클릭 · Esc로 닫혀요. 색인은 쪽 + 토큰 83개의 정적 `/api/search.json`이에요 | `SearchDialog.tsx:34-72`, `source.ts:28-63` |
| 폭 · 경계 | `.docs`는 `14rem minmax(0,1fr) 12rem`, 최대 80rem이에요. 64rem 이하는 목차를 숨기고 40rem 이하는 한 칸이에요. 40rem 이하 사이드바를 숨기는 규칙은 없어요 | `global.css:116-123,228-258` |
| 셸 색 | `--pp-color-role-*`를 `global.css`가 9종, `docs/src` 전체가 12종 써요. 웹 세트는 색 12 · 글꼴 1 · 반경 1이고 `:root` 하나예요 | `global.css:11-14,39,65-67`, `dist/web/poppang-tokens.css:4-19` |
| 다크 | `prefers-color-scheme` · `data-theme` · 다크 토큰이 없어요. 웹 색 모드는 `theme-light` 하나예요. `css.mjs`는 첫 모드만 써요 | `tokens/web/collections.yaml:9-11`, `src/generators/css.mjs:18-24`, `README.md:82` |
| 코드 카드 | Shiki `github-light` 고정, `pre` 배경 `!important`예요 | `PlatformCode.astro:18,89` |
| island · 스크립트 | `SearchDialog`(`client:idle`), `ExamplePreview`(`client:visible`), 바닐라 `widgets.ts`(탭 · 복사 · 방향키, document 위임, localStorage `pp-tabs-sync`)예요 | `SiteHeader.astro:10`, `ComponentExample.astro:24`, `widgets.ts:6,53-93` |
| MDX | 쪽마다 import해요. 콜아웃이 없어요. 코드 울타리(```)는 23쪽에 0개예요. `InstallSnippet`에는 복사 버튼이 없어요 | `button.mdx:6-9`, `grep -rn '```' docs/content | wc -l` 출력 0, `InstallSnippet.astro:71-75` |
| 검사 | `shell.check`(원천 버전 문구, `nav[data-sidebar]` 링크), `sidebar-components.check`(`:12,19`에서 쪽 HTML을 읽고 묶음 문구 단정), `overview.check`(`docs--no-toc`), `mobile.check`(40rem 규칙을 `global.css` 원문 정규식으로), `installation.check`(`<h2>` 글자 정규식 `:43,52`)예요 | `docs/checks/*.check.mjs` |
| 명령 | `npm test`(vitest, 뒤 이름으로 거름), `npm run check`, `npm run docs:build`, `npm run docs:check`(`docs/checks/**/*.check.mjs`, 뒤 이름 여러 개로 거름)예요 | `package.json:15-20`, `docs/vitest.out.config.mjs:6` |
| 배포 | `docs.yml` build 잡(npm ci → test → check → docs:build → docs:check → `docs-out` 업로드), deploy 잡은 main push · dispatch에서만 SSH 키(`PAGES_DEPLOY_KEY`)로 `team-PopPang/poppang-design`에 force push해요. `release.yml:166-170`이 `gh workflow run docs.yml --ref main`을 불러요 | `.github/workflows/docs.yml:5-80`, `release.yml:166-170` |
| 저장소 | `gh repo view` 결과 `PopPang-DesignSystem`은 `PRIVATE`, `poppang-design`은 `PUBLIC`, 조직 플랜은 `free`예요 | 메인 실행 2026-12-13 |
| 주소를 적은 곳 | `astro.config.mjs:8-10`(base `/poppang-design`), `README.md:5,30,84,203`, `STATUS.md:14`, `installation.mdx:3,8,23`(비공개 문구) | 메인 grep 2026-12-13 |
| 후보 표 | 웹 세트 표가 `analysis/candidates.md:107~`에 있어요 | `analysis/candidates.md:107-116` |

## 근거 3. GitHub Pages · Packages 공개 전환 (docs.github.com, 2026-12-13)

gp-research-web(sonnet) 조사예요. docs.github.com 문서에는 작성일이 표시되지 않아요.

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| Free의 Pages | "If the account that owns the repository uses GitHub Free or GitHub Free for organizations, the repository must be public." | https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site |
| 비공개 게시 | Pages를 비공개로 게시하려면 Enterprise Cloud가 필요해요 | https://docs.github.com/en/organizations/managing-organization-settings/managing-the-publication-of-github-pages-sites-for-your-organization |
| 가시성과 주소 | 저장소 가시성을 바꾸면 Pages 주소가 바뀔 수 있다고 적혀 있어요 | https://docs.github.com/en/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites |
| Actions 배포 | 권한 `pages: write` · `id-token: write`, 환경 `github-pages`, Source = GitHub Actions예요. 문서 예시는 `configure-pages@v5` · `upload-pages-artifact@v4` · `deploy-pages@v4`이고 최신 릴리스는 v6.0.0(2026-03-25) · v5.0.0(2026-04-10) · v5.0.1(2026-09-01)이에요 | https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages, api.github.com 릴리스 |
| 환경 보호 | 기본 브랜치만 배포하게 보호 규칙을 두라고 권해요. Free는 공개 저장소에서만 환경을 설정할 수 있어요 | https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments |
| 숨김 파일 | `upload-pages-artifact`의 `include-hidden-files` 기본값은 false예요(README v3 예시) | https://github.com/actions/upload-pages-artifact |
| 주소 대소문자 | 주소 형식은 `<owner>.github.io/<repositoryname>`예요. 관측 결과 owner는 대소문자를 가리지 않고 경로의 저장소 이름은 가렸어요(`alamofire.github.io/Alamofire/` 열림, `/alamofire/` 404) | https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages, 관측 |
| 이름 바꾸기 | 웹 · git 주소는 넘겨 주지만 프로젝트 Pages 주소는 넘겨 주지 않아요. 옛 이름을 다시 쓰면 넘김이 멈춰요 | https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository |
| 패키지 가시성 | Maven은 저장소 범위 권한이라 저장소의 권한과 가시성을 이어받아요. npm은 세분 권한이라 가시성을 따로 정해요. 공개 패키지도 설치에 토큰(`read:packages`)이 필요해요 | https://docs.github.com/en/packages/learn-github-packages/about-permissions-for-github-packages, https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry |
| 공개 전환 | 비공개 포크가 떨어져 나가고, 누구나 포크할 수 있고, Actions 기록 · 로그가 공개되고, GHAS가 켜지고, push ruleset이 꺼지고, 활동이 공개돼요. 공개 저장소의 secret scanning은 무료로 돌아요 | https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility, https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning |
| 옛 주소 넘김 | GitHub이 옛 Pages 주소를 넘겨 주는 기능은 못 찾았어요. 경로마다 meta refresh `index.html`을 두는 방식이 쓰여요 | renaming 문서, https://gist.github.com/domenic/1f286d415559b56d725bee51a62c24a7 |

## 진행과 이력

### 진행 기록

- 2026-12-13: 6차 상태를 확인한 뒤 사용자가 Seed Design 사이트 틀을 더 가져오자고 해서 global-planning을 시작했어요. seed-design을 스크래치 폴더에 얕은 클론(`f3bbe9f`)으로 받았어요.
- 2026-12-13: 조사 3건을 띄웠어요. seed 문서 사이트(gp-research-app · sonnet, 캡처 포함), 이 저장소 문서 사이트(gp-research-code · sonnet), GitHub Pages · Packages 공개 전환(gp-research-web · sonnet, 플랫폼 제약이 계획을 바꿀 수 있어서)이에요. 조사 전후 두 저장소의 `git status --porcelain`은 같았어요(0줄).
- 2026-12-13: 사용자 답: 배포는 소스 저장소 공개(안 A), 배포 변경은 7차에 한 단계로, Seed 틀 8가지를 모두 가져와요. 계획 뒤 질문 답: 스펙 하나 9단계, 저장소 이름 유지 · 새 주소, 다크 값은 웹 세트 원천이에요.
- 2026-12-13: 계획(gp-plan · opus)을 세웠어요. 계획은 스펙 둘(틀 8 + 배포 5)을 추천했지만 사용자가 하나로 9단계를 골랐어요.
- 2026-12-13: 검토(gp-review · opus) 판정 `어긋남 13 · 애매 9 · 대조 못 함 45`. 검토: 어긋남 13건 중 13건 반영(미리보기 요청을 Q14로, 이전 차수 결정 유지를 Q13 추천으로, `configure-pages` 버전, 저장소 삭제 · Pages를 확인 못 함으로, 파일 겹침 4곳을 단계 재배치로, `mobile.check` 예외를 D-21에, `installation.check` 정규식을 R18 조건으로, MDX 코드 울타리 0개라 `pre` 범위에서 뺌, 폴더 번호를 하나로, 테스트 6개, 색 9 · 12종, `sidebar-components.check:12,19`, seed 수정일 · 공개 전환 항목). 애매 9건 중 6건 반영(카드 ④ 문구, `aria-current` 근거, 서랍 탭 위치, 후보 표 `:107~`, 비밀 키 패턴 확대, npm 가시성 인용 위치를 근거 3 문장으로).
- 2026-12-13: 사용자가 드래프트 PR과 미리보기 URL을 요청해서 브랜치 `docs/planning-07-docs-shell`에 테크 스펙을 커밋하고 드래프트 PR을 열어요. 미리보기는 `tech-spec.html` 아티팩트예요.

### 버전 히스토리

| 날짜 | 내용 |
| --- | --- |
| 2026-12-13 | 첫 작성 (조사 3건 · 계획 · 검토 반영, 9단계) |
