# Poppang Design 5차: 앱 컴포넌트 패키지

- 프로젝트: design-system (PopPang-DesignSystem)
- 브랜치: PopPang-DesignSystem `feature/design-app-components` (main `c6089e6`에서 땀, PR #5로 main에 merge commit `fa277c9`), 릴리스 커밋 `e46c970` `[REL] 0.6.0`
- 상태: 배포 (단계 8/8, `e46c970`, 태그 `v0.6.0` · 릴리스 노트 `v0.6.0.md`) 2026-11-29
- 작성일: 2026-11-29
- 출처: 사용자 요청(2026-11-29) "고민인게 ios, aos, react native도 라이브러리단에서 버튼같은거 제공하도록하는거어때 즉 라이브러리단에서 제공하는 방식, 직접 코딩하는방식 둘다 보여주게하는거지 컴포넌트에서", "승인 추천대로. 그리고 5차로 진행", 3차 중 "추상적이면 당근의 방식을 참고"
- 같은 내용: `tech-spec.html` · 아티팩트 https://claude.ai/artifact/Ed8M1HfBgQL5XRrKN5887c

v0.5.0에서 앱(iOS · Android · React Native)의 Button · Chip은 문서에서 복사해 쓰는 코드로만 있었어요. 5차는 이 둘을 플랫폼마다 패키지로도 내요. iOS는 SPM product `PopPangDesignComponents`, Android는 Maven artifact `com.poppang.design:poppang-design-android-components`, RN은 npm `@team-poppang/poppang-design-react-native-components`예요. 패키지 소스는 지금 `docs/registry`의 파일 그대로이고, 문서 컴포넌트 쪽 설치 절은 "패키지로 쓰기"와 "직접 코딩"을 함께 보여 줘요. 첫 배포는 0.6.0이에요.

## 한눈에 보기: 목표 · 구조 · 의존 · 경계

PopPang-DesignSystem main `c6089e6`(v0.5.0), seed-design dev `1de4a04` 기준이에요.

### ① 목표: 앱 3플랫폼도 Button · Chip을 패키지로 받고, 문서는 패키지로 쓰기와 직접 코딩을 함께 보여요

![① 목표: 앱 3플랫폼도 Button · Chip을 패키지로 받고, 문서는 패키지로 쓰기와 직접 코딩을 함께 보여요](images/overview-1.svg)

```text
iOS      import PopPangDesignComponents
Android  com.poppang.design:poppang-design-android-components
RN       @team-poppang/poppang-design-react-native-components
설치 절  ### 패키지로 쓰기 · ### 직접 코딩
버전 0.6.0
```

- 4차에 "웹만 패키지, 앱은 복사 코드"로 정한 것(D-85)을 이번 요청으로 바꿔요(D-107).

### ② 구조: docs/registry 한 벌이 패키지 소스이자 직접 코딩 원문이에요

![② 구조: docs/registry 한 벌이 패키지 소스이자 직접 코딩 원문이에요](images/overview-2.svg)

```text
docs/registry/{ios,android,react-native}
├─ SPM target path docs/registry/ios
├─ Gradle :components srcDir docs/registry/android
└─ RN tsc rootDir docs/registry/react-native → lib (CJS)
직접 코딩 = 같은 파일 원문 + 토큰 패키지
```

- seed는 복사 코드가 컴포넌트 패키지를 감싸는 얇은 래퍼예요. 우리는 사용자 답(Q1)대로 패키지 소스 그대로를 보여 줘요(D-109).

### ③ 의존: 컴포넌트 패키지는 토큰 패키지에 기대고 버전은 하나예요

![③ 의존: 컴포넌트 패키지는 토큰 패키지에 기대고 버전은 하나예요](images/overview-3.svg)

```text
PopPangDesignComponents      → PopPangDesign (target)
…-android-components         → poppang-design-android:0.6.0 (POM compile)
…-react-native-components    → peer poppang-design-react-native ^0.6.0
Maven 2 · npm 5 · SPM 태그 1, lockstep 0.6.0
```

- 받는 앱은 컴포넌트 좌표 하나로 토큰까지 받아요(Android · iOS). RN은 토큰 패키지를 함께 설치해요(Q4).

### ④ 경계: 앱에는 넣지 않고, MCP는 6차예요

![④ 경계: 앱에는 넣지 않고, MCP는 6차예요](images/overview-4.svg)

```text
앱 저장소 적용 × (D-15 · D-20)
새 컴포넌트 ×
MCP · llms.txt · Skill → 6차
웹 직접 코딩 × (웹은 패키지 설치만)
한 앱에서 두 방식을 섞지 않음
```

- 두 방식은 같은 타입 이름(`PopPangButton` 등)을 써서 한 앱에 함께 두지 않기를 권해요. Kotlin은 복사한 파일의 패키지 이름을 바꾸면 피할 수 있어요.

## 요약

PopPang-DesignSystem에 SPM product · Android artifact · RN npm 패키지를 하나씩 더하고, 문서 설치 절과 설치 안내 쪽을 두 방식으로 고친 뒤 0.6.0으로 배포해요. 지금은 기획 단계이고 코드는 바꾸지 않았어요.

### 범위

- 한다
  - `Package.swift`에 product · target `PopPangDesignComponents`를 더해요(path `docs/registry/ios`, `PopPangDesign`에 기댐, D-107 · D-108).
  - Android `:components` 모듈을 만들어 artifact `poppang-design-android-components`로 내요(`api(project(":tokens"))`, D-112). `:snippets`는 이 모듈에 기대고 예제만 컴파일해요(D-113).
  - RN npm 패키지 `packages/react-native-components`를 만들어요(tsc CJS, D-110 · D-111).
  - 앱 예제 import를 패키지 이름으로 바꾸고 4차 앱 코드 검사를 새 구조에 맞춰요(D-113 · D-114).
  - 문서 컴포넌트 쪽 설치 절을 "패키지로 쓰기"와 "직접 코딩" 두 카드로 나눠요(D-115).
  - 설치 안내 쪽 · STATUS · README · CHANGELOG 0.6.0, 버전 올리기 · 릴리스 · 패키지 검사 워크플로를 고쳐요. 사용자 확인 뒤 0.6.0을 배포하고 받는 쪽에서 확인해요.
- 안 한다
  - 앱 저장소 4개에 실제로 넣는 일(D-15 · D-20)
  - 새 컴포넌트(토스트 · 시트 · 다이얼로그)
  - MCP · llms.txt · Skill(6차로 미룸, D-21)
  - 웹 직접 코딩(D-119), 공개 레지스트리
  - 컴포넌트 스펙 · 생성기 · dist 값 변경. 이번 차수는 같은 소스를 패키지로 묶기만 해요
- 정하지 않은 것
  - RN 패키지의 `react-native` peer 하한(확인한 버전은 0.86.0뿐이에요)
  - Compose BOM을 2025.12.01보다 올리는 일(Compose 1.12.0부터 compileSdk 37 · AGP 9가 필요해요)

### 남은 결정

없음. 2026-11-29 승인 때 Q3 ~ Q6의 추천을 채택했어요.

### 확인 못 한 것

| 무엇 | 왜 못 했나 | 영향 받는 곳 | 확인할 방법 |
| --- | --- | --- | --- |
| `react-native` peer 하한 | 확인한 버전이 0.86.0뿐이고 peer 관례의 공식 근거도 없어요 | D-111 | 요청이 있을 때 낮은 버전으로 임시 프로젝트 확인 |
| components 모듈을 `api(ui)` · `api(runtime)`으로 했을 때 POM · Gradle 모듈 메타데이터(`.module`) | 메인 실행은 전부 implementation이었어요. 받는 쪽 Gradle은 POM보다 `.module`을 읽어요 | R2, D-112 | 1단계 완료 조건의 POM · `.module` grep |
| 라이브러리가 BOM을 `api(platform())`로 노출하는 관례와 위험 | 공식 문서에서 못 찾았어요 | D-112 | 토큰 모듈 선례를 따르고 8단계 최소 앱으로 확인 |
| RN 앱에서 `PopPangButton` · `PopPangChip` 이름 충돌 | RN 조사에 충돌 점검이 없어요(AOS · iOS는 0건) | D-93 | 앱 적용 때 `git grep` |
| Tuist 4.210.0에서 product 두 개의 기본 `.staticFramework` 처리, 글꼴 번들 등록 시점 | 앱 저장소만으로 확인 못 했어요 | 앱 적용(범위 밖) | 앱 적용 차수에서 |
| PopPang-AOS의 GitHub Packages 저장소 블록이 PopPang-RN 주소예요 | 앱 쪽 설정이에요 | 앱 적용(범위 밖) | 설치 안내의 DesignSystem 저장소 블록을 더해요 |
| PopPang-RN `.npmrc` 4번째 줄 인증 값이 환경 변수 참조인지 | 값을 보지 않았어요 | 앱 쪽(범위 밖) | RN 담당자 확인 |
| RN 앱에 글꼴 등록이 없어 `fontFamily` scdream이 안 보여요 | 앱 쪽 등록 코드가 없어요 | 화면 모양(컴파일 아님) | 앱 적용 차수에서 |
| 앱의 Swift 5 · 6 언어 모드 | 앱이 값을 지정하지 않았어요 | R1 | 패키지는 `[.v5]` 그대로, 앱 적용 때 빌드 |
| seed는 한 문서에서 패키지 import와 소스 복사를 나란히 보여 주지 않고, React(CLI 복사)와 Lynx(패키지만) 설치 안내가 서로 달라요 | 구조가 달라요 | D-109, D-115 | 우리는 사용자 요청대로 두 방식을 함께 보여 줘요(seed와 다름) |
| builder-bob 예시는 `main`이 ESM인데 bob의 `module` 타깃 설명은 `main`을 CommonJS용으로 적어요 | 자료끼리 달라요 | D-110 | bob을 쓰지 않아 영향이 작아요 |

## 개념 정리

| 개념 | 한 줄 뜻 | 이 기능에서 왜 필요한가 | 자세한 곳 |
| --- | --- | --- | --- |
| 패키지로 쓰기 | 플랫폼 패키지를 설치하고 `import`해서 `PopPangButton` 등을 써요 | 설치 절 첫 카드예요 | 요청, D-115 |
| 직접 코딩 | registry 파일 원문을 앱에 복사하고 토큰 패키지만 설치해요 | 설치 절 둘째 카드예요. 패키지 없이 쓰는 방식이에요 | 요청, D-109 |
| 원본 하나(registry) | `docs/registry/{ios,android,react-native}`가 패키지 소스이자 직접 코딩 원문이에요 | 두 방식의 코드가 어긋나지 않아요 | 근거 1, D-108 |
| SPM product · target | product `PopPangDesignComponents` → target(path `docs/registry/ios`, dependencies `["PopPangDesign"]`) | 받는 쪽은 product 하나를 고르고 토큰은 target 의존으로 따라와요 | 근거 1 실행 확인 |
| Gradle `api` · POM scope | `api` → Maven compile, `implementation` → runtime. `project(":tokens")`는 POM에서 `com.poppang.design:poppang-design-android:<버전>`이 돼요 | 받는 앱이 components 좌표 하나로 토큰까지 받아요 | 근거 1, 근거 4 |
| Gradle 모듈 메타데이터(`.module`) | maven-publish가 POM과 함께 기본으로 내는 파일이에요. Gradle 받는 쪽은 여기의 api · runtime 변형을 읽어요 | 1단계에서 POM과 함께 확인해요 | 근거 4 |
| peerDependencies | RN 컴포넌트 → 토큰 `^X.Y.Z`, `react ^19`, `react-native >=0.86.0` | 앱에 토큰 한 벌만 두고, bump-version이 범위를 함께 고쳐요 | D-111 |
| Metro `main` · `exports` | Metro 0.82(RN 0.79)부터 `exports`가 기본으로 켜져요. `exports`가 없으면 `main`을 읽어요 | CJS · `main`만 둬도 RN 0.86에서 풀려요 | 근거 4 |
| 플랫폼 탭 group | `data-tab-group="platform"`, localStorage `pp-tabs-sync:platform`. 같은 값의 탭이 있는 카드만 바뀌어요 | 패키지 카드(웹 포함) · 직접 코딩 카드(웹 없음) · 예제 카드가 함께 움직여요 | 4차 `widgets.ts` |

## 요구사항과 동작

| 번호 | 조건 | 결과 | 예외 · 비고 | 결정 |
| --- | --- | --- | --- | --- |
| R1 | `xcodebuild -scheme PopPangDesignComponents -destination 'generic/platform=iOS Simulator' build` | 종료 코드 0. `xcodebuild -list` 스킴에 `PopPangDesign` · `PopPangDesignComponents`가 나와요 | `swiftLanguageModes: [.v5]`와 iOS 17은 그대로예요. 글꼴은 앱이 등록해요 | D-107, D-108 |
| R2 | `./android/gradlew -p android :tokens:publish… :components:publishReleasePublicationToLocalRepository` | 로컬 저장소에 artifact 2개가 생겨요. components POM에 `poppang-design-android:<버전>`이 compile scope로, `.module`의 api 변형에 토큰 의존이 들어가요 | namespace · Kotlin package는 `com.poppang.design.components`예요(registry 파일과 같음) | D-107, D-112 |
| R3 | `npm run packages:build` | `packages/react-native-components/lib/`에 `index.{js,d.ts}` · `PopPangButton.{js,d.ts}` · `PopPangChip.{js,d.ts}`가 생기고 `npm pack`에는 lib만 들어가요 | 토큰 lib이 없는 새 사본에서도 빌드돼요(`npm test`가 `packages:build`보다 먼저 돌아요) | D-110, D-111 |
| R4 | 원본 하나 | `docs/registry/{ios,android,react-native}` 파일이 패키지 소스이자 직접 코딩 원문이에요. 머리 주석이 두 방식을 함께 안내해요 | 4차 snippets 테스트(hex 없음, 숫자 ⊆ 스펙, 토큰 사용)는 그대로 통과해요 | D-108, D-109 |
| R5 | 앱 예제 `docs/examples/{ios,react-native}` | iOS 예제는 `import PopPangDesignComponents`, RN 예제는 `from '@team-poppang/poppang-design-react-native-components'`예요. Android는 이미 `import com.poppang.design.components.*`라 그대로예요 | 직접 코딩 카드에 "import 한 줄을 복사한 위치로 바꿔요"를 적어요 | D-113 |
| R6 | 앱 코드 검사 | `snippets:check` RN은 `paths`로 패키지 이름을 registry `index.ts`에 잇고 rootDirs를 빼요. `--swift`는 `PopPangDesign` → `PopPangDesignComponents` 모듈을 만든 뒤 컴포넌트별 예제만 typecheck해요. `:snippets`는 `project(":components")`에 기대고 srcDir은 예제만이에요 | Swift는 macOS에서만 돌아요(3차 D-67) | D-113, D-114 |
| R7 | 컴포넌트 쪽 `## 설치` | `### 패키지로 쓰기` 카드(SwiftUI · Compose · RN · 웹)는 설치 줄과 import를, `### 직접 코딩` 카드(앱 3탭)는 registry 원문과 파일 이름을 보여요. 두 카드와 예제 카드는 같은 `platform` 탭 group이고, 카드마다 `tabsId`가 달라요 | 저장된 선택이 없으면 패키지 카드는 웹, 직접 코딩 카드는 RN 탭이 먼저 보여요(마지막 탭이 기본). 한 번 고르면 맞춰져요 | D-115 |
| R8 | 설치 안내 쪽 | iOS · Android · RN 절마다 `### 4. 컴포넌트`를 둬요. 좌표는 `.external(name: "PopPangDesignComponents")`, `com.poppang.design:poppang-design-android-components:<v>`, `@team-poppang/poppang-design-react-native-components@<v>`예요. 패키지 수 · 표 · "앱은 패키지 대신 복사" 문장을 고쳐요 | `installation.check` 좌표 기대값이 늘어요 | D-116 |
| R9 | STATUS · README · CHANGELOG | STATUS iOS · Android · RN 패키지 행 메모와 "컴포넌트" 행 메모, MCP "6차"(ROWS 10 그대로), README 패키지 수 · 로드맵 · 명령, CHANGELOG `## 0.6.0`과 머리 문장, 변경 기록 쪽 설명 | `bump-version`은 CHANGELOG 절이 없으면 종료 코드 1이에요 | D-116, D-21 |
| R10 | `bump-version.mjs <bump>`와 `release.yml` | npm 패키지 5개 version과 peer 범위(웹 · RN 토큰)가 같이 바뀌어요. dry-run · publish는 npm 5개와 Maven `:tokens` · `:components`, swift job은 `PopPangDesignComponents` 스킴도 빌드해요 | 순서는 Maven → npm 그대로(D-73) | D-117 |
| R11 | 0.6.0 배포 뒤(사용자 확인 뒤) | 임시 SPM이 product `PopPangDesignComponents`로 빌드돼요. Maven 최소 앱이 components 좌표 하나로 `PopPangButton`을 컴파일해요. 임시 RN 프로젝트에서 패키지 import가 tsc와 Metro로 풀려요 | 앱 적용은 아니에요 | D-118, D-78 |
| R12 | 기존 검사 | `npm test` · `check` · `packages:build` · `snippets:check` · `--swift` · `docs:build` · `docs:check`, Gradle `:snippets`가 계속 통과해요 | | |

## 구현 설계

![Poppang Design 5차 앱 컴포넌트 패키지 아키텍처 (안)](images/design-app-components-arch-plan.svg)

```text
범례 (안): + 추가   ~ 변경   - 삭제   (그대로) 바꾸지 않고 씀   지운 멤버는 [-…-]

CI · 배포 대상          ~ .github/workflows/release.yml  npm 5 · Maven :components · 스킴 PopPangDesignComponents (7단계)
                        ~ .github/workflows/packages.yml  :components 로컬 publish · aar · POM 확인 (1단계)
                        + GitHub Packages Maven · npm  + poppang-design-android-components · react-native-components 0.6.0 (8단계)
문서 사이트             ~ ComponentInstall.astro · {button,chip}.mdx  패키지로 쓰기 4탭 + 직접 코딩 앱 3탭, 카드마다 tabsId (5단계)
                        (그대로) PlatformCode.astro · widgets.ts  같은 platform group 탭 맞춤
                        ~ docs/registry/{ios,android,react-native}  패키지 소스 = 직접 코딩 원문 · 머리 주석 · + react-native/index.ts (3 · 4단계)
                        ~ docs/examples/{ios,react-native}  패키지 이름으로 import (4단계)
                        ~ installation.mdx · InstallSnippet.astro  앱 3절에 4. 컴포넌트 (6단계)
npm 패키지              + packages/react-native-components  tsc CJS lib · d.ts · peer 토큰 (3단계)
                        ~ scripts/prepare-packages.mjs  패키지 5개 · tokens 다음 components
                        (그대로) packages/react-native  ppTokens (peer 대상)
Android 프로젝트        + android/components  poppang-design-android-components · api(:tokens) (1단계)
                        ~ android/snippets · settings.gradle.kts  :components에 기댐 · srcDir 예제만
                        (그대로) android/tokens  poppang-design-android 그대로
Swift 패키지            ~ Package.swift  + product · target PopPangDesignComponents (2단계)
저장소 루트 · 스크립트  ~ scripts/check-snippets.mjs  RN paths → index.ts · Swift 모듈 둘 (4단계)
                        ~ scripts/bump-version.mjs  PACKAGES 5 · 웹 · RN 토큰 peer (7단계)
                        ~ CHANGELOG · STATUS · README  0.6.0 · 패키지 메모 · MCP 6차 (6단계)
테스트                  ~ packages · snippets · bump-version  pack 목록 · 예제 import · 9.9.9 peer (3 · 4 · 7단계)
                        ~ components.check · installation.check · changelog-lib  설치 카드 둘(탭 −7 · 복사 +2) · 좌표 · 0.6.0 (5 · 6단계)
생성기                  바뀌지 않음
dist                    (그대로) dist/ios · dist/android · dist/react-native  토큰 모듈 소스 그대로
원천                    바뀌지 않음
분석                    바뀌지 않음

흐름: ComponentInstall.astro · {button,chip}.mdx → docs/registry/{ios,android,react-native}(?raw 직접 코딩), packages/react-native-components → packages/react-native(peer), scripts/prepare-packages.mjs → packages/react-native-components(tsc), android/components → android/tokens(api), android/snippets · settings.gradle.kts → android/components(implementation), Package.swift → docs/registry/{ios,android,react-native}(path), android/components → docs/registry/{ios,android,react-native}(srcDir)
```

| 레이어 | 추가 | 변경 | 그대로 씀 |
| --- | --- | --- | --- |
| CI · 배포 대상 | GitHub Packages Maven `poppang-design-android-components`, npm `@team-poppang/poppang-design-react-native-components` | `.github/workflows/release.yml`(swift job 스킴, dry-run · publish npm 5개 · Maven `:components`, 머리 주석), `.github/workflows/packages.yml`(`:components` 로컬 publish · aar · POM 확인) | `docs.yml` |
| 문서 사이트 | `docs/registry/react-native/index.ts`(패키지 진입점) | `ComponentInstall.astro`(`way` prop), `docs/content/components/{button,chip}.mdx`(설치 절), `docs/registry/*/*` 머리 주석, `docs/examples/{ios,react-native}/**` import, `installation.mdx` · `InstallSnippet.astro`(kind 3개), `docs/content/get-started/changelog.mdx` | `PlatformCode.astro` · `widgets.ts`, `docs/lib/examples.ts` `registrySources` |
| npm 패키지 | `packages/react-native-components/{package.json,tsconfig.json,.gitignore}` | `scripts/prepare-packages.mjs`(패키지 5개, 토큰 다음 컴포넌트) | `packages/react-native`, `packages/react`, `web`, `tailwind4-theme` |
| Android 프로젝트 | `android/components/build.gradle.kts` | `android/settings.gradle.kts`(include), `android/snippets/build.gradle.kts`(`:components` 의존, 예제만) | `android/tokens`, `android/build.gradle.kts`(AGP 8.13.2 · Kotlin 2.3.0) |
| Swift 패키지 | 없음 | `Package.swift`(product · target `PopPangDesignComponents`) | target `PopPangDesign`(`dist/ios`) |
| 저장소 루트 · 스크립트 | 없음 | `scripts/check-snippets.mjs`, `scripts/bump-version.mjs`, `CHANGELOG.md` · `STATUS.md` · `README.md`, `package-lock.json` | `scripts/generate.mjs` · `check.mjs` |
| 테스트 | 없음 | `test/{packages,snippets,bump-version}.test.mjs`, `docs/checks/{components,installation}.check.mjs`, `docs/test/changelog-lib.test.ts` | `docs-tables` · `status-lib` · `examples-lib` |
| 생성기 · dist · 원천 · 분석 | 없음 | 없음 | 생성기 8개 출력, `dist/ios` · `dist/android` · `dist/react-native`, `components/app/*.yaml`(snippets 숫자 검사가 읽음) |

받는 쪽 코드는 이렇게 바뀌어요(앱 적용은 범위 밖, 모양만):

```text
iOS     import PopPangDesignComponents   →  Button("저장") {}.buttonStyle(PopPangButtonStyle())
Android implementation("com.poppang.design:poppang-design-android-components:0.6.0")
RN      npm install @team-poppang/poppang-design-react-native-components @team-poppang/poppang-design-react-native
```

## 결정과 질문

### 결정

이전 차수에서 이어지는 결정은 그 번호 그대로 두고 다시 열지 않아요. 5차 결정은 D-107부터예요.

| 번호 | 결정 | 이유 | 정한 사람 · 날짜 | 반영한 곳 |
| --- | --- | --- | --- | --- |
| D-15 | (1차에서 이어짐) 앱에 넣는 일은 범위 밖 | 1차 | 사용자 · 2026-11-28 | 범위 |
| D-20 | (1차에서 이어짐) FE에 넣는 일은 범위 밖 | 1차 | 사용자 · 2026-11-28 | 범위 |
| D-21 | (1차에서 이어짐, 순서 다시 바뀜) 5차는 앱 컴포넌트 패키지, 6차는 MCP · llms · Skill | 사용자가 "5차로 진행"하고 MCP를 미뤘어요 | 사용자 · 2026-11-29 | 범위, R9 |
| D-26 | (1차에서 이어짐) 조직 안 배포, 원천 version 하나를 같이 씀 | 새 artifact · 패키지도 원천 version 하나를 써요 | 사용자 · 2026-11-28 | D-117 |
| D-63 | (3차에서 이어짐) npm workspaces, dist가 정본, `prepare-packages.mjs`가 복사하거나 컴파일하고 복사본 · lib은 git 밖 | 새 RN 패키지도 `prepare-packages.mjs`가 컴파일하고 lib은 git 밖이에요. 정본을 직접 가리키는 것은 SPM · Gradle이에요(D-108) | 메인 · 2026-11-29 | 3단계 |
| D-65 | (3차에서 이어짐) RN 토큰 패키지는 tsc CJS | D-110이 같은 형식을 따라요 | 메인 · 2026-11-29 | D-110 |
| D-67 | (3차에서 이어짐) Android 컴파일은 ubuntu CI, Swift는 로컬과 릴리스 macOS | `PopPangDesignComponents` 빌드도 macOS job에 둬요 | 사용자 · 2026-11-29 | R6, R10 |
| D-71 | (3차에서 이어짐) 기능을 더하면 minor를 올려요 | 이번 배포는 0.6.0이에요 | 메인 · 2026-11-29 | D-117 |
| D-73 | (3차에서 이어짐) 미리 검사 → git 태그 → Maven → npm | | 사용자 · 2026-11-29 | R10 |
| D-78 | (3차에서 이어짐) 받는 쪽 Maven 확인은 최소 Android 앱 `:app:compileDebugKotlin` 종료 코드 0 | | 사용자 · 2026-11-29 | R11 |
| D-84 | (4차에서 이어짐) 웹 스타일은 스펙에서 생성한 CSS(`poppang-components.css`), 웹 패키지에 넣음 | 웹 직접 코딩을 두지 않는 이유예요(D-119) | 메인 · 2026-11-29 | D-119 |
| D-85 | (4차, 대체됨 → D-107) 플랫폼 코드는 웹만 패키지, 앱은 복사 코드 | 이번 사용자 요청으로 앱도 패키지로 내요 | 사용자 · 2026-11-29 | D-107 |
| D-86 | (4차에서 이어짐) React 패키지 `@team-poppang/poppang-design-react`, peer `react ^19` · 웹 패키지 `^X.Y.Z` | RN 컴포넌트 패키지 peer(D-111)의 선례예요 | 사용자 · 2026-11-29 | D-111 |
| D-93 | (4차에서 이어짐) 이름 `PopPangButtonStyle`(SwiftUI) · `PopPangButton` · `PopPangChip`(Compose · RN) | 패키지 공개 이름도 이 이름이에요. 받는 앱 중 AOS · iOS는 `git grep` 충돌 0건이고, RN은 확인하지 않았어요 | 사용자 · 2026-11-29 | R1 ~ R3 |
| D-94 | (4차, 일부 바뀜 → D-113 · D-114) 앱 코드 검사: Swift는 로컬과 릴리스 macOS, Kotlin은 `android/snippets`, RN · 웹은 `snippets:check` | `:snippets`가 `:components`에 기대고, Swift 검사는 모듈 두 개를 만들어요 | 사용자 · 2026-11-29 | R6 |
| D-96 | (4차에서 이어짐) Compose 코드는 foundation만 | components 모듈 의존이 foundation이에요 | 메인 · 2026-11-29 | D-112 |
| D-99 | (4차, 일부 바뀜 → D-116) STATUS "컴포넌트" 행 · MCP 메모 | MCP 메모를 "6차"로, 컴포넌트 행 메모를 두 방식으로 바꿔요 | 메인 · 2026-11-29 | R9 |
| D-102 | (4차에서 이어짐) 설치 안내의 React는 웹 절 아래 h3 | 앱 3절 `### 4. 컴포넌트`(D-116)가 같은 모양이에요 | 사용자 · 2026-11-29 | D-116 |
| D-104 | (4차, 일부 바뀜 → D-114) `--swift`는 PopPangDesign 모듈을 만든 뒤 컴포넌트별 typecheck | 컴포넌트 모듈을 하나 더 만들고 예제만 typecheck해요 | 사용자 · 2026-11-29 | R6 |
| D-105 | (4차에서 이어짐) RN 타입은 `react-native` 0.86.0, `react`는 고정하지 않음 | RN peer 하한의 근거로 써요 | 메인 · 2026-11-29 | D-111 |
| D-106 | (4차, 일부 바뀜 → D-115) 설치 절 구현 코드 카드 `ComponentInstall` | 카드 하나에서 둘(패키지로 쓰기 · 직접 코딩)로 바꿔요 | 사용자 · 2026-11-29 | R7 |
| D-107 | 앱 3플랫폼도 컴포넌트를 패키지로 내요. iOS는 같은 SPM에 product `PopPangDesignComponents`, Android는 별도 artifact `com.poppang.design:poppang-design-android-components`, RN은 별도 npm `@team-poppang/poppang-design-react-native-components`예요 | 사용자 요청과 메인 추천 승인. 나누는 이유: 토큰 artifact는 ui-graphics · ui-unit만 노출해서 foundation이 붙지 않아요. RN 토큰 패키지에는 peer가 없어 react · react-native peer가 붙지 않아요. SPM은 태그가 하나라 product만 더하면 돼요. seed도 스타일(`@seed-design/css`)과 컴포넌트(`@seed-design/react`)를 나눠요 | 사용자 · 2026-11-29 | R1 ~ R3 |
| D-108 | 패키지는 `docs/registry/<플랫폼>`을 소스로 써요(SPM `path`, Gradle `srcDir`, RN tsc `rootDir`). 원본은 하나예요 | A 가리킴: SPM · Gradle은 실행으로 확인했고, 토큰 패키지가 `dist`를 가리키는 것(`Package.swift:13`, `tokens/build.gradle.kts:33`)과 같아요 / B 패키지 폴더로 옮기고 문서가 거기서 읽음: `examples.ts` glob, snippets 테스트, check-snippets 경로가 모두 바뀌어요 / C 복사본 둘: 원본이 둘이 돼요 | 메인 · 2026-11-29 | R4 |
| D-109 | "직접 코딩"은 패키지 소스 파일 그대로예요. 토큰 패키지에만 기대요 | A 소스 그대로: 요청의 "직접 코딩"은 패키지 없이 쓰는 방식이고 원본이 하나예요 / B seed식 얇은 래퍼: 복사 코드가 컴포넌트 패키지를 import해서 패키지 없이는 못 써요. seed가 래퍼를 둔 것은 headless 로직 패키지 층이 있어서인데 우리는 그 층이 없어요 | 사용자 · 2026-11-29 (Q1) | R4, R7 |
| D-110 | RN 패키지는 tsc로 CJS `lib/*.js`와 `.d.ts`를 내고 `main` · `types`만 둬요(`exports` 없음) | A tsc CJS: RN 토큰 패키지와 같은 형식이고 도구를 더하지 않아요. Metro · jest · `require.resolve`가 모두 `main`을 읽어요 / B tsc ESM + `exports`: React 패키지(D-86)와 같지만 확장자 없는 import라 Node ESM으로 못 불러요 / C builder-bob ESM+CJS: Metro 호환 처리를 해 주지만 Babel 빌드와 devDependency가 늘고 컴포넌트 2개에 이득이 작아요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q3) | R3 |
| D-111 | RN 컴포넌트 패키지는 토큰 패키지를 peer `^X.Y.Z`로, `react ^19` · `react-native >=0.86.0`도 peer로 둬요 | A peer: 앱 예제가 `ppTokens`를 직접 import해서 앱이 토큰 패키지를 어차피 가져요. React 패키지 → 웹 패키지 peer 선례(D-86)와 같아요 / B dependency: 설치 한 줄이지만 버전이 다르면 토큰이 두 벌 생길 수 있어요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q4) | R3, R10 |
| D-112 | `android/components`: namespace `com.poppang.design.components`, srcDir `../../docs/registry/android`, compose 플러그인 2.3.0, `api(project(":tokens"))` · `api(platform(bom 2025.12.01))` · `api(ui)` · `api(runtime)` · `implementation(foundation)`, `singleVariant("release")`, artifactId `poppang-design-android-components`, 저장소 블록은 tokens와 같아요 | 공개 시그니처에 `Modifier` · `FontFamily`(ui), `@Composable`(runtime), `Dp` · `TextUnit`(tokens api)이 있어 api(compile scope)로 노출해요. A 시그니처 타입 api: 받는 쪽이 compose ui를 따로 선언하지 않아도 돼요 / B 전부 implementation(메인 실행 확인): 동작은 하지만 받는 쪽이 ui를 직접 선언해야 해요. BOM api는 tokens 선례를 따라요 | 메인 · 2026-11-29 | R2 |
| D-113 | 예제는 패키지 이름으로 컴포넌트를 import해요. `:snippets`는 `implementation(project(":components"))`에 기대고 srcDir은 `docs/examples/android`만 둬요 | A 패키지 import: 패키지가 기본 경로이고, 검사가 공개 API(Swift `public`, RN export)를 모듈 밖에서 확인해요 / B 지금대로: 직접 코딩에 맞지만 패키지 공개 API를 검사하지 않고, `:snippets`가 registry srcDir을 유지하면 같은 클래스가 두 번 생겨요 | 사용자 · 2026-11-29 (Q2) | R5, R6 |
| D-114 | `check-snippets --swift`: (1) `PPTokens.swift` → `PopPangDesign` 모듈 (2) registry `*.swift` → `PopPangDesignComponents` 모듈 (3) 컴포넌트별 예제만 `-typecheck -I`. RN 프로젝트는 `paths`에 컴포넌트 패키지 → `docs/registry/react-native/index.ts`, rootDirs 제거. release swift job에 `xcodebuild -scheme PopPangDesignComponents`를 더해요 | 예제가 `import PopPangDesignComponents`를 하니 모듈이 먼저 있어야 해요. 같은 예제 파일 이름 문제는 그대로라 컴포넌트별 루프를 유지해요(D-104) | 메인 · 2026-11-29 | R6, R10 |
| D-115 | 설치 절은 `### 패키지로 쓰기`(탭 4개)와 `### 직접 코딩`(앱 탭 3개, 파일 이름) 카드 두 개예요. `ComponentInstall`에 prop `way: 'package' \| 'source'`를 두고 카드마다 다른 `tabsId`를 써요 | A 카드 둘: `PlatformCode`를 그대로 두 번 쓰고, h3가 목차에 보여요 / B 플랫폼 탭 안 하위 탭: `widgets.ts` 탭 중첩과 group 동기화를 새로 짜야 해요 / C 한 패널에 위아래로 둘: 직접 코딩 원문이 길어 패키지 줄이 묻혀요. seed는 한 문서에서 두 방식을 나란히 보여 주지 않아서 선례가 없어요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q5) | R7 |
| D-116 | 설치 안내 쪽 앱 3절에 `### 4. 컴포넌트`를 둬요. STATUS는 iOS · Android · RN 패키지 행 메모에 새 좌표, "컴포넌트" 행 메모를 "앱은 패키지 또는 직접 코딩", MCP "6차"로 바꿔요. ROWS 10 그대로예요 | 4차 D-102(React는 웹 절 h3) 모양과 같아요. 행을 늘리지 않아 docs-tables · rules-status 칸 수가 그대로예요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q6) | R8, R9 |
| D-117 | 0.6.0 lockstep. `bump-version` `PACKAGES`에 `react-native-components`를 넣고 peer 고치기를 웹과 RN 토큰 두 이름으로 넓혀요. release dry-run · publish는 npm 5개(토큰 다음에 컴포넌트)와 Maven `:tokens` · `:components`예요 | 지금 peer 고치기는 웹 이름 하나만 봐요. 커밋 단계 `git add packages/*/package.json`은 새 패키지도 덮어요 | 메인 · 2026-11-29 | R10 |
| D-118 | 받는 쪽 확인은 세 가지예요: 임시 SPM(`exact: "0.6.0"`, product `PopPangDesignComponents`) `xcodebuild … build`, Maven 최소 앱(components 좌표만, compose 플러그인) `:app:compileDebugKotlin`, 임시 RN 프로젝트 `npx tsc --noEmit` + Metro 번들 | 4차는 SPM을 `resolve`만 했어요. 이번에는 product가 실제로 빌드되는지 봐야 해요 | 메인 · 2026-11-29 | R11 |
| D-119 | 웹 탭에는 직접 코딩을 두지 않고 지금처럼 패키지 설치만 보여 줘요 | 요청이 iOS · AOS · RN을 말해요. 웹 컴포넌트는 생성 CSS(`poppang-components.css`, D-84)에 기대서 소스 파일 하나로는 직접 코딩이 완결되지 않아요 | 사용자 · 2026-11-29 (Q7) | R7 |

### 질문

| 번호 | 질문 | 추천 | 이유 | 답 |
| --- | --- | --- | --- | --- |
| Q1 | "직접 코딩" 탭에 무엇을 보여 줄까요? seed는 복사 코드가 컴포넌트 패키지를 감싸는 얇은 래퍼예요 | 패키지 소스 그대로 | D-109 | 패키지 소스 그대로 (사용자, 2026-11-29) |
| Q2 | 앱 예제의 컴포넌트 import를 패키지 기준으로 바꿀까요? | 패키지 기준 | D-113 | 패키지 기준 (사용자, 2026-11-29) |
| Q3 | RN 컴포넌트 패키지를 토큰 패키지처럼 tsc CJS(`main` · `types`, `exports` 없음)로 낼까요? | 네 | D-110. 도구를 더하지 않고 Metro · jest가 모두 `main`을 읽어요 | 네 (승인 때 추천 채택, 사용자 2026-11-29) |
| Q4 | RN 컴포넌트 패키지가 토큰 패키지를 peer `^0.6.0`으로 두고, 설치 안내에서 두 패키지를 함께 설치하게 할까요? | 네 | D-111. 앱 예제가 `ppTokens`를 직접 import하고, React → 웹 peer 선례와 같아요 | 네 (승인 때 추천 채택, 사용자 2026-11-29) |
| Q5 | 설치 절을 플랫폼 탭 안 하위 구분 대신 `### 패키지로 쓰기`(4탭)와 `### 직접 코딩`(앱 3탭) 카드 두 개로 나눌까요? | 네 | D-115. 지금 코드 카드와 탭 동기화를 그대로 쓰고 목차에 두 방식이 보여요 | 네 (승인 때 추천 채택, 사용자 2026-11-29) |
| Q6 | 설치 안내 쪽 iOS · Android · RN 절마다 `### 4. 컴포넌트`를 더할까요? | 네 | D-116. 4차 "React 컴포넌트는 웹 절 h3"과 같은 모양이에요 | 네 (승인 때 추천 채택, 사용자 2026-11-29) |
| Q7 | 웹 탭에도 직접 코딩을 둘까요? | 앱 3개만 | D-119 | 앱 3개만 (사용자, 2026-11-29) |

## 개발 체크리스트

검증 명령: `npm test`, `npm run check`, `npm run docs:build`, `npm run docs:check [-- <이름>]`, `npm run packages:build`, `npm run snippets:check`, `node scripts/check-snippets.mjs --swift`(macOS), `ANDROID_HOME=$HOME/Library/Android/sdk ./android/gradlew -p android :tokens:publishReleasePublicationToLocalRepository :components:publishReleasePublicationToLocalRepository :snippets:compileReleaseKotlin`, `xcodebuild -scheme PopPangDesignComponents -destination 'generic/platform=iOS Simulator' build`. CI: `gh run watch <id> --exit-status`.

`package-lock.json`은 3단계에서 npm이 고쳐요. 4단계 RN 검사는 3단계의 `docs/registry/react-native/index.ts`에, 4단계 Kotlin 검사는 1단계의 `:components`에 기대요. 되돌릴 때는 뒤 단계부터 되돌려요(4차 관례).

### 1. Android components artifact (R2)

대상: `android/settings.gradle.kts`, `android/components/build.gradle.kts`, `android/snippets/build.gradle.kts`, `.github/workflows/packages.yml`

건드리지 않을 것: `android/tokens/`, `android/build.gradle.kts`, `docs/registry/android`(읽기만), `release.yml`

완료 조건: 위 gradlew 세 태스크 종료 코드 0, `test -f android/build/local-repo/com/poppang/design/poppang-design-android-components/$VERSION/poppang-design-android-components-$VERSION.aar` 종료 코드 0, 같은 폴더 `.pom`에서 토큰 좌표가 compile scope인지 `grep` 종료 코드 0, `.module`에 `"module": "poppang-design-android"`가 있는지 `grep` 종료 코드 0, 브랜치 packages 실행 종료 코드 0

- [x] 검사 먼저: 위 `test -f … components … .aar`가 종료 코드 1이에요(모듈 없음) — 확인: 실패 `test -f android/build/local-repo/…/poppang-design-android-components/0.5.0/…-0.5.0.aar` 종료 코드 1 → 통과 같은 명령 종료 코드 0 (PopPang-DesignSystem `75cd543`)
- [x] `:components` 모듈(D-112): namespace, srcDir registry, compose 플러그인 2.3.0, `api(:tokens)` · `api(platform(bom))` · `api(ui)` · `api(runtime)` · `implementation(foundation)`, `singleVariant("release")`, publication · 저장소 블록(tokens와 같음) — 확인: `ANDROID_HOME=… ./android/gradlew -p android :tokens:publishReleasePublicationToLocalRepository :components:publishReleasePublicationToLocalRepository :snippets:compileReleaseKotlin` 종료 코드 0. POM: `poppang-design-android` · `ui` · `runtime` · `kotlin-stdlib` compile, `foundation` runtime, `compose-bom` import. `.module`: api 변형에 `poppang-design-android` · `compose-bom` · `ui` · `runtime`, runtime 변형에 `foundation`까지. POM grep · `.module` grep 종료 코드 0 (PopPang-DesignSystem `75cd543`)
- [x] `settings.gradle.kts`에 `include(":components")` — 확인: 위 gradlew 종료 코드 0 (PopPang-DesignSystem `75cd543`)
- [x] `:snippets`: `implementation(project(":components"))`, `docs/registry/android` srcDir 제거(D-113). 같은 클래스가 두 번 생기지 않아요 — 확인: `:snippets:compileReleaseKotlin` 종료 코드 0(예제가 `com.poppang.design.components.*`를 :components에서 받음) (PopPang-DesignSystem `75cd543`)
- [x] `packages.yml`: `:components` 로컬 publish, aar `test -f`, POM compile scope 확인 — 확인: 브랜치 실행 packages 46263671705 · docs 46263671712 `gh run watch --exit-status` 종료 코드 0. `.module` grep도 같은 단계에 넣었어요 (PopPang-DesignSystem `75cd543`)

### 2. SPM product `PopPangDesignComponents` (R1)

대상: `Package.swift`

건드리지 않을 것: target `PopPangDesign`, `swiftLanguageModes`, `docs/registry/ios`(읽기만), `release.yml`(7단계)

완료 조건: `xcodebuild -list`에 `PopPangDesignComponents` 스킴이 있고, `xcodebuild -scheme PopPangDesignComponents … build`와 `xcodebuild -scheme PopPangDesign … build`가 모두 종료 코드 0

- [x] 검사 먼저: `xcodebuild -scheme PopPangDesignComponents … build`가 종료 코드 0이 아니에요(스킴 없음) — 확인: 실패 종료 코드 65("does not contain a scheme named \"PopPangDesignComponents\"") → 통과 같은 명령 종료 코드 0(`** BUILD SUCCEEDED **`) (PopPang-DesignSystem `cf894ee`)
- [x] `.library(name: "PopPangDesignComponents", targets: ["PopPangDesignComponents"])`, `.target(name: "PopPangDesignComponents", dependencies: ["PopPangDesign"], path: "docs/registry/ios")`. 머리 주석에 product 두 개를 적어요 — 확인: `xcodebuild -list` 스킴 `PopPangDesign` · `PopPangDesign-Package` · `PopPangDesignComponents`, `xcodebuild -scheme PopPangDesign … build` 종료 코드 0, 4차 `node scripts/check-snippets.mjs --swift` 종료 코드 0, 브랜치 실행 docs 46264125864 · packages 46264125970 종료 코드 0 (PopPang-DesignSystem `cf894ee`)

### 3. RN 컴포넌트 npm 패키지 (R3)

대상: `packages/react-native-components/{package.json,tsconfig.json,.gitignore}`, `docs/registry/react-native/index.ts`, `scripts/prepare-packages.mjs`, `test/packages.test.mjs`(머리 주석 "npm 패키지 4개" 포함), `package-lock.json`

건드리지 않을 것: `docs/registry/react-native/PopPang*.tsx`(4단계), `packages/react-native`, `bump-version.mjs` · `release.yml`, version 0.5.0 그대로

완료 조건: `npm run packages:build` 종료 코드 0, `npm test -- packages` 종료 코드 0, `packages/react-native/lib`이 없는 새 사본에서도 `npm test -- packages` 종료 코드 0, `npm test` 종료 코드 0

- [x] 검사 먼저: `packages.test`에 `react-native-components` 항목(이름, 파일 목록 `lib/{index,PopPangButton,PopPangChip}.{js,d.ts}`, peer 3개)을 더하면 종료 코드 1이에요 — 확인: 실패 `npx vitest run packages` 종료 코드 1(4개, `packages/react-native-components/package.json` 없음) → 통과 같은 명령 종료 코드 0(8개) (PopPang-DesignSystem `7511b63`)
- [x] `package.json`(D-110 · D-111): `main` `lib/index.js`, `types` `lib/index.d.ts`, `files: ["lib"]`, peer 토큰 `^0.5.0` · `react ^19` · `react-native >=0.86.0`, `publishConfig` · `repository`(directory 포함), devDependency `typescript ^5.9.3` — 확인: `packages` 테스트 "RN 컴포넌트 패키지는 CJS lib/와 타입을 main · types로 …" 통과(`npx vitest run packages` 종료 코드 0) (PopPang-DesignSystem `7511b63`)
- [x] `tsconfig.json`: `module commonjs`, `target es2019`, `jsx react-jsx`, `strict`, `skipLibCheck`, `declaration`, `esModuleInterop`, `rootDir ../../docs/registry/react-native`, `files [index.ts]`. `index.ts`는 두 컴포넌트와 타입을 다시 내보내요 — 확인: `npm run packages:build` 종료 코드 0("패키지 5개를 packages에 채웠어요"), lib 6파일, `index.d.ts`에 `PopPangButton` · `PopPangChip` · `PopPangButtonVariant` · `PopPangButtonSize` (PopPang-DesignSystem `7511b63`)
- [x] `prepare-packages.mjs`: tsc 루프에서 `react-native` 다음에 둬요. 토큰 타입은 임시 tsconfig `paths`로 `<outRoot>/react-native/lib/tokens.d.ts`를 봐요(`npm test`가 `packages:build`보다 먼저 돌아요). 메시지는 "패키지 5개" — 확인: `packages/react-native/lib`과 컴포넌트 lib을 치운 상태에서 `npx vitest run packages` 종료 코드 0(8개) (PopPang-DesignSystem `7511b63`)
- [x] 테스트: `lib/index.js`가 `require("@team-poppang/poppang-design-react-native")`를 그대로 두는지, `index.d.ts`가 두 컴포넌트를 내는지, pack 목록에 소스가 없는지 — 확인: `PopPangButton.js`에 `require("@team-poppang/poppang-design-react-native")` · `require("react/jsx-runtime")`, pack 목록에 `.ts(x)` 소스 없음, `npm test` 종료 코드 0(118개), 브랜치 실행 packages 46264761605 · docs 46264761580 종료 코드 0 (PopPang-DesignSystem `7511b63`)

### 4. 예제 import · 앱 코드 검사 (R4, R5, R6)

대상: `docs/examples/ios/**/*.swift`, `docs/examples/react-native/**/*.tsx`, `docs/registry/{ios,android,react-native}/PopPang*`(머리 주석만), `scripts/check-snippets.mjs`, `test/snippets.test.mjs`

건드리지 않을 것: `docs/examples/{android,web}`, registry 코드 본문(값 · 시그니처), `docs/src`, Gradle 파일(1단계), `release.yml`

완료 조건: `npm run snippets:check` 종료 코드 0, `node scripts/check-snippets.mjs --swift` 종료 코드 0, gradlew `:snippets:compileReleaseKotlin` 종료 코드 0, `npm test -- snippets` 종료 코드 0

- [x] 검사 먼저: snippets 테스트에 "앱 예제는 패키지 이름으로 컴포넌트를 불러와요"(iOS `import PopPangDesignComponents`, RN 패키지 이름, `./PopPang` 없음)를 더하면 종료 코드 1이에요 — 확인: 실패 `npx vitest run snippets` 종료 코드 1(예제 import · 머리 주석 2개) → 통과 같은 명령 종료 코드 0(7개) (PopPang-DesignSystem `bd124e1`)
- [x] 예제 import를 바꿔요(D-113). iOS에서 `PPTokens`를 쓰는 예제는 `import PopPangDesign`도 그대로 둬요 — 확인: iOS 예제 6개에 `import PopPangDesignComponents`, RN 예제 6개가 컴포넌트 패키지 이름으로 import, `npx vitest run snippets` 종료 코드 0 (PopPang-DesignSystem `bd124e1`)
- [x] `check-snippets.mjs` RN: `paths`에 컴포넌트 패키지 → `docs/registry/react-native/index.ts`, rootDirs 제거 — 확인: `npm run snippets:check` 종료 코드 0("web: tsc 통과", "react-native: tsc 통과"), RN 예제에 타입 오류를 넣으면 TS2322로 실패(되돌림) (PopPang-DesignSystem `bd124e1`)
- [x] `--swift`: `PopPangDesignComponents` 모듈 만드는 단계를 더하고 컴포넌트별 예제만 typecheck(D-114). 예제에 타입 오류를 일부러 넣어 실패를 보고 되돌려요 — 확인: `node scripts/check-snippets.mjs --swift` 종료 코드 0(PopPangDesign 모듈 · PopPangDesignComponents 모듈 · swift button · swift chip 통과). `swiftc -emit-module`로 registry SwiftUI 모듈이 만들어져 "확인 못 한 것"이 풀렸어요. iOS 예제에 `PopPangButtonStyle(.huge)`를 넣으면 "has no member 'huge'"로 실패(되돌림) (PopPang-DesignSystem `bd124e1`)
- [x] registry 머리 주석: "패키지 `<이름>`으로 쓰거나, 이 파일을 앱에 복사해요(직접 코딩). 한 앱에 둘을 섞지 않아요" — 확인: snippets "구현 코드 머리 주석이 패키지로 쓰기와 직접 코딩을 함께 안내해요" 통과, `ANDROID_HOME=… ./android/gradlew -p android :snippets:compileReleaseKotlin` 종료 코드 0, `npm test` 종료 코드 0(120개), `npm run docs:check -- components` 종료 코드 0, 브랜치 실행 packages 46265234141 · docs 46265234138 종료 코드 0 (PopPang-DesignSystem `bd124e1`)

### 5. 문서 설치 절: 패키지로 쓰기 · 직접 코딩 (R7)

대상: `docs/src/components/example/ComponentInstall.astro`, `docs/content/components/{button,chip}.mdx`, `docs/checks/components.check.mjs`

건드리지 않을 것: `PlatformCode.astro` · `widgets.ts` · `docs/lib/examples.ts`, 예제 카드, 설치 안내 쪽(6단계)

완료 조건: `npm run docs:build` 종료 코드 0, `npm run docs:check -- components` 종료 코드 0, `npm test -- content-literals examples-lib` 종료 코드 0

눈 확인: `/components/button/` 설치 절에 h3 "패키지로 쓰기"(SwiftUI · Compose · React Native · 웹)와 "직접 코딩"(앱 3탭, 파일 이름 `PopPangButtonStyle.swift` 등)이 보이고, Compose를 누르면 두 카드와 예제 카드가 함께 바뀌어요

- [x] 검사 먼저: `components.check` 설치 테스트를 카드 두 개(`data-install-card="package"` 탭 4개, `="source"` 탭 3개)로 바꾸면 종료 코드 1이에요 — 확인: 실패 `npm run docs:check -- components` 종료 코드 1(8개) → 통과 같은 명령 종료 코드 0(16개) (PopPang-DesignSystem `6cc40a2`)
- [x] `components.check`의 다른 기대값도 고쳐요: 예제 탭 수 계산 `- 4` → `- 7`(설치 카드 탭 4 + 3), 복사 버튼 `+ 1` → `+ 2` — 확인: `npm run docs:check -- components` 종료 코드 0("코드 탭은 예제 파일 수만큼 …" 포함). "설치 카드마다 탭 id가 달라요"(7개 고유)도 더했어요. Shiki가 코드를 span으로 나눠 "직접 코딩" 원문은 태그를 뺀 글자로 비교해요 (PopPang-DesignSystem `6cc40a2`)
- [x] `ComponentInstall`에 `way` prop을 두고 카드마다 `tabsId`를 달리 줘요(`install-<id>-package` · `install-<id>-source`). 패키지 탭은 설치 줄(`sourceVersion()`)과 import 한 줄, 웹 탭은 지금 그대로, 직접 코딩 탭은 `registrySources(id)`와 `showFile`, 위에 "토큰 패키지만 설치 · import 한 줄을 복사한 위치로 바꿔요"를 둬요 — 확인: `npm run docs:build` 종료 코드 0, `npm run docs:check` 종료 코드 0(32개), `npx vitest run content-literals examples-lib` 종료 코드 0(9개), `npm test` 종료 코드 0(120개) (PopPang-DesignSystem `6cc40a2`)
- [x] MDX `## 설치`의 "앱은 패키지에 컴포넌트를 넣지 않아요"를 고치고 `### 패키지로 쓰기` · `### 직접 코딩` 아래에 카드를 하나씩 둬요 — 눈 확인: dev 서버 `/components/button/` 설치 절에 h3 두 개와 오른쪽 목차 "패키지로 쓰기 · 직접 코딩", 패키지 카드 Compose 탭에 `poppang-design-android-components:0.5.0`, 직접 코딩 카드에 `PopPangButton.kt` 원문. 패키지 카드에서 Compose를 누르면 직접 코딩 카드와 예제 카드도 Compose로 바뀌었어요. 브랜치 실행 docs 46265945433 · packages 46265945401 종료 코드 0 (PopPang-DesignSystem `6cc40a2`)

### 6. 설치 안내 · CHANGELOG · STATUS · README (R8, R9)

대상: `docs/content/get-started/installation.mdx`, `docs/src/components/install/InstallSnippet.astro`(kind `ios-components` · `gradle-components` · `rn-components`), `docs/checks/installation.check.mjs`, `docs/test/changelog-lib.test.ts`, `docs/content/get-started/changelog.mdx`, `CHANGELOG.md`(0.6.0), `STATUS.md`, `README.md`

건드리지 않을 것: 컴포넌트 쪽(5단계), 패키지 · 워크플로, `docs/lib/status.ts` ROWS

완료 조건: `npm test` 종료 코드 0(docs-tables · status-lib · changelog-lib · readme-docs 포함), `npm run docs:build` 종료 코드 0, `npm run docs:check -- installation rules-status` 종료 코드 0

눈 확인: `/get-started/installation/` iOS · Android · RN 절 끝에 "4. 컴포넌트"가 있고, `/platforms/` MCP 메모가 "6차"예요

- [x] 검사 먼저: `installation.check`에 새 좌표 3개를 넣고 버전 목록을 `0.6.0`부터로 바꾸면 종료 코드 1이에요 — 확인: 실패 `npm run docs:check -- installation` 종료 코드 1(3개), `npx vitest run changelog-lib` 종료 코드 1 → 통과 `npm run docs:check -- installation rules-status` 종료 코드 0(6개) (PopPang-DesignSystem `9dd4d45`)
- [x] 앱 3절 `### 4. 컴포넌트`: 좌표, import 한 줄, 컴포넌트 쪽 링크(D-116) — 확인: `installation.check` "iOS · Android · React Native 절에 컴포넌트 h3이 있어요" 통과(`npm run docs:check -- installation` 종료 코드 0). 눈 확인: dev 서버 목차가 iOS · Android · React Native 절마다 "4. 컴포넌트"예요 (PopPang-DesignSystem `9dd4d45`)
- [x] 옛 문구를 고쳐요: `installation.mdx` 패키지 수 · 패키지 표 · "앱은 패키지 대신 … 복사해 써요", `CHANGELOG.md` 머리 문장, `README.md` 첫 단락 · 패키지 표 · `packages:build` 줄 · 폴더 설명, `changelog.mdx` 설명 — 확인: `installation.check`가 "패키지 대신 컴포넌트 쪽의 구현 코드를 복사해 써요"가 없음을 봐요(종료 코드 0). 패키지 수는 "8개(SPM 1 · Maven 2 · npm 5)"로 적었어요 (PopPang-DesignSystem `9dd4d45`)
- [x] CHANGELOG `## 0.6.0`, STATUS 패키지 행 메모 3개 · "컴포넌트" 행 · MCP "6차", README 로드맵(5차 앱 컴포넌트 패키지, 6차 MCP · llms · Skill, 7차 이후 컴포넌트 더하기)과 명령 표(`xcodebuild -scheme PopPangDesignComponents`, `:components` publish) — 확인: `npm test` 종료 코드 0(120개, docs-tables · status-lib · changelog-lib · readme-docs 포함), `npm run docs:check` 종료 코드 0(33개). 눈 확인: `/platforms/` 끝 행 "컴포넌트 … 앱은 플랫폼 컴포넌트 패키지로 쓰거나 … 직접 코딩해요 || MCP … 6차". 브랜치 실행 packages 46268278827 · docs 46268278843 종료 코드 0 (PopPang-DesignSystem `9dd4d45`)

### 7. 버전 · 릴리스에 컴포넌트 패키지 더하기 (R10)

대상: `scripts/bump-version.mjs`, `test/bump-version.test.mjs`, `.github/workflows/release.yml`

건드리지 않을 것: 버전 값(0.5.0 그대로), `packages.yml`, secret, 원격 태그

완료 조건: `npm test -- bump-version` 종료 코드 0, `node -e "require('yaml').parse(require('fs').readFileSync('.github/workflows/release.yml','utf8'))"` 종료 코드 0, `npm run packages:build && npm publish --dry-run -w packages/react-native-components` 종료 코드 0, `npm test` 종료 코드 0

- [x] 검사 먼저: 9.9.9 테스트에서 `PKGS`에 `react-native-components`를 더하고 RN 토큰 peer `^9.9.9`를 기대하면 종료 코드 1이에요 — 확인: 실패 `npx vitest run bump-version` 종료 코드 1("react-native-components: expected '0.5.0' to be '9.9.9'") → 통과 같은 명령 종료 코드 0(5개) (PopPang-DesignSystem `de37bfc`)
- [x] `bump-version.mjs`: `PACKAGES` 5개, peer 고치기 대상을 웹과 RN 토큰 두 이름으로 넓혀요(package.json · lock 둘 다) — 확인: 사본 9.9.9에서 패키지 5개 version, 웹 peer(Tailwind 테마 · React)와 RN 토큰 peer(RN 컴포넌트) `^9.9.9`(package.json · lock), `npx vitest run bump-version` 종료 코드 0, `npm test` 종료 코드 0(120개) (PopPang-DesignSystem `de37bfc`)
- [x] `release.yml`: swift job에 `xcodebuild -scheme PopPangDesignComponents …`, dry-run 루프 npm 5개(`react-native` 다음 `react-native-components`)와 `:components` 로컬 publish, maven publish에 `:components:publishReleasePublicationToGitHubPackagesRepository`, npm publish 루프 5개, 머리 주석 · dry-run 단계 이름 · summary 문구("npm 4" → "npm 5") — 확인: `node -e "require('yaml').parse(…release.yml…)"` 종료 코드 0, `npm run packages:build && npm publish --dry-run -w packages/react-native-components` 종료 코드 0(lib 6파일 + package.json), 브랜치 실행 packages 46268839617 · docs 46268839659 종료 코드 0. 실제 swift job · publish는 main 릴리스(8단계)에서 돌아요 (PopPang-DesignSystem `de37bfc`)

### 8. 합치기 · 0.6.0 배포 · 받는 쪽 확인: 사용자 확인 뒤 (R11, R12)

대상: PR · main 합치기, `release.yml` 실행(dry_run 뒤 실제), scratchpad 임시 SPM · Gradle · RN 프로젝트. 안내가 틀리면 `installation.mdx` 문구만 고쳐요

건드리지 않을 것: 앱 저장소 4개(D-15 · D-20), 패키지 · 워크플로(고칠 게 생기면 다음 patch)

완료 조건: 합치기 전 `npm test && npm run check && npm run packages:build && npm run snippets:check && npm run docs:build && npm run docs:check`와 `--swift` · gradlew · xcodebuild 두 스킴 종료 코드 0, 릴리스 run `gh run watch <id> --exit-status` 종료 코드 0, `.npmrc` 인증을 넣은 `npm view @team-poppang/poppang-design-react-native-components@0.6.0 version` 종료 코드 0(npm 5개 모두), 임시 SPM(`exact: "0.6.0"`, product `PopPangDesignComponents`, `PopPangButtonStyle()`을 쓰는 iOS 타깃) `xcodebuild … build` 종료 코드 0, Maven 최소 앱(`poppang-design-android-components:0.6.0`만 선언, compose 플러그인, `PopPangButton(text = "…", onClick = {})`, `gpr.user` · `gpr.key`) `:app:compileDebugKotlin` 종료 코드 0, 임시 RN 프로젝트(`.npmrc` scope, `react-native` 0.86.0 · `react` 19.2.3, 컴포넌트 + 토큰 0.6.0) `npx tsc --noEmit`과 Metro 번들 명령 종료 코드 0

눈 확인: 공개 사이트 `/components/button/` 설치 절에 카드 두 개가 있고, 머리가 "원천 버전 0.6.0"이에요

- [x] 검사 먼저: 배포 전 `.npmrc` 인증을 넣은 `npm view …-react-native-components@0.6.0`이 E404 종료 코드 1이에요 — 확인: 같은 인증으로 있는 패키지 `…-react-native@0.5.0`은 종료 코드 0, 실패 `…-react-native-components@0.6.0` E404("does not exist under owner") 종료 코드 1 → 배포 뒤 같은 명령 `0.6.0` 종료 코드 0 (PopPang-DesignSystem `e46c970`, 태그 `v0.6.0`)(4차 교훈: 인증 없이 보면 "없는 버전"을 확인한 게 아니에요)
- [x] PR → main(merge commit), main의 packages · docs 실행 통과 — 확인: 합치기 전 `npm test && npm run check && npm run packages:build && npm run snippets:check && npm run docs:build && npm run docs:check` 종료 코드 0(120 · 33개), `--swift` · gradlew 세 태스크 · xcodebuild 두 스킴 종료 코드 0. PR #5 checks 통과, merge commit `fa277c9`, main 실행 packages 46270348174 · docs 46270348230 종료 코드 0 (PopPang-DesignSystem `e46c970`, 태그 `v0.6.0`)
- [x] 사용자 확인 뒤 `bump=minor`로 `dry_run=true`, 이어서 `dry_run=false`(0.6.0) — 확인: 사용자 "승인하고머지배포". 드라이런 46270644002 종료 코드 0(swift job 두 스킴 · 앱 Swift typecheck success, "dry-run publish (npm 5 · Maven 2 local)" success), 실제 46270964782 종료 코드 0(commit · tag · push, maven publish, npm publish, docs redeploy success). npm 5개 · Maven 2개 모두 0.6.0, `[REL] 0.6.0` `e46c970`, 태그 `v0.6.0`, docs 46271393059 종료 코드 0 (PopPang-DesignSystem `e46c970`, 태그 `v0.6.0`)
- [x] 받는 쪽 확인 세 가지와 공개 사이트 눈 확인 — 확인: 임시 SPM(`exact: "0.6.0"`, product `PopPangDesignComponents`만, `PopPangButtonStyle(.primary, size: .medium)` · `PopPangChip`) `swift package resolve` 종료 코드 0 · `xcodebuild -scheme Consumer … build` 종료 코드 0. Maven 최소 앱(`poppang-design-android-components:0.6.0`만, compose 플러그인 2.3.0, `PopPangButton` · `PopPangChip` · `PPColor.brand`) `:app:compileDebugKotlin` 종료 코드 0, 의존성 트리에 `poppang-design-android:0.6.0`이 전이로 들어와요. 임시 RN 프로젝트(react-native 0.86.0 · react 19.2.3, 컴포넌트 + 토큰 0.6.0) `npx react-native bundle --platform ios --dev false` 종료 코드 0(번들 871943바이트, `scdream6` 포함)과 `npx tsc --noEmit` 종료 코드 0(`variant="huge"`를 넣으면 오류 1개). RN 기본 tsconfig가 `types: ["jest"]`를 요구해 임시 프로젝트에서 `types: []`로 덮었어요. 눈 확인: 공개 사이트 머리 "원천 버전 0.6.0", `/components/button/` 설치 절 카드 두 개(SwiftUI 패키지 탭에 `exact: "0.6.0"` · `.external(name: "PopPangDesignComponents")`), 직접 코딩 카드에 `PopPangButtonStyle.swift` 원문 (PopPang-DesignSystem `e46c970`, 태그 `v0.6.0`)

## 근거 1. PopPang-DesignSystem · 실행 확인 (main `c6089e6`, 태그 v0.5.0, 2026-11-29)

메인이 직접 열고, scratchpad 사본에서 SPM · Gradle을 실행해 확인했어요.


- `Package.swift:6-16`: name `PopPangDesign`, platforms `.iOS(.v17)`, product · target 하나(`PopPangDesign`, path `dist/ios`), `swiftLanguageModes: [.v5]`, swift-tools 6.0.
- 실행 확인(scratchpad 사본 `spm5`): Package.swift에 product · target `PopPangDesignComponents`(dependencies `["PopPangDesign"]`, path `docs/registry/ios`)를 더하면 `xcodebuild -list` 스킴에 `PopPangDesign` · `PopPangDesign-Package` · `PopPangDesignComponents`가 나오고, `xcodebuild -scheme PopPangDesignComponents -destination 'generic/platform=iOS Simulator' build` 종료 코드 0(`** BUILD SUCCEEDED **`). 지금 registry Swift 파일(`import PopPangDesign`, `public struct`)을 그대로 모듈 소스로 쓸 수 있어요.
- `android/settings.gradle.kts:18-21`: `include(":tokens")`, `include(":snippets")`(배포 안 함, 4차 D-94). `android/tokens/build.gradle.kts`: namespace `com.poppang.design.tokens`, srcDir `../../dist/android`, `maven-publish` artifactId `poppang-design-android`(:63), 버전은 루트 package.json. `android/snippets/build.gradle.kts`: compose 플러그인 `org.jetbrains.kotlin.plugin.compose` version "2.3.0"(:8), srcDir `docs/registry/android` · `docs/examples/android`(:30-31).
- 실행 확인(scratchpad 사본 `and5`): `:components` 모듈(namespace `com.poppang.design.components`, srcDir `docs/registry/android`, `api(project(":tokens"))`, compose BOM 2025.12.01 · foundation · runtime · ui implementation, compose 플러그인 2.3.0, maven-publish artifactId `poppang-design-android-components`)로 `:tokens:publishReleasePublicationToLocalRepository :components:publishReleasePublicationToLocalRepository` 종료 코드 0. 로컬 저장소에 `poppang-design-android`와 `poppang-design-android-components` 두 artifact. components POM 의존성: `com.poppang.design:poppang-design-android:0.5.0` scope compile(project 의존이 좌표로 바뀜), compose-bom 2025.12.01, kotlin-stdlib 2.3.0, androidx.compose.foundation.
- `packages/react-native/package.json:1-21`: `@team-poppang/poppang-design-react-native` 0.5.0, main `lib/tokens.js`, types `lib/tokens.d.ts`, files `["lib"]`, `exports` 없음, devDependency typescript ^5.9.3. tsconfig CommonJS(`module: commonjs`, rootDir dist/react-native).
- `scripts/prepare-packages.mjs:22,33-36`: RN · React는 tsc 빌드 루프(`['react-native', 'react']`). `scripts/bump-version.mjs:18` PACKAGES `['web', 'tailwind4-theme', 'react-native', 'react']`(웹 peer가 있는 패키지는 peer 범위도 고침).
- `release.yml:64` swift job `node scripts/check-snippets.mjs --swift`, `:130-131` dry-run 루프 npm 4개 + `:tokens` 로컬 publish, `:156` `:tokens:publishReleasePublicationToGitHubPackagesRepository`, `:163` npm publish 루프. `packages.yml:50` `:tokens` 로컬 publish, `:snippets` 컴파일.
- 4차 문서: `docs/src/components/example/ComponentInstall.astro`(설치 절, 앱 3개 탭 = registry 파일 원문, 웹 탭 = 패키지 설치 · CSS import), `PlatformCode.astro`(sources · tabsId · showFile), `docs/lib/examples.ts` `registrySources(component)`(registry 파일 `PopPang<컴포넌트>` 접두), 예제 `docs/examples/{ios,android,react-native}/{button,chip}/*`. iOS 예제는 `import PopPangDesign`(토큰만) + registry 타입을 이름으로 씀, Android 예제는 `package com.poppang.design.examples.<컴포넌트>` + `import com.poppang.design.components.PopPangButton`, RN 예제는 `import {PopPangButton} from './PopPangButton'`.
- 4차 검사: `test/snippets.test.mjs`(registry 파일 = 스펙 platforms, hex 없음, 숫자 ⊆ 앱 세트 스펙 값, 토큰 사용), `scripts/check-snippets.mjs`(웹 · RN tsc, RN은 rootDirs로 registry + 예제, `--swift`는 PopPangDesign 모듈 emit 뒤 컴포넌트별 typecheck), Gradle `:snippets`.
- 받는 쪽 확인 선례(4차 8단계): 임시 npm SSR, SPM `swift package resolve`, Maven 최소 Android 앱 `:app:compileDebugKotlin`(gpr.user · gpr.key Gradle 속성 필요).

## 근거 2. seed-design 패키지 · 복사 코드 · 설치 절 (dev `1de4a04`, 2026-11-29)

gp-research-app(sonnet)이 scratchpad 사본을 읽기만 해서 조사했어요.


### 기준
- 저장소: seed-design 로컬 클론, dev 브랜치, 커밋 `1de4a04`. `git log -1`로 확인했다.
- 읽기만 했다. `.env`와 키 파일은 열지 않았다.

### 주제별 조사

#### 주제 1. 패키지 계층
| 항목 | 내용 | 근거 |
|---|---|---|
| 웹 의존 방향 | `rootage` → `qvism-preset` → `css`. `react`가 `css` Recipe와 `react-headless/*` 로직을 조합한다 | `ARCHITECTURE.md`의 "패키지 의존 방향" 절 |
| Lynx 의존 방향 | `rootage` → `lynx-qvism-preset` → `lynx-css`. `lynx-react`가 `lynx-css`와 `lynx-react-headless/*`를 조합한다 | `ARCHITECTURE.md`의 같은 절 |
| 스타일 패키지 `@seed-design/css` 3.5.0 | dependencies와 peerDependencies가 없다. CSS와 recipes(`.mjs`·`.d.ts`)와 vars를 낸다. 빌드는 `rootage`와 `qvism` 생성 스크립트다 | `packages/css/package.json` (files, exports, scripts) |
| 컴포넌트 패키지 `@seed-design/react` 3.5.0 | `@seed-design/react-*` headless 패키지와 radix 일부를 dependencies로 둔다. peerDependencies는 `@seed-design/css ^3.5.0`, `react >=18.0.0`, `react-dom >=18.0.0`이다 | `packages/react/package.json` (dependencies, peerDependencies) |
| 스타일 분리 방식 | `ActionButton`이 `@seed-design/css/recipes/action-button`의 recipe를 import한다. 스타일은 css 패키지에, 로직과 마크업은 react 패키지에 둔다 | `packages/react/src/components/ActionButton/ActionButton.tsx:1-4` |
| headless 패키지 (예: `@seed-design/react-checkbox` 2.0.3) | 스타일 없는 상태·접근성·입력 로직을 낸다. 패키지가 컴포넌트마다 하나씩 있다. 디렉터리는 `packages/react-headless/*`이고 Lynx용은 `packages/lynx-react-headless/*`다 | `packages/react-headless/checkbox/package.json`, `ARCHITECTURE.md` |
| react 빌드 | Vite(`vite build`)와 rolldown, `vite-plugin-dts`를 쓴다. 출력은 `lib/`에 CJS, `preserveModules`, `target: "esnext"`다. dependencies와 peerDependencies는 external이다 | `packages/react/vite.config.mts:8-35`, `packages/react/package.json` (scripts) |
| react exports | 루트 `"."` 하나만 있고 `types`, `import`(`./lib/index.js`), `require`(`./lib/index.cjs`)를 낸다. `type: "module"`이고 `main`은 `./lib/index.cjs`다 | `packages/react/package.json` (exports, main) |
| headless 빌드 | `bunchee`로 빌드한다. exports 형태는 react와 같다 (types, import, require) | `packages/react-headless/checkbox/package.json` (scripts, exports) |
| Lynx 패키지 | `@seed-design/lynx-react` 1.5.0은 `vite build`를 쓴다. exports는 `import`만 있고 `require`는 없다. peerDependencies는 `@lynx-js/react`, `@lynx-js/types`, `@seed-design/lynx-css ^1.5.0`이다 | `packages/lynx-react/package.json` |
| `@seed-design/lynx-css` 1.5.0 | css와 같은 구조(CSS, recipes, vars)다. 의존성은 없다 | `packages/lynx-css/package.json` |
| 기타 스타일 계열 | `@seed-design/stylesheet` 1.1.2는 `global.css`만 낸다. `@seed-design/qvism-preset`은 0.0.0이고 `bunchee`로 빌드한다 | `packages/stylesheet/package.json`, `packages/qvism-preset/package.json` |

#### 주제 2. 복사 코드(registry)와 패키지의 관계
| 항목 | 내용 | 근거 |
|---|---|---|
| react ui snippet은 대부분 패키지를 감싼다 | `docs/registry/react/ui/*.tsx` 69개 중 61개가 `from "@seed-design/react"`를 import한다. 예: `action-button.tsx`는 `SeedActionButton`을 import해 `forwardRef`로 감싸고 `loading`일 때 `LoadingIndicator`를 끼운다. 소스를 복제하지 않는다 | `docs/registry/react/ui/action-button.tsx:3-26` |
| 패키지를 import하지 않는 파일 | `app-screen.tsx`, `card-number-field.tsx`, `resident-number-field.tsx`, `search-bar.tsx`와 `*.test.tsx`다 | `grep -L`로 확인했다 |
| registry 메타 | `registryUI`가 items 배열이다. 항목은 `id`, `snippets[{path, dependencies}]`를 가진다. 선택 필드로 `description`, `deprecated`, `hideFromCLICatalog`가 있다 | `docs/registry/schema.ts:1-50`, `docs/registry/react/registry-ui.ts` |
| snippet 의존성 | 예: `accordion`은 `"@seed-design/react": "^2.0.0 \|\| ^3.0.0"`이다. 스니펫 안에 `@requires`로 기록된다 | `docs/registry/react/registry-ui.ts:6-12`, `docs/registry/schema.ts:42-47` |
| registry 종류 | react는 ui, block, breeze, icon, lib이고 lynx는 ui, lib다 | `docs/registry/react/`, `docs/registry/lynx/` 디렉터리 목록 |
| 생성 산출물 | 문서가 읽는 JSON은 `docs/public/__registry__/react/ui/{name}.json`이다 (`bun docs:generate`로 생성) | `docs/src/mdx/ManualInstallation.astro:12-16`, `ARCHITECTURE.md` |
| CLI | 패키지명은 `@seed-design/cli` 1.7.4이고 bin 이름은 `seed-design`이다. 명령은 `init`(seed-design.json 생성), `add [...item-ids]`, `add-all`, `compat`, `docs`다 | `packages/cli/package.json` (bin), `packages/cli/src/commands/`, `init.ts:26` |
| `add` 동작 | 옵션은 `-c --cwd`, `-u --baseUrl`, `--seed-react-version`, `-f --framework`(react 또는 lynx), `--on-diff`(overwrite 또는 backup)다. 레지스트리를 fetch해 snippet을 `writeRegistryItemSnippets`로 쓰고, npm 의존성을 `installDependencies`로 설치한다 | `packages/cli/src/commands/add.ts:43-57, 215-242` |
| 문서의 CLI 명령 | `npx @seed-design/cli@latest add ui:action-button`이다. 항목 ID 형식은 `레지스트리id:항목id`다 | `docs/content/react/components/action-button.mdx:17-21`, `add.ts:215-218` |
| vendored copy | `examples/stackflow-spa/src/seed-design/ui/`에 복사본이 따로 있다 | `ARCHITECTURE.md` |

#### 주제 3. 문서에서 두 방식을 보여 주는 법
| 항목 | 내용 | 근거 |
|---|---|---|
| React 컴포넌트 문서의 설치 절 | `## Installation` 아래에 ` ```package-install ` 코드 블록(CLI 명령)이 있고, 그 뒤에 `<ManualInstallation name="action-button" />`가 온다. 순서는 CLI 명령, 수동 설치 아코디언이다 | `docs/content/react/components/action-button.mdx:17-23` |
| `package-install` 블록 | 언어가 `package-install` 또는 `npm`이면 패키지 매니저 탭으로 바뀐다 (`remarkNpm`). 코드 블록 탭의 `groupId`는 `package-manager`다 | `docs/lib/satteri/code-block-tabs-source.ts:48`, `InstallationSteps.astro:50` |
| 패키지 매니저 탭 | 탭 순서는 npm, yarn, pnpm, bun이다. 명령은 `npm install …`, `yarn add …`, `pnpm add …`, `bun add …`다 | `docs/components/codeblock/package-manager.ts:10-17` |
| `ManualInstallation.astro` | `react/ui/{name}` registry JSON을 읽는다. 단계 제목은 "아래 코드를 복사 후 붙여넣고 사용하세요"이고, 모든 snippet 내용을 `tsx`로 넣는다 | `docs/src/mdx/ManualInstallation.astro:12, 22` |
| `InstallationSteps.astro` | 아코디언 제목은 "Manual Installation"이다. 첫 단계는 "의존성 설치"로, `item.dependencies`가 있을 때만 npm, yarn, pnpm, bun 탭으로 보여 준다. 그 뒤 각 step을 `HighlightedCodeCard`(탭 `code`)로 그린다. 한 번에 하나만 펼쳐지는 `type="single"`이다 | `docs/src/mdx/InstallationSteps.astro:43-66` |
| 아코디언의 기본 펼침 여부 | 확인 못 함 (`Accordion.astro`를 읽지 않았다) | - |
| "패키지로 쓰기" 별도 절 | React 컴포넌트 문서에는 따로 없다. 패키지 사용법은 CLI snippet이 감싸는 `@seed-design/react`의 import로만 드러난다. 문서 한 곳에서 패키지 import와 소스 복사를 나란히 보여 주지 않는다 | `action-button.mdx:17-23` |

#### 주제 4. 플랫폼별 차이
| 항목 | 내용 | 근거 |
|---|---|---|
| React | 패키지(`@seed-design/react`, `@seed-design/css`)를 쓰고, 일부 컴포넌트는 CLI나 수동 복사 snippet을 추가로 낸다 | 주제 2 |
| Lynx | `LynxManualInstallation.astro`는 `lynx/ui/{name}`을 읽고 `item`이 없으면 "Lynx 레지스트리를 불러올 수 없습니다" 안내를 낸다. 단계 제목은 React와 같다 | `docs/src/mdx/LynxManualInstallation.astro:12-24` |
| Lynx `ActionButton` | 설치 절이 `package-install`로 `@seed-design/lynx-react @seed-design/lynx-css`를 안내한다. 이어서 "별도 `ui:action-button` snippet 없이 `@seed-design/lynx-react` 패키지에서 직접 제공합니다"라는 Callout이 나온다. 이 문서에는 복사 절이 없다 | `docs/content/lynx/components/action-button.mdx:11-18`, `docs/registry/lynx/ui/`에 `action-button.tsx`가 없다 |
| Lynx registry | `lynx/ui`는 45개이고, snippet 의존성 범위를 `@seed-design/lynx-react ^1.0.0`, `@seed-design/lynx-css ^1.0.0` 등으로 둔다 | `docs/registry/lynx/registry-ui.ts:3-6`, `ls docs/registry/lynx/ui` |
| Breeze | 복사 전용이다. 개요에 "필요한 컴포넌트의 코드를 복사하여 프로젝트에 맞게 커스터마이징", "특정 디자인 시스템에 종속되지 않도록"이라고 적혀 있다. 현재 컴포넌트는 `animate-number`, `scroll-auto-hide`다 | `docs/content/breeze/index.mdx:6-9`, `docs/registry/react/breeze/` |
| `BreezeManualInstallation.astro` | `react/breeze/{name}`을 읽는다. 단계는 두 개로 "컴포넌트 코드 복사"(`.tsx`)와 "스타일 복사"(`.module.css`)다. 이 도구가 쓰는 스타일은 CSS Modules다 | `docs/src/mdx/BreezeManualInstallation.astro:13-28`, `docs/registry/react/breeze/animate-number`의 `import styles from "./animate-number.module.css"` |
| Breeze 패키지 | npm 패키지 없음으로 보인다. `packages/`에 breeze 관련 디렉터리가 없다 | `ls packages` |

#### 주제 5. 버전과 릴리스
| 항목 | 내용 | 근거 |
|---|---|---|
| 도구 | changesets를 쓴다. `access: "public"`, `baseBranch: "dev"`, `updateInternalDependencies: "patch"`다. 비공개 패키지는 태그와 버전을 만들지 않는다 | `.changeset/config.json` |
| lockstep 여부 | 전체 lockstep이 아니다. `linked`는 `figma`와 `mcp`, `codemod`와 `migration-index` 두 쌍뿐이다. 컴포넌트 패키지는 독립 버전이다 | `.changeset/config.json` (linked) |
| 버전 예 | `react` 3.5.0, `css` 3.5.0, `lynx-react` 1.5.0, `lynx-css` 1.5.0, `react-checkbox` 2.0.3, `lynx-react-headless/action-button` 1.0.2다. react와 css가 같은 버전인 것은 우연일 수 있고, 강제하는 설정은 확인하지 못했다 | 각 `package.json` |
| 릴리스 스크립트 | `release`는 `bun qvism:generate && bun packages:build && bun changeset publish`다. `version`은 `changeset version && … rootage:build … version-change-policy.ts`다 | 루트 `package.json:24-25` |
| 문서에 표시하는 도입 버전 | 문서 컴포넌트마다 `<AvailableSince packages="@seed-design/react@0.0.1, @seed-design/css@0.0.1" />`로 패키지 버전을 적는다 | `docs/content/react/components/action-button.mdx:6` |

### 우리와 이름이 다른 개념
| seed 이름 | 우리 이름 | 근거 |
|---|---|---|
| registry (`docs/registry`) 와 snippet | 복사 구현 코드 / 직접 코딩 소스 (docs/registry) | `docs/registry/schema.ts` |
| Manual Installation (아코디언 제목) | 직접 코딩(소스 복사) | `InstallationSteps.astro:44` |
| `package-install` 블록 / `seed-design add` | 패키지로 쓰기 쪽 설치 명령으로 맞출 만한 것. 단 seed의 CLI는 패키지 설치가 아니라 snippet 복사이고 패키지는 그 의존성으로 설치된다 | `action-button.mdx:17-21`, `add.ts:215-242` |
| headless 패키지 (`react-headless/*`) | 우리에 해당 개념이 있는지는 이 조사로 확인하지 못했다 | `ARCHITECTURE.md` |
| Breeze | 대응 개념 없음. 디자인 시스템에 독립된 복사 전용 컴포넌트 모음 | `docs/content/breeze/index.mdx` |
| Lynx | 대응 개념 없음. Lynx 런타임용 별도 플랫폼(`@seed-design/lynx-react`, `@seed-design/lynx-css`) | `ARCHITECTURE.md`, `packages/lynx-react/package.json` |

### 확인 못 함, 자료끼리 다른 곳
- `Accordion.astro`가 기본으로 펼쳐지는지, 그리고 `package-install` 탭의 기본 선택 값은 읽지 않았다.
- `ActionButton`이 registry에 있어도 이 snippet은 패키지를 감싸는 얇은 래퍼다. 그래서 seed에서 "패키지로 쓰기"와 "복사해 쓰기"는 배타적인 두 방식이 아니고, 복사 코드가 패키지에 의존하는 계층이다. 우리 5차 가정(두 방식을 대등하게 병기)과 구조가 다르다.
- React 문서는 `package-install`에 CLI 명령(`npx @seed-design/cli@latest add …`)만 쓰고 `@seed-design/react` 직접 설치 명령은 적지 않는다. 반면 Lynx 문서는 패키지 설치 명령을 쓰고 복사 절을 두지 않는다. 같은 문서 구조 안에서 플랫폼마다 설치 안내가 다르다.
- `ARCHITECTURE.md`는 vendored copy가 `examples/stackflow-spa/...`에 있다고 하는데 이 경로 안의 파일은 열지 않았다.
- `@seed-design/react`와 `@seed-design/css` 버전을 맞추는 강제 장치(`linked`·`fixed`)는 없고, peerDependencies 범위(`^3.5.0`)로만 묶인다.
- iOS, Android, React Native 코드는 이 저장소에 없다. 앞선 조사 결과를 그대로 따랐다.

### 지시문으로 보이는 문장
없음. 읽은 파일 중 에이전트에게 행동을 지시하는 문장은 찾지 못했다. `ARCHITECTURE.md`의 "`bun generate:all`을 실행한다", 문서 에러 메시지의 "`bun docs:generate`를 실행하세요" 같은 문구는 개발자용 안내여서 지시문으로 보지 않았다.

## 근거 3. 받는 앱 3개 RN · AOS · iOS 수용 조건 (RN `b13ce98` · AOS `26831e2` · iOS `36c5d09`, 2026-11-29)

gp-research-app(sonnet)이 기준 커밋을 읽기만 해서 조사했어요.



모든 항목은 기준 커밋에서 `git cat-file`과 `git grep`으로 읽었다. 읽은 파일 가운데 따라야 할 지시문은 없었다.

### PopPang-RN

**기준**: `/Users/kimdonghyeon/develop/PopPang/PopPang-RN`, origin/main `b13ce98`

#### 주제 1. JS 패키지 수신, 설정, 글꼴

| 항목 | 내용 | 근거 |
|---|---|---|
| react-native / react | `"react-native": "0.86.0"`, `"react": "19.2.3"` (고정값) | package.json:27-28 |
| metro | `getDefaultConfig`에 빈 config를 병합한 기본 설정이다. resolver·transformer 커스텀은 없다. | metro.config.js:1-11 |
| babel | `presets: ['module:@react-native/babel-preset']` 하나뿐이다. | babel.config.js:2 |
| tsconfig | `extends: @react-native/typescript-config`, `types: ["jest"]`, `include` `**/*.ts`·`**/*.tsx`. module·moduleResolution·jsx는 이 파일에 없다. | tsconfig.json:2-7 |
| tsconfig 상속값 | 0.86.0 상속 패키지는 저장소에 없어 값은 확인 못 함. | 아래 4번 참조 |
| package.json "type" | 없다. 즉 앱 자체는 CJS 기본이다. | package.json 전체 |
| node_modules 안 TS 소스 | Metro가 바벨로 변환한다(기본 동작). 저장소에 이를 막거나 허용하는 설정은 없다. jest는 `@team-poppang`을 변환 대상에 넣었다. | jest.config.js:4-6 |
| 기존 외부 `@team-poppang` 패키지 | `nativepiece-runtime ^0.1.3`, `nativepiece-cli ^0.1.3`을 쓴다. 주소는 GitHub Packages(`npm.pkg.github.com`)다. | package.json:26,46; package-lock.json:3554,3583-3585 |
| npm 레지스트리 설정 | `@team-poppang:registry=https://npm.pkg.github.com`. 주석은 토큰을 사용자 `~/.npmrc`나 `NODE_AUTH_TOKEN`(read:packages)으로 넘기라고 안내한다. | .npmrc:1-3 |
| 새 npm이 받아지는 조건 | scope가 `@team-poppang`이라 위 설정에 그대로 걸린다. 새 패키지도 같은 GitHub Packages에 올라가 있고 read:packages 토큰이 있어야 한다. | .npmrc:3 |
| ESM만 되는지 CJS 필요한지 | 판단 근거가 부족하다. 앱 쪽 설정은 둘 다 막지 않는다. lock에는 패키지 내부 형태(main, module, type)가 없다. | package-lock.json:3583 |
| 글꼴 | 등록하지 않는다. `react-native.config.js`가 없고, `fontFamily`·scdream 사용처는 0건이다. | git ls-tree(파일 없음), git grep 결과 없음 |
| 글꼴 현재 사용 | 숫자 `fontWeight: '700'` 같은 시스템 글꼴 가중치만 쓴다. | src/PopPangDesignSystem/components/PopPangNavigationHeader.tsx:53 |
| 글꼴 파일 | ios·android 어디에도 RN 쪽 글꼴 파일은 없다(`git ls-tree` 필터 결과 asset은 backButton.png뿐). | git ls-tree 결과 |

#### 주제 4. 공용 모듈 관례와 import

| 항목 | 내용 | 근거 |
|---|---|---|
| 공용 모듈 | `src/PopPangDesignSystem/` (components, foundation, index.ts) | src/PopPangDesignSystem/index.ts:1-11; README.md:21 |
| 소비 방식 | `import {colors, PopPangNavigationHeader} from '../../../PopPangDesignSystem'` | src/Features/PopupRequest/presentation/PopupRequestScreen.tsx:17 |
| 바뀔 import | 외부 패키지를 쓰면 상대경로 한 줄이 `from '@team-poppang/poppang-design-react-native-components'`로 바뀐다. | 위 근거 기준 |

#### 우리와 이름이 다른 개념

| 그 앱 이름 | 우리 이름 | 근거 |
|---|---|---|
| `PopPangSelectableChip` (props `label`, `selected`, `onPress`, `variant: 'soft'｜'solid'`) | `PopPangChip` | src/PopPangDesignSystem/components/PopPangSelectableChip.tsx:5-15 |
| `colors` (foundation/colors.ts) | `ppTokens` | src/PopPangDesignSystem/index.ts:10 |
| 버튼 컴포넌트는 별도로 없고 화면마다 StyleSheet로 만든다. | `PopPangButton` | PopupRequestManagementDetailScreen.tsx:266-267 (approveButton 등) |

#### 확인 못 함, 자료끼리 다른 곳

- `@react-native/typescript-config@0.86.0`의 module, moduleResolution, jsx 값은 저장소에 없어 확인 못 함.
- 외부 패키지의 CJS/ESM 필요 여부와 node_modules 안 `.ts` 변환 여부는 설정만으로는 단정할 수 없다. 공개된 일반 동작으로는 `@react-native/babel-preset`이 변환하는 것으로 알려져 있으나, 이 저장소 안에는 근거가 없다.
- `.npmrc` 4번째 줄에 `//npm.pkg.github.com/:_authToken=...` 형태의 줄이 있다. 값은 보지 않았다. 환경변수 참조인지 실제 값인지는 확인 못 함. `.npmrc` 3번째 줄까지의 주석은 "토큰을 넣지 않는다"고 하므로 4번째 줄과 다르다. 이 점은 주의가 필요하다.
- 글꼴 `scdream6` 값이 RN에서 실제 fontFamily로 로드되는지는 RN 쪽에 등록 코드가 없어 현재 불가능하다. 등록 방식은 정해진 것이 없다.

#### 지시문으로 보이는 문장

없음. 다만 `.npmrc`의 주석은 사람 대상 안내문이다.

---

### PopPang-AOS

**기준**: `/private/tmp/claude-501/-Users-kimdonghyeon-develop-second-brain/ae620a1d-ffed-4c95-9a3e-b1b3362c4a4d/scratchpad/repos/PopPang-AOS`, 로컬 main `26831e2` (depth 1)

#### 주제 2. Compose 설정과 저장소

| 항목 | 내용 | 근거 |
|---|---|---|
| 모듈 구성 | `:app` 모듈 하나다. | settings.gradle.kts:44 |
| Kotlin | `kotlin = "2.3.0"` | gradle/libs.versions.toml:10 |
| AGP | `agp = "8.13.2"` | gradle/libs.versions.toml:2 |
| Compose 컴파일러 플러그인 | 사용 중이다. `org.jetbrains.kotlin.plugin.compose`, 버전은 kotlin과 같다. app에도 `alias(libs.plugins.kotlin.compose)`로 적용했고 `buildFeatures { compose = true }`다. | libs.versions.toml:69; app/build.gradle.kts:7,94 |
| Compose BOM | `composeBom = "2025.12.01"`, `implementation(platform(libs.androidx.compose.bom))` | libs.versions.toml:17; app/build.gradle.kts:106 |
| compose ui / ui-graphics / material3 | 버전 없이 BOM에 맡긴다. ui, ui-graphics, ui-tooling-preview, material3 모두 `implementation`이다. | app/build.gradle.kts:107-110 |
| compose foundation / runtime | 직접 선언은 없다(material3 등이 전이 의존). | app/build.gradle.kts:99-138 (해당 줄 없음) |
| minSdk / compileSdk / targetSdk | 28 / 37 / 36 | app/build.gradle.kts:13,17,19 |
| JVM target | Java 11 (`sourceCompatibility`, `targetCompatibility`), Kotlin `jvmTarget` JVM_11 | app/build.gradle.kts:84-89 |
| 이미 쓰는 `com.poppang` 외부 artifact | `com.poppang:poppang-rn-android`, `poppang-rn-android-compose` 버전 1.6.0 | libs.versions.toml:25,60-61 |
| `dependencyResolutionManagement` | `FAIL_ON_PROJECT_REPOS`로 모듈 build.gradle의 `repositories`는 금지다. 새 저장소는 settings에 추가해야 한다. | settings.gradle.kts:15 |
| 저장소 목록 | google, mavenCentral, 로컬 `Vendor/PopPangRN/repository`, GitHub Packages, kakao, naver | settings.gradle.kts:17-39 |
| GitHub Packages 블록 | URL이 `https://maven.pkg.github.com/team-PopPang/PopPang-RN`이다. `gpr.user`/`GITHUB_ACTOR`, `gpr.key`/`GITHUB_TOKEN` 둘 다 있을 때만 등록한다. | settings.gradle.kts:23-37 |
| `com.poppang` 필터 | `content { includeGroupByRegex("com\\.poppang(\\..*)?") }`. `com.poppang.design`은 이 정규식에 맞아서 필터는 통과한다. | settings.gradle.kts:35 |
| 새 artifact가 받아지는 조건 | 위 블록의 URL이 PopPang-RN 저장소이고 DesignSystem 저장소가 아니다. 디자인 시스템 artifact를 거기서 받으려면 URL 변경이나 추가 maven 블록이 필요하다. | settings.gradle.kts:30 |
| pluginManagement 필터 | google 저장소는 `com.android*`, `com.google*`, `androidx*`만 허용한다. | settings.gradle.kts:3-8 |

#### 글꼴

| 항목 | 내용 | 근거 |
|---|---|---|
| 정의 위치 | 리소스 `app/src/main/res/font/scdream1.otf`~`scdream9.otf`. 그 외 inter_variable.ttf, noto_sans_kr_variable.ttf도 있다. | git ls-tree 결과 |
| 사용 방식 | `FontFamily(Font(R.font.scdream6))`처럼 가중치마다 단일 파일 FontFamily를 만든다. 하나의 패밀리 객체로 묶은 정의는 확인 못 함. | app/src/main/java/com/poppang/PopPang/ui/theme/Type.kt:36 |
| 매핑 | scdream9 = Black20, scdream7, scdream6, scdream5, scdream4 등으로 TextStyle별 사용 | ui/theme/Type.kt:10,19,36,80,157 |
| 패키지명 | 앱 네임스페이스 `com.poppang.PopPang`이다. `R.font`는 앱 R이고 라이브러리가 접근할 수 없으니 `fontFamily` 인자 전달 방식이 맞다. | app/build.gradle.kts:12; Type.kt:7 |

#### 주제 4. 공용 모듈 관례

| 항목 | 내용 | 근거 |
|---|---|---|
| 위치 | `app/src/main/java/com/poppang/PopPang/view/renewal/` (RenewalBottomBar, RenewalDateRangeDialog, ConnectedFilterMenu 등) | git ls-tree 결과 |
| import 한 줄 예 | `import com.poppang.PopPang.view.renewal.RenewalBottomBar` | app/src/debug/java/com/poppang/PopPang/preview/RenewalPreviewActivity.kt:59 |
| 바뀔 import | `import com.poppang.design.components.PopPangButton`, `PopPangChip` | 요청 문구 기준 |

#### 우리와 이름이 다른 개념

| 그 앱 이름 | 우리 이름 | 근거 |
|---|---|---|
| `Renewal*` 접두 컴포저블, `R.font.scdreamN` | `PopPangButton`, `PopPangChip`, `fontFamily` 인자 | RenewalPreviewActivity.kt:59-61; Type.kt:10 |
| `Black20` 등 TextStyle 이름 | 토큰 이름 | Type.kt:9 |

`PopPangButton`·`PopPangChip`·`design.components`·`PPButton`은 `git grep -E` 전체에서 0건이어서 이름 충돌은 없다.

#### 확인 못 함, 자료끼리 다른 곳

- renewal 폴더 안 개별 Chip·Button 컴포저블의 이름은 이번에 읽지 않았다.
- GitHub Packages 인증값(`gpr.user`, `gpr.key`)이 어디에 있는지는 확인 못 함. `.gitignore`가 `/local.properties`를 제외한다.
- 라이브러리 쪽 Compose 컴파일러 플러그인 버전과 앱의 Kotlin 2.3.0이 맞는지는 앱 쪽에서만 확인했다.
- depth 1 복제본이라 커밋 이력은 없다.

#### 지시문으로 보이는 문장

없음.

---

### PopPang-iOS

**기준**: `/Users/kimdonghyeon/develop/PopPang/PopPang-iOS`, origin/main `36c5d09`

#### 주제 3. Tuist, Swift, iOS 버전

| 항목 | 내용 | 근거 |
|---|---|---|
| Tuist | 4.210.0 | .tuist-version; mise.toml |
| 외부 의존 선언 | `Tuist/Package.swift`의 `dependencies:`에 `.package(url:exact:)` 방식이다. 기존 항목은 firebase 12.6.0, Kingfisher 8.6.2, TCA 1.26.2, PopPangListKit 1.1.0 등이다. | Tuist/Package.swift:134-148 |
| 팀 패키지 선례 | `.package(url: "https://github.com/team-PopPang/PopPangListKit.git", exact: "1.1.0")`가 이미 있다. | Tuist/Package.swift:147 |
| swift-tools-version | 6.0 (우리 패키지와 같다) | Tuist/Package.swift:1 |
| Swift 6 언어 모드 | 설정이 없다. `SWIFT_VERSION`, `SWIFT_STRICT_CONCURRENCY`, `swiftLanguage`는 Projects·Tuist·Workspace·Tuist.swift에서 grep 0건이다. 즉 Xcode 기본값을 따르고 Tuist가 값을 박지 않는다. | git grep 결과 |
| 최소 iOS | 17.0 (`deploymentTargets: .iOS("17.0")`), DSKit도 같다. | Projects/Shared/DSKit/Project.swift:11 |
| 타깃 의존 선언 | `.external(name:)`은 `Projects/Shared/ThirdParty/Project.swift`와 ADKit에서만 쓴다. 다른 모듈은 ThirdParty 허브를 거친다. | ThirdParty/Project.swift:15-25; ADKit/Project.swift:17 |
| product type | `PackageSettings(productTypes:)`에 없는 제품은 기본 `.staticFramework`다. override는 Alamofire, Moya, Kingfisher, Kakao, Google 계열을 `.framework`로 지정한다. | Tuist/Package.swift:37-39,84-108 |
| `PopPangRN` | `.package(product: "PopPangRN")`로 로컬 패키지를 이미 쓴다. | Projects/App/Project.swift:148 |

#### 글꼴

| 항목 | 내용 | 근거 |
|---|---|---|
| 파일 | `Projects/Shared/DSKit/Resources/Fonts/SCDream1.otf`~`SCDream9.otf` | git ls-tree 결과 |
| 등록 방식 | Info.plist `UIAppFonts`는 쓰지 않는다. 코드에서 `CTFontManagerRegisterFontsForURL(url, .process, nil)`로 등록한다. | UIFont+SCDream.swift:100-103 (Projects 쪽, 줄은 git grep 결과 기준) |
| 번들 위치 | `Bundle(for: BundleToken.self)` 번들 안 `Fonts` 폴더나 루트에서 `.otf`를 찾는다. 그래서 글꼴은 DSKit 번들에 있고, 다른 모듈에서는 등록되지 않으면 안 보인다. | UIFont+SCDream.swift:91-94 (sed 오프셋 기준) |
| PostScript 이름 | `S-CoreDream-6Bold` 형태가 맞다. enum rawValue가 `bold = "S-CoreDream-6Bold"`이고 SCDream6.otf 이름 테이블에도 `S-CoreDream-6Bold`가 있다. | UIFont+SCDream.swift:12; SCDream6.otf 문자열 확인 |
| 파일 이름 매핑 | `.bold`는 파일 `SCDream6`이다. 우리 `ppTokens.fontWeight.bold = 'scdream6'`와 같은 이름 계열이다. | UIFont+SCDream.swift:19-24 |
| 앱의 폰트 API | `Font.scdream(_ weight: UIFont.SCDream, size:)`와 `UIFont.scdream(...)` | UIFont+SCDream.swift (Projects/Shared/DSKit/Sources/Font) |
| 주의 | DSKit 코드는 글꼴 `Bundle.module`도 쓴다. 이름 테이블이 맞는 것은 확인했지만 새 패키지 안에서 그 글꼴이 등록되는 시점은 확인 못 함. | UIFont+SCDream.swift:55 (Legacy 쪽 포함 같은 코드 위치) |

#### 주제 4. 공용 모듈 관례와 import

| 항목 | 내용 | 근거 |
|---|---|---|
| 공용 모듈 | `Projects/Shared/DSKit` (framework, `bundleId com.poppang.dskit`, `sources: ["Sources/**"]`, `resources: ["Resources/**"]`). 의존은 Core, SheetKit, ThirdParty다. | Projects/Shared/DSKit/Project.swift:6-19 |
| 소비 방식 | 기능 모듈이 `.project(target: "DSKit", path: "../../Shared/DSKit")`로 의존하고 `import DSKit`을 쓴다. | Projects/Features/AuthFeatureV2/Project.swift:19; AuthFeatureView.swift:3 |
| 바뀔 import | `import DSKit` 옆에 `import PopPangDesignComponents` 한 줄이 늘어난다. | 요청 문구 기준 |

#### 이름 충돌 점검 (`git grep`, `36c5d09` 전체)

| 검색어 | 결과 | 근거 |
|---|---|---|
| `PopPangDesignComponents`, `PopPangChip`, `PopPangButtonStyle`, `PopPangDesign` | 0건. 충돌 없음 | git grep 결과 rc=1 |
| `PPButtonStyle` | DSKit의 public struct다. `ButtonStyle` 확장 `.ppPrimary`, `.ppOutline`, `.ppText`도 있다. 이름이 달라 충돌은 없다. | Projects/Shared/DSKit/Sources/Component/Button/PPButtonStyle.swift:5,100-108 |
| `RegisterChip` | AuthFeatureV2 안의 `struct RegisterChip: View`(internal). `RegisterChipFlowLayout`도 있다. | Projects/Features/AuthFeatureV2/Sources/Presentation/RegisterComponents.swift:50,92 |

#### 우리와 이름이 다른 개념

| 그 앱 이름 | 우리 이름 | 근거 |
|---|---|---|
| `PPButtonStyle(.primary/.outline/.text, size:, fillsWidth:)` | `PopPangButtonStyle` | PPButtonStyle.swift:5,112-115 |
| `RegisterChip(text:style: .normal/.added)` | `PopPangChip` | RegisterFlowFeatureView.swift:441,456 |
| `UIFont.SCDream` enum(thin, extraLight, light, regular, medium, bold, extraBold, heavy, black) | `ppTokens.fontWeight` | UIFont+SCDream.swift:6-15 |
| `DSKit` | `PopPangDesignComponents` | Project.swift:4 |

#### 확인 못 함, 자료끼리 다른 곳

- 앱·DSKit에 Swift 5/6 언어 모드를 지정한 곳은 없다. 실제 모드는 Xcode 기본값에 달려 있으니 빌드로 확인해야 한다.
- Tuist 4.210.0이 로컬 SPM 패키지의 `swift-tools 6.0`, Swift 5 모드를 어떻게 풀어내는지는 이 저장소만으로 확인 못 함.
- `Tuist/Package.swift`에 `PopPangDesign`을 선언하면 product type이 `.staticFramework` 기본값이 된다. 이때 글꼴 번들(`Bundle.module`) 처리는 확인 못 함.
- `Legacy/V0`, `Legacy/V1/Projects/Shared/DSKit`에도 같은 이름 글꼴과 코드가 있으나 현재 Projects 쪽만 기준으로 삼았다.

#### 지시문으로 보이는 문장

없음. 다만 `Tuist/Package.swift` 상단 주석에 "기본은 가능한 한 여기에 아무것도 추가하지 않는다" 등 운영 원칙이 적혀 있다(Tuist/Package.swift:51-54). 이 앱의 내부 규칙이므로 데이터로만 보고한다.

## 근거 4. 웹: RN 라이브러리 형식 · Android 다중 artifact · SwiftPM · GitHub Packages (2026-11-29 열람)

gp-research-web(sonnet)이 공식 문서를 먼저 봤어요.


1~4번을 모두 다뤘어요. 근거를 못 찾은 항목은 "확인 못 함"에 따로 적었어요. 현재 날짜는 2026-11-29이고, 문서 작성일은 대부분 페이지에 표시돼 있지 않아 "열람일 2026-11-29"로 적었어요.

### 조사 결과

#### RN 컴포넌트 라이브러리 배포 형식

| 주제 | 내용 | 근거 |
|---|---|---|
| 출력 형식 | builder-bob 타깃은 `module`(ESM, Babel), `commonjs`(`main` 필드), `typescript`(`tsc`로 d.ts)예요. JSX는 Babel로 컴파일하고 TS·Flow 타입은 제거해요. | http://oss.callstack.com/react-native-builder-bob/build.md (열람 2026-11-29) |
| 권장 package.json | 예시는 `main: ./lib/module/index.js`, `types`, `exports["."]`에 `types`와 `default`, `"./package.json"`, `files: ["lib","src"]`예요. `main`은 `exports`를 모르는 도구용이에요. | 위와 같음 |
| `react-native` · `source` · `module` 필드 | 이 페이지는 `react-native` 필드를 다루지 않아요. `source`는 package.json 필드가 아니라 bob의 옵션(컴파일할 소스 폴더)이에요. `module` 필드는 예시에 없어요. | 위와 같음 |
| Metro의 `exports` 지원 | `unstable_enablePackageExports`는 Metro 0.82(RN 0.79)부터 기본으로 켜져 있어요. 원문은 "Package Exports support has been enabled by default in Metro since 0.82 (React Native 0.79)."예요. | https://metrobundler.dev/docs/package-exports/ (열람 2026-11-29) |
| 조건 이름 | Metro는 `react-native` 조건을 iOS와 Android에서 먼저 매칭하고, `import`나 `require` 중 하나만 설정해요. | 위와 같음 |
| bob의 ESM 안내 | Metro는 0.82.0부터 `exports`를 기본 지원하고, 그 이전에는 옵션이 필요하며 없으면 `main`을 써요. `react-native` 조건을 앞에 두라고 해요. `.cjs`·`.mjs`는 Metro에서 확장자가 필요하니 피하라고 해요. TS는 `moduleResolution: "bundler"`를 쓰고 `node16`·`nodenext`는 피하라고 해요. `import.meta`는 Metro에서 문법 오류예요. | http://oss.callstack.com/react-native-builder-bob/esm.md (열람 2026-11-29) |
| JSX 변환 | bob은 기본으로 automatic 런타임(React 17+에서 도입)을 써요. 이전 방식이 필요하면 `jsxRuntime: classic`을 지정해요. `tsc`의 `react-jsx` 설정이 RN Metro에서 문제없는지는 직접 근거를 못 찾았어요(확인 못 함). | 위 build.md |
| peerDependencies 관례 | `react`와 `react-native`를 peer로 두는 관례를 설명하는 공식 문서는 못 찾았어요(확인 못 함). | - |
| `tsc`만으로 충분한지 | 직접 판단한 근거는 못 찾았어요. 사실만 정리하면 이래요. bob이 하는 일은 Babel 컴파일(JSX, 타입 제거)과 d.ts 생성이에요. 받는 쪽이 RN 0.86의 Metro이므로 `exports`는 기본 지원돼요. 반대로 bob은 `.cjs`·`.mjs` 회피와 확장자 자동 추가 같은 Metro 호환 처리를 해요. | 위 두 페이지 |

#### Android

| 주제 | 내용 | 근거 |
|---|---|---|
| POM의 project 의존성 | 한 멀티 프로젝트 빌드에서 함께 발행하면 project 의존성이 `project.group:project.name:project.version`으로 매핑돼요. 이건 Gradle 포럼 답변이에요. 공식 문서의 maven-publish 장은 이 점을 직접 다루지 않아요. | https://discuss.gradle.org/t/using-the-maven-publish-plugin-no-dependencies-in-pom-xml/7599 (연도 미확인), https://docs.gradle.org/current/userguide/publishing_maven.html |
| `api`와 `implementation`의 POM scope | `api`는 Maven `compile`, `implementation`은 `runtime` scope로 매핑돼요. POM은 기본으로 `dependencies` 블록에 선언한 버전을 그대로 써요. | https://docs.gradle.org/current/userguide/publishing_maven.html (열람 2026-11-29) |
| POM 검증 | `generatePomFileFor<이름>Publication` 태스크를 돌리면 `build/publications/<이름>/pom-default.xml`을 볼 수 있어요. | 위와 같음 |
| Gradle Module Metadata(GMM) | maven-publish에서는 `.module` 파일이 POM과 함께 기본 발행돼요. POM에는 GMM 존재를 알리는 마커 주석이 들어가요. | https://docs.gradle.org/current/userguide/publishing_gradle_module_metadata.html (열람 2026-11-29) |
| Android 라이브러리 발행 | AGP 7.1부터 `android { publishing { singleVariant("release") { withSourcesJar() } } }`를 써요. 컴포넌트를 여러 개 만들어 서로 다른 Maven 좌표로 낼 수 있어요. GMM 기본 발행은 Gradle 6.0 이상이에요. | https://developer.android.com/build/publish-library/configure-pub-variants (열람 2026-11-29) |
| Compose 컴파일러 플러그인 | Kotlin 2.0 이상에서만 쓸 수 있어요. 플러그인 id는 `org.jetbrains.kotlin.plugin.compose`예요. 버전은 Kotlin 버전과 같게 맞춰요(예시가 `version.ref = "kotlin"`). Compose를 쓰는 각 모듈에 적용해요. | https://developer.android.com/develop/ui/compose/compiler (열람 2026-11-29) |
| Compose BOM과 컴파일러 | 컴파일러는 BOM에 포함되지 않고 Kotlin 컴파일러와 같은 버전을 써요. | https://developer.android.com/develop/ui/compose/bom (열람 2026-11-29) |
| 라이브러리가 BOM을 `api(platform(...))`로 노출하는 관례 | 공식 문서에서 못 찾았어요(확인 못 함). 공식 문서의 BOM 예시는 모두 앱 쪽 `implementation(platform())`이에요. BOM은 라이브러리를 추가하지 않고 버전만 맞춰요. | 위 BOM 페이지 |

#### SwiftPM

| 주제 | 내용 | 근거 |
|---|---|---|
| product 두 개, 타깃 간 의존 | 한 패키지에 `.library` product 여러 개를 두는 매니페스트가 실제로 있어요(FlatBuffers, swift-corelibs-foundation). 받는 쪽은 `.product(name:package:)`로 product를 하나 골라요. 이 항목은 공식 문서를 못 열어서 실제 매니페스트 사례로만 확인했어요. | https://fuchsia.googlesource.com/third_party/github.com/google/flatbuffers/+/refs/heads/main/Package.swift, https://sources.debian.org/src/swiftlang/6.0.3-2/swift-corelibs-foundation/Package.swift (열람 2026-11-29) |
| 받는 쪽이 product 하나만 고르면 다른 product가 빌드되는지 | 확인 못 함. 공식 문서 페이지가 404였어요. | - |
| Swift 6 tools에서 Swift 5 모드 | SE-0435가 Swift 6.0에서 구현됐어요. 타깃별 언어 모드 설정은 매니페스트 6.0 이상에서만 쓸 수 있어요. Apple 문서는 `swiftLanguageModes`를 "패키지가 호환되는 Swift 언어 모드 목록"으로 설명해요. 이번 Package.swift에는 이미 적용돼 있어요. | https://github.com/swiftlang/swift-evolution/blob/main/proposals/0435-swiftpm-per-target-swift-language-version-setting.md, https://developer.apple.com/documentation/packagedescription/package.md (열람 2026-11-29) |
| 타깃 `path` 지정 | 확인 못 함. | - |

#### GitHub Packages

| 주제 | 내용 | 근거 |
|---|---|---|
| npm 이름 규칙 | 스코프 패키지만 지원해요(`@NAMESPACE/PACKAGE-NAME`). 스코프와 패키지 이름은 소문자만 써요. 스코프는 소유 계정과 일치해야 해요. | https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry (열람 2026-11-29) |
| npm 한 저장소 여러 패키지 | 한 저장소에 여러 패키지를 둘 수 있어요. 각 package.json의 `repository`에 저장소 URL을 넣고, GitHub이 URL로 저장소를 매칭해요. | 위와 같음 |
| Maven URL과 여러 artifact | URL은 `https://maven.pkg.github.com/OWNER/REPOSITORY`이고 소유자는 소문자로 써요. `subprojects` 블록에서 서브프로젝트마다 publication을 만드는 예시가 있어요. 한 저장소에 여러 패키지를 인식시키는 설정도 가능하다고 해요. | https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-gradle-registry (열람 2026-11-29) |
| 인증과 권한 | 발행, 설치, 삭제 모두 토큰이 필요하고 classic PAT만 지원해요. Actions의 `GITHUB_TOKEN`은 그 워크플로 저장소의 패키지를 발행할 수 있어요. 다른 private 저장소의 패키지를 설치하려면 `read:packages` 권한의 classic 토큰이 필요하고, 저장소에 읽기 권한을 부여한 경우는 예외예요. Gradle은 `gpr.user`·`gpr.key` 속성이나 `USERNAME`·`TOKEN` 환경 변수를 써요. | 위 두 페이지 |

### 최소 지원 버전에서 못 쓰는 것

- **RN 0.86**: Metro의 `exports` 기본 활성화는 0.79 이상이라 문제없어요.
- **Kotlin 2.3.0**: Compose 컴파일러 Gradle 플러그인(2.0 이상)을 쓸 수 있어요.
- **AGP 8.13.2**: `singleVariant`(7.1 이상)는 쓸 수 있어요.
- **Swift tools 6.0**: 타깃별 언어 모드 설정(6.0 이상)은 쓸 수 있어요.
- **Compose BOM 2025.12.01**: 현재 문서 기준 BOM은 2026.11.01이에요. 문서는 Compose 1.12.0부터 `compileSdk 37`과 AGP 9를 요구한다고 해요. 현재 AGP 8.13.2에서는 BOM을 올릴 때 이 요건 때문에 막힐 수 있어요. 출처는 https://developer.android.com/develop/ui/compose/compiler (열람 2026-11-29)예요.
- minSdk 28, JVM 11, iOS 17에 대해서는 따로 걸리는 근거를 못 찾았어요.

### 알려진 문제와 우회 방법

- **Metro와 확장자**: `.cjs`·`.mjs` 확장자와 `node16`·`nodenext` 해석은 Metro에서 문제가 돼요. `moduleResolution: "bundler"`를 쓰고 이 확장자들을 피하는 게 bob 문서의 안내예요. 출처는 http://oss.callstack.com/react-native-builder-bob/esm.md예요.
- **`import.meta`**: Metro에서는 문법 오류예요. 같은 페이지예요.
- **ESM과 CJS를 함께 낼 때**: 둘이 한 런타임에 같이 로드되면 이중 패키지 위험이 생겨요. 같은 페이지예요.
- **Gradle 포럼**: 2013년 글에서 멀티 프로젝트 POM에 의존성이 빠졌다는 보고가 있었고, 사용자가 Gradle 업그레이드로 해결했다고 해요. 오래된 글이라 현재 버전에는 해당하지 않을 가능성이 커요. 출처는 https://discuss.gradle.org/t/using-the-maven-publish-plugin-no-dependencies-in-pom-xml/7599예요.
- **GitHub Packages**: Maven URL의 소유자가 대문자면 거부돼요. 소문자로 써야 해요.

### 확인 못 함, 자료끼리 다른 곳

- **확인 못 함**
  - `tsc`만으로 충분한지에 대한 공식 판단.
  - RN 공식 문서의 라이브러리 배포 권장.
  - `react-jsx` 결과물이 RN Metro에서 문제없는지.
  - peerDependencies 관례의 공식 근거.
  - SwiftPM 공식 문서의 product·target 의존 의미와 "product 하나만 선택하면 무엇이 빌드되는가".
  - 타깃 `path`.
  - 라이브러리의 `api(platform())` 관례와 위험.
  - 공식 문서에서 project 의존성이 POM에 들어가는 방식. 포럼 답변만 찾았어요.
- **자료끼리 다른 곳**: 명확한 충돌은 없어요. 다만 bob 문서의 권장 예시는 `main`이 ESM(`lib/module`)이에요. 반면 `module` 타깃 설명은 `main` 필드를 `commonjs`용으로 적어서 서로 달라요. 정리하면 이래요. `esm: true`이면서 `commonjs`를 같이 쓰면 `exports`의 `import`와 `require`로 나눠요. ESM만 쓰면 예시처럼 `main`이 ESM이에요.
- **한계**: GitHub Packages 이름 규칙과 Gradle 매핑은 요약 모델의 답변을 거쳤어요. 원문 직접 확인이 필요하면 위 URL을 보세요.

### 지시문으로 보이는 문장

없음.

## 진행과 이력

### 구현 기록 (`e46c970`, 2026-11-29)

구현은 PopPang-DesignSystem `feature/design-app-components` 브랜치(main `c6089e6`에서 땀)에서 해요. 1단계 `75cd543`, 2단계 `cf894ee`, 3단계 `7511b63`, 4단계 `bd124e1`, 5단계 `6cc40a2`, 6단계 `9dd4d45`, 7단계 `de37bfc`이에요. PR #5로 main에 합쳤고(`fa277c9`), 릴리스 커밋 `e46c970` `[REL] 0.6.0`이 버전 줄을 바꿨어요.

![Poppang Design 5차 구현 (PopPang-DesignSystem e46c970, v0.6.0)](images/design-app-components-arch.svg)

```text
범례: + 추가   ~ 변경   - 삭제   (그대로) 바꾸지 않고 씀   지운 멤버는 [-…-]

CI · 배포 대상          ~ .github/workflows/release.yml  스킴 PopPangDesignComponents · npm 5 · Maven :components
                        ~ .github/workflows/packages.yml  :components 로컬 publish · aar · POM · .module 확인
                        + GitHub Packages · 태그 v0.6.0  + android-components · react-native-components 0.6.0, Maven 2 · npm 5 · SPM
문서 사이트             ~ ComponentInstall.astro · {button,chip}.mdx  패키지로 쓰기 4탭 + 직접 코딩 앱 3탭 · 카드마다 tabsId
                        ~ docs/registry/{ios,android,react-native}  직접 코딩 원문 = 컴포넌트 소스 · 머리 주석 두 방법
                        ~ docs/examples/{ios,react-native}  패키지 이름으로 import (Android는 그대로)
                        + docs/registry/react-native/index.ts  RN 패키지 진입점
                        ~ installation.mdx · InstallSnippet · changelog.mdx  앱 3절 4. 컴포넌트 · 패키지 8개
npm 패키지              + packages/react-native-components  tsc CJS lib · d.ts · peer 토큰 · react · react-native
                        ~ scripts/prepare-packages.mjs  패키지 5개 · 토큰 lib 타입으로 paths
                        ~ packages/{web,tailwind4-theme,react-native,react}  [REL] 버전 0.6.0 · peer ^0.6.0
Android 프로젝트        + android/components  poppang-design-android-components · api(:tokens · ui · runtime)
                        ~ android/snippets · settings.gradle.kts  :components에 기댐 · srcDir 예제만 · include(:components)
                        (그대로) android/tokens  poppang-design-android · 그대로
Swift 패키지            ~ Package.swift  + product · target PopPangDesignComponents (path docs/registry/ios)
저장소 루트 · 스크립트  ~ package-lock.json  workspace packages/react-native-components
                        ~ scripts/check-snippets.mjs  RN paths → index.ts · Swift 모듈 둘
                        ~ CHANGELOG.md · STATUS.md · README.md  0.6.0 · 패키지 메모 · MCP 6차 · 로드맵
                        ~ scripts/bump-version.mjs  PACKAGES 5 · 웹 · RN 토큰 peer
테스트                  ~ test/packages.test.mjs · bump-version.test.mjs  5개 · peer · lib require · pack 목록 · 9.9.9 RN 토큰 peer
                        ~ test/snippets.test.mjs  예제 import · 머리 주석
                        ~ docs/checks/components.check.mjs  설치 카드 둘 · 탭 −7 · 복사 +2 · 탭 id 고유
                        ~ installation.check · changelog-lib  좌표 3개 · 앱 3절 h3 · 0.6.0
생성기                  바뀌지 않음
dist                    ~ dist 8파일 · test/expected 8파일  [REL] 0.6.0 버전 줄
원천                    바뀌지 않음
분석                    바뀌지 않음

흐름: ComponentInstall.astro · {button,chip}.mdx → docs/registry/{ios,android,react-native}(?raw 직접 코딩), android/components → docs/registry/{ios,android,react-native}(srcDir), android/components → android/tokens(api), android/snippets · settings.gradle.kts → android/components(implementation), Package.swift → docs/registry/{ios,android,react-native}(path), scripts/prepare-packages.mjs → packages/react-native-components(tsc), packages/react-native-components → packages/{web,tailwind4-theme,react-native,react}(peer)
```

| 레이어 | 추가 | 변경 | 삭제 |
| --- | --- | --- | --- |
| CI · 배포 대상 | 없음 | `.github/workflows/packages.yml`, `.github/workflows/release.yml` | 없음 |
| Android 프로젝트 | `android/components/build.gradle.kts` | `android/settings.gradle.kts`, `android/snippets/build.gradle.kts` | 없음 |
| Swift 패키지 | 없음 | `Package.swift` | 없음 |
| 문서 사이트 | `docs/registry/react-native/index.ts` | `docs/registry/ios/PopPangButtonStyle.swift`, `docs/registry/ios/PopPangChip.swift`, `docs/registry/android/PopPangButton.kt`, `docs/registry/android/PopPangChip.kt`, `docs/registry/react-native/PopPangButton.tsx`, `docs/registry/react-native/PopPangChip.tsx`, `docs/examples/ios/button/preview.swift`, `docs/examples/ios/button/variants.swift`, `docs/examples/ios/button/sizes.swift`, `docs/examples/ios/button/disabled.swift`, `docs/examples/ios/chip/preview.swift`, `docs/examples/ios/chip/group.swift`, `docs/examples/react-native/button/preview.tsx`, `docs/examples/react-native/button/variants.tsx`, `docs/examples/react-native/button/sizes.tsx`, `docs/examples/react-native/button/disabled.tsx`, `docs/examples/react-native/chip/preview.tsx`, `docs/examples/react-native/chip/group.tsx`, `docs/src/components/example/ComponentInstall.astro`, `docs/content/components/button.mdx`, `docs/content/components/chip.mdx`, `docs/content/get-started/installation.mdx`, `docs/content/get-started/changelog.mdx`, `docs/src/components/install/InstallSnippet.astro` | 없음 |
| npm 패키지 | `packages/react-native-components/package.json`, `packages/react-native-components/tsconfig.json`, `packages/react-native-components/.gitignore` | `scripts/prepare-packages.mjs`, `packages/web/package.json`, `packages/tailwind4-theme/package.json`, `packages/react-native/package.json`, `packages/react/package.json`([REL] 버전) | 없음 |
| 저장소 루트 · 스크립트 | 없음 | `package-lock.json`, `scripts/check-snippets.mjs`, `CHANGELOG.md`, `STATUS.md`, `README.md`, `scripts/bump-version.mjs`, `package.json`([REL] 버전) | 없음 |
| 테스트 | 없음 | `test/packages.test.mjs`, `test/snippets.test.mjs`, `docs/checks/components.check.mjs`, `docs/checks/installation.check.mjs`, `docs/test/changelog-lib.test.ts`, `test/bump-version.test.mjs`, `test/expected/PPTokens.kt`, `test/expected/PPTokens.swift`, `test/expected/components.json`, `test/expected/poppang-components.css`, `test/expected/poppang-tailwind4-theme.css`, `test/expected/poppang-tokens.css`, `test/expected/tokens.json`, `test/expected/tokens.ts`([REL] 버전 줄) | 없음 |
| dist | 없음 | `dist/android/PPTokens.kt`, `dist/ios/PPTokens.swift`, `dist/json/components.json`, `dist/json/tokens.json`, `dist/react-native/tokens.ts`, `dist/web/poppang-components.css`, `dist/web/poppang-tailwind4-theme.css`, `dist/web/poppang-tokens.css`([REL] 버전 줄) | 없음 |
| 바뀌지 않음 | 생성기, 원천, 분석 | | |

계획 밖 변경: 없음.

### 진행 기록

- 2026-11-29: 4차(v0.5.0) 정리 뒤 사용자가 "ios, aos, react native도 라이브러리단에서 버튼같은거 제공 … 라이브러리단에서 제공하는 방식, 직접 코딩하는방식 둘다 보여주게"를 물었어요. 메인이 구성(iOS product 추가, Android · RN 패키지 분리, 설치 절 두 방식, 5차로 하고 MCP는 6차)을 추천했고, 사용자가 "승인 추천대로. 그리고 5차로 진행"이라고 했어요.
- 2026-11-29: 조사 3건을 띄웠어요: seed-design 패키지 구조(gp-research-app · sonnet), 받는 앱 3개 수용 조건(gp-research-app · sonnet), 처음 쓰는 빌드 · 배포 방식(gp-research-web · sonnet). DesignSystem 저장소는 메인이 직접 봤고, scratchpad 사본에서 SPM product 두 개 빌드와 Android components artifact 배포(POM)를 실행해 확인했어요. 조사 전후 저장소 상태는 같았어요.
- 2026-11-29: 계획(gp-plan · opus)을 받고 검토(gp-review · opus) 판정 "어긋남 6 · 애매 7 · 대조 못 함 4"를 받았어요. 검토: 어긋남 6건 중 6건 반영. D-93의 "앱 3개 충돌 0건"을 "AOS · iOS 0건, RN 확인 안 함"으로, D-115의 seed 선례 문장을 "seed와 다름"으로, D-63 · D-108의 "가리킴"을 SPM · Gradle로 좁혔고, 5단계에 `components.check` 탭 · 복사 버튼 기대값과 카드별 `tabsId`를, 6 · 7단계에 옛 문구가 남은 파일(`installation.mdx`, `CHANGELOG.md`, `README.md`, `changelog.mdx`, `test/packages.test.mjs`, `release.yml`)을, 1단계 완료 조건에 Gradle 모듈 메타데이터(`.module`) 확인을 더했어요. 애매 중 3단계 tsconfig에 `strict` · `skipLibCheck` · `target`을 넣고, "같은 이름 충돌"을 "섞지 않기를 권해요"로 낮추고, 처음 보이는 탭이 카드마다 다른 점을 R7 비고에 적고, 그림의 GitHub Packages 상자를 추가로 고쳤어요.
- 2026-11-29: 사용자가 Q1(패키지 소스 그대로) · Q2(예제 import 패키지 기준) · Q7(웹 직접 코딩 없음)에 답했어요.
- 2026-11-29: 사용자가 "일단 커밋푸시하고 승인"으로 체크리스트를 승인했어요(남은 질문 Q3 ~ Q6 추천 채택). 기능 폴더를 `01_brief/`에서 `02_process/`로 옮겼어요.
- 2026-11-29: 1단계(Android components artifact)를 했어요(`75cd543`, `feature/design-app-components` 푸시). POM과 Gradle 모듈 메타데이터 모두에서 토큰 artifact가 api(compile)로, foundation이 runtime으로 들어가는 것을 확인했어요.
- 2026-11-29: 2단계(SPM product `PopPangDesignComponents`)를 했어요(`cf894ee`, 푸시). 두 스킴 모두 빌드돼요.
- 2026-11-29: 3단계(RN 컴포넌트 npm 패키지)를 했어요(`7511b63`, 푸시). tsc가 토큰 패키지를 상대 경로로 바꾸지 않고 이름(`require("@team-poppang/poppang-design-react-native")`)으로 남기는 것을 확인했어요.
- 2026-11-29: 4단계(예제 import · 앱 코드 검사)를 했어요(`bd124e1`, 푸시). `swiftc -emit-module`로 registry SwiftUI 모듈을 만들 수 있어 확인 못 한 것 1건을 지웠어요. iOS · RN 예제에 타입 오류를 일부러 넣어 검사가 잡는 것을 봤어요.
- 2026-11-29: 5단계(문서 설치 절 두 카드)를 했어요(`6cc40a2`, 푸시). dev 서버에서 두 카드와 예제 카드의 플랫폼 탭이 함께 바뀌는 것을 봤어요.
- 2026-11-29: 6단계(설치 안내 · CHANGELOG · STATUS · README)를 했어요(`9dd4d45`, 푸시). 패키지 수는 SPM 1 · Maven 2 · npm 5로 "8개"라고 적었어요.
- 2026-11-29: 7단계(버전 · 릴리스에 컴포넌트 패키지)를 했어요(`de37bfc`, 푸시). peer 고치기를 패키지 이름 목록(웹 · RN 토큰)으로 넓혀 다음에 peer가 늘어도 한 줄로 더해요.
- 2026-11-29: 사용자가 "승인하고머지배포"라고 해서 8단계를 했어요. 이번에는 배포 전 "0.6.0 없음"을 인증을 넣고 확인했어요(4차 교훈). PR #5를 merge commit `fa277c9`로 합치고, 드라이런 뒤 실제 릴리스로 0.6.0을 배포했어요(`e46c970`, 태그 `v0.6.0`). Android 컴포넌트 · RN 컴포넌트 패키지가 처음 올라갔어요. 받는 쪽 세 가지(SPM product 빌드, Maven 최소 앱, RN tsc · Metro 번들)를 모두 통과해서, tsc CJS 결과물이 Metro에서 풀리는지 등 확인 못 한 것 4건을 지웠어요. RN 임시 프로젝트는 기본 tsconfig가 jest 타입을 요구해 `types: []`로 덮었어요(패키지 문제 아님).
- 2026-11-29: 사용자가 정리를 승인했어요. 기능 폴더를 `02_process/`에서 `03_release/`로 옮기고 릴리스 노트 `v0.6.0.md`를 썼고, 합친 브랜치 `feature/design-app-components`를 지웠어요(로컬 · 원격).

### 버전 히스토리

| 날짜 | 내용 |
| --- | --- |
| 2026-11-29 | 처음 작성. 조사 3건 · 계획 · 검토 반영, Q1 · Q2 · Q7 답 반영 |
| 2026-11-29 | 승인 반영(Q3 ~ Q6 추천 채택), 기능 폴더를 `02_process/`로 옮김 |
| 2026-11-29 | 1단계 완료(`75cd543`) |
| 2026-11-29 | 2단계 완료(`cf894ee`) |
| 2026-11-29 | 3단계 완료(`7511b63`) |
| 2026-11-29 | 4단계 완료(`bd124e1`) |
| 2026-11-29 | 5단계 완료(`6cc40a2`) |
| 2026-11-29 | 6단계 완료(`9dd4d45`) |
| 2026-11-29 | 7단계 완료(`de37bfc`) |
| 2026-11-29 | 8단계: PR #5 합침(`fa277c9`), 0.6.0 배포(`e46c970`, 태그 `v0.6.0`) · 받는 쪽 확인 |
| 2026-11-29 | 배포: v0.6.0(`e46c970`), `03_release/`로 옮김, 릴리스 노트 |
