# Poppang Design 3차: 라이브러리

- 프로젝트: design-system (PopPang-DesignSystem)
- 브랜치: PopPang-DesignSystem `feature/design-libraries` (main `3f8f819`에서 땀, PR #2로 main에 merge commit `06402f2`), 수정 `fix/bump-version-args`(PR #3, merge `b8ba1ce`), 릴리스 커밋 `7b783d2` `[REL] 0.4.0`
- 상태: 배포 (단계 8/8, `7b783d2`, 태그 `v0.4.0` · 릴리스 노트 `v0.4.0.md`) 2026-11-29
- 작성일: 2026-11-29
- 출처: 사용자 요청(2026-11-29) "다음단계 진행"(2차 정리 직후), 이전 요청(2026-11-28) "seed design처럼 poppang design을 문서로 만들고 렌더링해서보여주는거, 그리고 이를 라이브러리화하려는거야 seed design처럼 그리고 mcp화하는거지", 1차 테크 스펙 로드맵 3차 행(`design-system/01_design-system-tokens`)
- 같은 내용: `tech-spec.html` · 아티팩트 https://claude.ai/artifact/Eqg4RHr6SyTmGm8SyST27i

이미 만든 생성 파일(`dist/`)을 플랫폼 패키지 5개로 묶어 조직 안에서만 배포하는 기능이에요. 패키지는 iOS SPM `PopPangDesign`, Android Maven `com.poppang.design:poppang-design-android`, 웹 npm `@team-poppang/poppang-design-web`(CSS 변수 · tokens.json) · `@team-poppang/poppang-design-tailwind4-theme`(Tailwind v4 테마, seed 방식), React Native npm `@team-poppang/poppang-design-react-native`이에요. 다섯 패키지는 원천 버전 하나를 같이 써요. Actions의 Run workflow 버튼 한 번으로 버전을 올리고, 검사하고, 태그 `vX.Y.Z`를 단 뒤 배포해요. 문서 사이트의 설치 안내 쪽을 채우고 CHANGELOG 쪽을 더해요. 첫 배포 버전은 0.4.0이에요.

## 한눈에 보기: 목표 · 동작 · 구조 · 경계

PopPang-DesignSystem main `3f8f819`(v0.3.0) 기준이에요.

### ① 목표: 생성 파일을 패키지 5개로 묶어 0.4.0 하나로 배포해요

![① 목표: 생성 파일을 패키지 5개로 묶어 0.4.0 하나로 배포해요](images/overview-1.svg)

```text
SPM    PopPangDesign
Maven  com.poppang.design:poppang-design-android
npm    @team-poppang/poppang-design-web
npm    @team-poppang/poppang-design-tailwind4-theme
npm    @team-poppang/poppang-design-react-native
버전   0.4.0 하나 (태그 v0.4.0)
```

- 원천 버전 = 루트 `package.json` version = 패키지 5개 버전 = 태그예요(D-26 · D-64).
- iOS는 레지스트리가 없고, 태그가 곧 배포예요.

### ② 동작: Run workflow 한 번이 버전 올리기부터 배포까지 해요

![② 동작: Run workflow 한 번이 버전 올리기부터 배포까지 해요](images/overview-2.svg)

```text
Run workflow (bump=minor)
→ 버전 0.4.0 · generate · expected 버전 줄
→ test · check · packages:build · docs:build
→ 미리 검사: npm --dry-run 3 · Maven 로컬 publish
→ [REL] 0.4.0 커밋 · 태그 v0.4.0 push
→ Maven → npm 3 → 문서 재배포
```

- `dry_run`을 켜면 push와 배포 없이 검사까지만 해요.
- 같은 버전은 다시 배포할 수 없어서, 실패하기 쉬운 Maven을 npm보다 먼저 올려요(D-73).

### ③ 구조: dist가 정본이고 패키지는 dist를 가리키거나 복사해요

![③ 구조: dist가 정본이고 패키지는 dist를 가리키거나 복사해요](images/overview-3.svg)

```text
dist/ios/PPTokens.swift      ← Package.swift path
dist/android/PPTokens.kt     ← android/ srcDir
dist/web CSS · tokens.json  → packages/web (복사)
dist/web tailwind4 theme    → packages/tailwind4-theme (복사)
dist/react-native/tokens.ts  → packages/react-native (tsc)
생성 파일 5개 → 6개 (+ poppang-tailwind4-theme.css)
```

- 생성기 · `npm run check` · 2차 문서 사이트는 dist를 그대로 써요.
- `packages/*`의 복사본과 `lib/`은 git에 넣지 않아요(D-63).

### ④ 경계: 조직 안에서만 배포하고 앱에는 넣지 않아요

![④ 경계: 조직 안에서만 배포하고 앱에는 넣지 않아요](images/overview-4.svg)

```text
GitHub Packages · git 태그만 (npmjs · Maven Central ×)
받는 쪽 토큰 read:packages classic PAT
앱 4개 적용 × (D-15 · D-20)
글꼴 파일 ×
같은 버전 재배포 × → 다음 patch
```

- 설치 방법은 문서 설치 안내 쪽에만 적어요. 앱 저장소는 고치지 않아요.
- team-PopPang은 Free 요금제라 Actions는 월 포함 금액 $12 안에서 써요(macOS는 Linux 단가의 약 10배).

## 요약

PopPang-DesignSystem 저장소에 패키지 5개의 빌드 설정과 릴리스 워크플로를 더하고, 첫 버전 0.4.0을 조직 안에 배포해요. 지금은 기획 단계이고 코드는 바꾸지 않았어요.

### 범위

- 한다
  - 루트 `Package.swift`(타깃 소스 `dist/ios/PPTokens.swift`)로 SPM 제품 `PopPangDesign`을 만들어요(D-55 · D-56).
  - `android/` Gradle 프로젝트가 `dist/android/PPTokens.kt`를 AAR로 빌드해 Maven에 배포해요. 생성 Kotlin을 처음 컴파일해요(D-59 · D-60).
  - 생성기에 seed `@seed-design/tailwind4-theme`과 같은 형식의 Tailwind v4 `@theme` 파일을 더해요. dist 파일이 6개가 돼요(D-77).
  - npm 패키지 3개(웹 CSS · Tailwind 테마 · RN)를 `packages/*` workspaces로 만들어요(D-61 · D-63 · D-65 · D-77).
  - 네 패키지가 원천 버전 하나를 같이 쓰고, 어긋나면 검사가 실패해요(D-64).
  - push · PR 검사 워크플로 `packages.yml`과 Run workflow 릴리스 워크플로 `release.yml`을 둬요(D-66 · D-67 · D-76).
  - 설치 안내 쪽(한 쪽, 플랫폼 4절)을 채우고 CHANGELOG 쪽을 더해요(D-70 · D-75).
  - README · STATUS를 갱신하고, 사용자 확인 뒤 0.4.0을 배포해 앱 밖 임시 프로젝트로 받아지는지 확인해요.
- 안 한다
  - 앱 4개(PopPang-iOS · AOS · FE · RN)에 패키지를 넣는 일(D-15 · D-20)
  - 공개 레지스트리(npmjs · Maven Central · CocoaPods · Swift Package Registry) 배포(D-26)
  - 4차 llms · MCP · Skill, 5차 이후 컴포넌트(D-21)
  - 글꼴 파일 등록과 앱의 `R.font` 매핑(D-69)
  - 원천 `tokens/` 값 변경, 기존 생성기 5개의 출력 변경
- 정하지 않은 것
  - 앱이 패키지를 실제로 도입할 때 받는 쪽 CI 인증(iOS CI, FE Docker). 설치 쪽에는 "받는 쪽에서 설정"이라고만 적어요.
  - 글꼴 재배포 라이선스(1차에서 이어짐)

1차 로드맵 3차 행에서 가져온 것과 바꾼 것이에요.

| 로드맵 항목 | 3차 계획 | 이유 |
| --- | --- | --- |
| iOS SPM(루트 `Package.swift`, git 태그) | 그대로 | D-26 |
| Android GitHub Packages Maven | 그대로, group `com.poppang.design` | D-59 |
| 웹 npm(CSS 변수 · Tailwind v4 `@theme` · tokens.json) | seed처럼 웹 CSS 패키지와 Tailwind 테마 패키지로 나눠요 | D-61 · D-77 |
| React Native npm | 그대로, 빌드한 `.js` · `.d.ts` | D-65 |
| 원천 version 하나로 릴리스(seed `release-publish.yml`을 lockstep으로 줄임) | 같은 조직 Nativepiece `release.yml`(Run workflow · lockstep)을 따라요 | 같은 조직 선례이고 사용자가 Run workflow를 골랐어요(D-66) |
| 문서 설치 안내 4쪽 | 한 쪽에 플랫폼 4절 | 2차가 쪽 목록을 meta.json에 한 번 정했어요(D-75) |
| CHANGELOG 쪽 | 그대로 | D-70 |
| 생성 Swift · Kotlin 컴파일 확인 | Swift는 `xcodebuild`, Kotlin은 Android 빌드 | 1차 확인 못 한 것 |

### 남은 결정

없음. 2026-11-29 승인 때 Q5 ~ Q12의 추천을 채택했어요.

### 확인 못 한 것

| 무엇 | 왜 못 했나 | 영향 받는 곳 | 확인할 방법 |
| --- | --- | --- | --- |
| 받는 앱 CI(iOS GitHub Actions · FE Docker)에서 비공개 패키지를 받는 인증 | 로컬은 gh 로그인 · Xcode 계정으로 받았고, 앱 CI는 앱 적용 범위 밖이에요 | R1, R12 | 앱이 도입할 때 |
| FE `@theme inline`과 우리 `@theme`이 한 CSS에 함께 있을 때 우선순위(`--radius-card` 이름이 같음) | 임시 프로젝트는 우리 테마만 빌드했어요 | D-77 | FE 도입 때(범위 밖) |
| GitHub Packages npm의 같은 버전 재배포 정책 | npmjs 정책만 확인했고, Maven 409는 사용자 보고예요 | R11 | 재배포는 시도하지 않고 실패하면 다음 patch로 가요 |
| Metro 0.84.4의 node_modules `.ts` 변환과 `exports` 처리 | 공식 근거가 없어요 | Q8, D-65 | `.js` + `.d.ts`로 피해요. RN 도입 때(범위 밖) |
| FE Dockerfile · CI에서 scope 패키지를 받는 법, FE `AGENTS.md:14` "범용 디자인 시스템" 금지가 외부 패키지에도 적용되는지 | 앱 적용은 범위 밖이고 해석이 둘이에요 | R12 웹 절 | FE 담당자 |
| S-CoreDream · Pretendard 재배포 라이선스 | 1차에서 이어져요 | Q10, D-69 | 라이선스 원문 |
| RN 호스트 앱의 S-CoreDream 등록 여부 | RN 조사에서 확인 못 했어요 | R15 | RN 담당자 |
| Actions 분 환산(Linux 약 2,000분 · macOS 약 190분) | 문서에 없는 계산이에요(문서는 포함 금액 $12) | Q9, D-67 | 조직 Billing 사용량 |
| GitHub Packages 저장 한도 500 MB 공유 사용량 | 조사하지 않았어요 | R11 | 조직 설정의 Billing |

## 개념 정리

| 개념 | 한 줄 뜻 | 이 기능에서 왜 필요한가 | 자세한 곳 |
| --- | --- | --- | --- |
| SPM 패키지 · 제품 · 타깃 | 저장소 루트 `Package.swift` 하나가 패키지예요. 제품 `PopPangDesign` → 타깃 소스 `dist/ios/PPTokens.swift` | iOS 받는 쪽이 `.external(name: "PopPangDesign")`으로 붙이는 이름이에요 | 근거 6 SPM(a), 근거 2 |
| git 태그 = SPM 버전 | `v0.4.0`. 받는 쪽은 저장소 전체를 clone하고 git이 추적하는 파일만 받아요 | SPM에는 레지스트리 배포가 없고 태그가 곧 배포예요 | 근거 6 SPM(a)(b) |
| GitHub Packages 저장소 연결 | npm은 `repository` URL로, Maven은 URL `OWNER/REPOSITORY`로 PopPang-DesignSystem에 묶여요. 가시성과 권한은 저장소를 따라요 | 받는 쪽에 저장소 읽기 권한과 토큰이 필요한 이유예요 | 근거 6 |
| 받는 쪽 토큰 | `read:packages` classic PAT. npm은 `.npmrc` `_authToken`, Maven은 `gpr.user` · `gpr.key`, SPM은 git 인증 | 설치 쪽 내용이에요 | 근거 5 `.npmrc:3-4`, 근거 3 `settings.gradle.kts:23-27` |
| 배포 토큰 | 워크플로 `GITHUB_TOKEN` + `permissions: packages: write` | 릴리스 워크플로가 배포할 때 써요 | 근거 1 Nativepiece, 근거 6 |
| Gradle 저장소 content 필터 | `content { includeGroupByRegex(...) }`는 그 저장소를 어떤 group에 쓸지 정해요 | AOS가 `com.poppang.design`을 어느 저장소에서 찾을지가 여기서 정해져요 | 근거 3 `settings.gradle.kts:35` |
| lockstep 버전 | 루트 version = 웹 · RN 패키지 version = Maven version = 태그 | 앱 셋의 토큰 버전이 같아야 통일을 확인할 수 있어요(D-26) | 근거 1 Nativepiece |
| 같은 버전 재배포 불가 | npm(npmjs 정책)과 Maven(409 보고)은 같은 버전을 다시 올리지 못해요 | 배포 중간에 실패하면 다음 patch로 가요 | 근거 6 |
| Run workflow(`workflow_dispatch`) | Actions 화면 버튼이나 `gh workflow run`으로 입력(bump, dry_run)을 받아 실행해요 | 사용자가 고른 릴리스 시작 방법이에요(D-66) | 근거 1 Nativepiece `release.yml:5-29` |
| Tailwind `@theme` | `--color-*` · `--radius-*` · `--font-*` 이름 공간이에요. seed는 토큰 경로를 접두 없이 써서 `--color-fg-brand: var(--seed-color-fg-brand)` → `text-fg-brand`예요 | Tailwind 테마 패키지의 형식이에요(D-77) | 근거 6, 근거 4 `globals.css:18-35` |
| Gradle wrapper | 저장소에 `gradlew`와 `gradle/wrapper/*`(8.13)를 둬요 | 로컬과 CI에 전역 gradle이 없어요 | 근거 1, 근거 3 |
| AGP 배포 변형 | `android { publishing { singleVariant("release") { withSourcesJar() } } }` + `from(components["release"])` | AAR publication을 만들어요(AGP 7.1+) | 근거 6 |
| 묶음 미리보기 | `npm pack --dry-run --json`으로 실제 들어갈 파일 목록을 봐요 | 산출물이 빠지는 일을 배포 전에 막아요(RN 1.3.0 선례) | 근거 5 |

## 요구사항과 동작

| 번호 | 조건 | 결과 | 예외 · 비고 | 결정 |
| --- | --- | --- | --- | --- |
| R1 | iOS 개발자가 Xcode나 Tuist에 `https://github.com/team-PopPang/PopPang-DesignSystem`을 `exact: "0.4.0"`으로 더해요 | 제품 `PopPangDesign`이 생기고, `import PopPangDesign` 뒤 `PPTokens.Palette.mainOrange`를 써요 | 비공개 저장소라 받는 쪽에 git 인증이 필요해요. 태그 v0.1.0~v0.3.0에는 `Package.swift`가 없어서 범위 지정 대신 `exact`로 안내해요 | D-55, D-57 |
| R2 | 저장소 루트 `Package.swift` | 타깃 `PopPangDesign`의 소스는 `dist/ios/PPTokens.swift` 하나이고 복사하지 않아요. tools 6.0, Swift 5 언어 모드, `.iOS(.v17)` | `path:` 동작은 1단계 빌드로 확인해요 | D-56, D-58 |
| R3 | `android/` Gradle 프로젝트를 빌드해요 | `dist/android/PPTokens.kt`를 srcDir로 컴파일한 AAR이 나와요 | 생성 Kotlin의 첫 컴파일 확인이에요. 로컬은 `ANDROID_HOME`을 따로 줘요 | D-60 |
| R4 | Maven 배포 | `com.poppang.design:poppang-design-android:<버전>`이 `https://maven.pkg.github.com/team-poppang/PopPang-DesignSystem`에 올라가요. 버전은 루트 `package.json`에서 읽어요 | 받는 쪽은 저장소 블록을 하나 더 두고 `includeGroup("com.poppang.design")`로 거르는 방법을 안내해요 | D-59, D-64 |
| R5 | `npm run generate` | dist 파일이 6개가 되고 `dist/web/poppang-tailwind4-theme.css`가 생겨요. `@theme` 안에 토큰 경로 이름 그대로 `--color-role-<이름>: var(--pp-color-role-<이름>)` · `--radius-card: var(--pp-radius-card)` · `--font-family-base: var(--pp-font-family-base)`를 써요 | 웹 세트 14개만 다뤄요. `npm run check`가 6개를 모두 비교해요 | D-77 |
| R6 | 웹 npm 패키지 | `@team-poppang/poppang-design-web`에 `poppang-tokens.css` · `tokens.json`이 들어가요 | `exports` 없이 파일 경로로 import해요 | D-61, D-63 |
| R7 | RN npm 패키지 | `@team-poppang/poppang-design-react-native`에 `lib/tokens.js`(CommonJS)와 `lib/tokens.d.ts`가 들어가요. `import { ppTokens } from '@team-poppang/poppang-design-react-native'` | `.ts` 소스는 싣지 않아요 | D-61, D-65 |
| R8 | 버전 | 루트 `package.json` version = `packages/*/package.json` version = Maven version = 태그 `v<버전>`이에요. 다르면 `npm test`와 릴리스 워크플로가 실패해요 | Swift는 태그가 곧 버전이에요 | D-26, D-64 |
| R20 | Tailwind 테마 npm 패키지 | `@team-poppang/poppang-design-tailwind4-theme`에 `index.css`(= `dist/web/poppang-tailwind4-theme.css`)가 들어가고 `main` · `exports["."]`가 `index.css`예요. 받는 쪽은 `poppang-tokens.css`를 먼저 불러온 뒤 CSS에 `@import "tailwindcss"; @import "@team-poppang/poppang-design-tailwind4-theme";`을 쓰고 `bg-role-brand` · `rounded-card`를 써요 | seed처럼 `@team-poppang/poppang-design-web`과 `tailwindcss` 4를 `peerDependencies`로 두고 웹 패키지는 선택적이에요 | D-77 |
| R9 | `npm run packages:build`(만들 명령)와 `npm pack --dry-run --json` | 패키지마다 정해진 파일이 모두 있어야 통과해요. 테스트는 임시 폴더에 직접 만들어 봐서 빌드 순서에 기대지 않아요 | RN에서 `.gitignore` 때문에 산출물이 빠진 선례가 있어요 | D-63 |
| R10 | push · PR | `packages.yml` verify job(ubuntu)이 npm ci → test → check → packages:build → Android 로컬 publish를 해요 | `docs.yml`은 그대로 돌아요 | D-67, D-76 |
| R11 | Actions에서 `release.yml`을 Run workflow(입력 bump: patch · minor · major · custom, version, dry_run) | main에서만 돌아요. 버전 올리기(R19) → test · check · packages:build · docs:build · docs:check → macOS Swift 빌드 → 미리 검사(npm `--dry-run` 3개 · Maven 로컬 publish) → `[REL] X.Y.Z` 커밋 · 태그 `vX.Y.Z` push → Maven → npm 3개 → `docs.yml` 실행 | `dry_run`이면 미리 검사까지만 하고 push · 배포하지 않아요. 배포 중간에 실패하면 같은 버전을 다시 올릴 수 없어서 다음 patch로 가요 | D-66, D-67, D-72, D-73, D-74 |
| R12 | 설치 안내 쪽 | 플랫폼 4절마다 좌표, 인증(`read:packages` classic PAT, `.npmrc`, `gpr.*`, Xcode GitHub 계정), import 예를 둬요. 버전은 tokens.json의 `sourceVersion`에서 넣어요 | MDX에 hex · px를 쓰지 않아요(2차 content-literals 검사) | D-68, D-75 |
| R13 | CHANGELOG 쪽 | 루트 `CHANGELOG.md`(0.1.0~0.4.0)를 빌드 때 읽어 `get-started/changelog` 쪽에 보여요 | | D-70 |
| R14 | README · STATUS | STATUS의 패키지 4행이 ready이고 메모에 좌표가 있어요. README에 로드맵 3차 상태, 패키지 명령, 릴리스 방법이 있어요 | `docs-tables` 테스트가 그대로 통과해요 | D-71 |
| R15 | 글꼴 | 패키지에 글꼴 파일을 넣지 않아요. 설치 쪽에 "S-CoreDream · Pretendard는 앱이 계속 가짐"을 적어요 | Kotlin 굵기 문자열 `scdreamN`을 `R.font`로 잇는 일은 앱 몫이에요 | D-69 |
| R16 | 첫 배포(사용자 확인 뒤) | 릴리스 run으로 0.4.0이 패키지 5개(git 태그 · npm 3 · Maven 1)로 나가고, 앱 밖 임시 프로젝트로 받아지는지 확인해요 | 앱 적용은 아니에요 | D-71 |
| R17 | 기존 검사 | `npm test` · `npm run check` · `docs:build` · `docs:check`가 계속 통과해요 | `rules-status.check.mjs`의 설치 쪽 "3차" 문구 검사는 7단계에서 옮겨요 | |
| R18 | 범위 밖 | 앱 4개 적용, 공개 레지스트리, 4차 MCP, 컴포넌트, 글꼴 등록 | 단계 없음 | D-15, D-20, D-26 |
| R19 | `node scripts/bump-version.mjs <patch\|minor\|major\|X.Y.Z>`(만들 스크립트) | 루트 · `packages/web` · `packages/tailwind4-theme` · `packages/react-native` version과 lock, Tailwind 테마의 웹 패키지 peer 범위(`^X.Y.Z`)를 같은 값으로 바꾸고, `npm run generate`를 돌리고, `test/expected/` 6파일의 버전 줄을 고쳐요 | `CHANGELOG.md`에 `## X.Y.Z` 절이 없으면 아무것도 바꾸지 않고 종료 코드 1이에요. `docs/package.json`은 건드리지 않아요 | D-64, D-66 |

## 구현 설계

![Poppang Design 3차 라이브러리 아키텍처 (안)](images/design-libraries-arch-plan.svg)

```text
범례 (안): + 추가   ~ 변경   - 삭제   (그대로) 바꾸지 않고 씀   지운 멤버는 [-…-]

CI · 배포 대상          + .github/workflows/release.yml  Run workflow: 버전 올리기 → 검사 → 커밋 · 태그 → Maven → npm (6단계)
                        + .github/workflows/packages.yml  push · PR: test · check · packages:build · Android 빌드 (5단계)
                        ~ .github/workflows/docs.yml  workflow_dispatch 한 줄 (6단계)
                        + GitHub Packages (Maven 1 · npm 3)  PopPang-DesignSystem에 연결 · 첫 배포 0.4.0 (8단계)
문서 사이트             ~ installation.mdx · meta.json  플랫폼 4절 · changelog 한 줄 (7단계)
                        + InstallSnippet.astro  sourceVersion()으로 버전 넣음
                        + changelog.mdx · docs/lib/changelog.ts  CHANGELOG.md를 빌드 때 읽음
                        (그대로) docs/lib/tokens.ts  sourceVersion() 그대로 씀
Swift 패키지            + Package.swift  PopPangDesign · path dist/ios · iOS 17 (1단계)
Android 프로젝트        + android/ (Gradle 8.13 wrapper)  tokens 모듈 · srcDir dist/android (2단계) · com.poppang.design:poppang-design-android
npm 패키지              + packages/web  @team-poppang/poppang-design-web · poppang-tokens.css · tokens.json (4단계)
                        + packages/tailwind4-theme  @team-poppang/poppang-design-tailwind4-theme · index.css · peer web(선택) · tailwindcss 4
                        + packages/react-native  @team-poppang/poppang-design-react-native · lib/tokens.js · tokens.d.ts
                        + scripts/prepare-packages.mjs  dist 복사 · tsc 컴파일 · --out 임시 폴더
저장소 루트 · 스크립트  + scripts/bump-version.mjs  버전 4곳 · generate · expected 버전 줄 · CHANGELOG 확인 (6단계)
                        ~ package.json · package-lock.json  workspaces packages/* · packages:build (4단계)
                        + CHANGELOG.md  0.1.0 ~ 0.4.0 (7단계)
                        ~ README.md · STATUS.md · .gitignore  패키지 4행 · 좌표 (8단계) · .build · .swiftpm (1단계)
테스트                  + test/packages.test.mjs · bump-version.test.mjs  버전 같음 · npm pack 목록 · 버전 올리기 (4 · 6단계)
                        + test/generator-tailwind.test.mjs  expected/poppang-tailwind4-theme.css 대조 (3단계)
                        ~ docs/checks/installation · rules-status.check  설치 쪽 좌표 · 버전 (7단계)
생성기                  ~ scripts/generate.mjs  파일 6개 (3단계)
                        + src/generators/tailwind.mjs  웹 세트 → @theme (seed tailwind4-theme 형식)
dist                    + dist/web/poppang-tailwind4-theme.css  @theme · --color-role-* → var(--pp-color-role-*)
                        (그대로) dist/ios/PPTokens.swift  SPM 타깃 소스
                        (그대로) dist/android/PPTokens.kt  srcDir로 컴파일
                        (그대로) dist/react-native · web · json  tsc 입력 · 웹 패키지로 복사
원천                    바뀌지 않음

흐름: .github/workflows/release.yml → scripts/bump-version.mjs(버전 올리기), .github/workflows/release.yml → GitHub Packages (Maven 1 · npm 3)(gradle · npm publish), .github/workflows/release.yml → .github/workflows/docs.yml(gh workflow run), installation.mdx · meta.json → InstallSnippet.astro(import), InstallSnippet.astro → docs/lib/tokens.ts(sourceVersion()), changelog.mdx · docs/lib/changelog.ts → CHANGELOG.md(?raw), Package.swift → dist/ios/PPTokens.swift(path), android/ (Gradle 8.13 wrapper) → dist/android/PPTokens.kt(srcDir), scripts/prepare-packages.mjs → packages/web(채움), scripts/prepare-packages.mjs → packages/react-native(채움), scripts/prepare-packages.mjs → dist/react-native · web · json(읽음), scripts/bump-version.mjs → scripts/generate.mjs(generate), scripts/generate.mjs → src/generators/tailwind.mjs(호출), src/generators/tailwind.mjs → dist/web/poppang-tailwind4-theme.css(씀), scripts/prepare-packages.mjs → packages/tailwind4-theme(채움)
```

| 레이어 | 추가 | 변경 | 그대로 씀 |
| --- | --- | --- | --- |
| CI · 배포 대상 | `.github/workflows/packages.yml`, `.github/workflows/release.yml`, GitHub Packages npm 3개 · Maven 1개 | `.github/workflows/docs.yml`(`workflow_dispatch:` 한 줄) | `docs.yml`의 job(D-44, `3f8f819`) |
| 문서 사이트 | `docs/src/components/install/InstallSnippet.astro`, `docs/content/get-started/changelog.mdx`, `docs/lib/changelog.ts` | `docs/content/get-started/installation.mdx`, `docs/content/meta.json`(changelog 한 줄) | `docs/lib/tokens.ts` `sourceVersion()`, 셸 · 다른 MDX |
| Swift 패키지 | 루트 `Package.swift` | 없음 | 없음 |
| Android 프로젝트 | `android/`(settings · build · `gradle.properties` · wrapper · `tokens/build.gradle.kts` · `.gitignore`) | 없음 | 없음 |
| npm 패키지 | `packages/web/`, `packages/tailwind4-theme/`, `packages/react-native/`(package.json · tsconfig · `.gitignore`), `scripts/prepare-packages.mjs` | 없음 | 없음 |
| 저장소 루트 · 스크립트 | `scripts/bump-version.mjs`, `CHANGELOG.md` | `package.json`(workspaces `["docs", "packages/*"]`, `packages:build`), `package-lock.json`, `.gitignore`(`.build/` · `.swiftpm/`), `README.md`, `STATUS.md` | `.nvmrc` 24 |
| 테스트 | `test/packages.test.mjs`, `test/bump-version.test.mjs`, `test/generator-tailwind.test.mjs`, `test/expected/poppang-tailwind4-theme.css`, `docs/test/changelog-lib.test.ts`, `docs/checks/installation.check.mjs` | `test/generate.test.mjs`(파일 6개), `docs/checks/rules-status.check.mjs`(설치 쪽 검사 옮김) | `test/helpers/rn-eval.mjs`, `test/docs-tables.test.mjs` |
| 생성기 | `src/generators/tailwind.mjs` | `scripts/generate.mjs`(files 6개), `scripts/check.mjs`(주석) | `src/generators/{swift,kotlin,react-native,css,json}.mjs` |
| dist | `dist/web/poppang-tailwind4-theme.css` | 없음(버전 줄은 릴리스 커밋이 바꿔요) | 생성 파일 5개 |
| 원천 | 없음 | 없음 | `tokens/app`, `tokens/web` |

릴리스 워크플로 `release.yml`의 순서예요(D-66 · D-73 · D-74).

```text
on: workflow_dispatch (bump, version, dry_run)   permissions: contents · packages · actions write   concurrency: release
job swift (macos-latest):  main 아니면 실패 → xcodebuild -scheme PopPangDesign build
job release (ubuntu, needs swift):
  1. checkout(fetch-depth 0) · setup-node(.nvmrc, npm.pkg.github.com, @team-poppang) · setup-java 17 · npm ci
  2. node scripts/bump-version.mjs <bump|version>     ← CHANGELOG ## X.Y.Z 없으면 실패
  3. npm test · npm run check · npm run packages:build · npm run docs:build · npm run docs:check
  4. 미리 검사: npm publish --dry-run (web · tailwind4-theme · react-native) · gradlew publishToLocal
  5. dry_run이면 여기서 끝
  6. git commit "[REL] X.Y.Z" · git tag vX.Y.Z · git push origin HEAD:main · git push origin vX.Y.Z
  7. gradlew publish (GITHUB_TOKEN)          ← 거절되면 멈춤, npm은 아직 안 나감
  8. npm publish -w packages/web · -w packages/tailwind4-theme · -w packages/react-native (NODE_AUTH_TOKEN=GITHUB_TOKEN)
  9. gh workflow run docs.yml --ref main     ← GITHUB_TOKEN push는 docs.yml을 깨우지 않아서
```

- git 태그는 지울 수 있지만 레지스트리 버전은 다시 쓸 수 없어서, git push를 레지스트리 배포보다 먼저 해요. Maven이 거절되면 태그를 지우고 다시 돌릴 수 있어요.
- 버전 원천은 루트 `package.json` version 하나예요. Gradle은 그 값을 읽고, `packages/*`는 같은 값을 들고 테스트가 같은지 봐요(D-64).

## 결정과 질문

### 결정

1 · 2차에서 이어지는 결정은 그 차수 번호 그대로 두고 다시 열지 않아요. 3차 결정은 D-55부터예요.

| 번호 | 결정 | 이유 | 정한 사람 · 날짜 | 반영한 곳 |
| --- | --- | --- | --- | --- |
| D-1 | (1차에서 이어짐) SDUI Spec과 별개 | 1차 | 사용자 · 2026-11-28 | 범위 |
| D-2 | (1차에서 이어짐) 저장소 PopPang-DesignSystem(team-PopPang, 비공개) | 1차 | 사용자 · 2026-11-28 | R1, R4 |
| D-14 | (1차에서 이어짐) iOS · AOS · RN은 iOS 기준 통일, 웹은 다를 수 있음 | 1차 | 사용자 · 2026-11-28 | 범위 |
| D-15 | (1차에서 이어짐) 앱 내부 아키텍처는 다루지 않고 앱에 적용하는 일은 범위 밖 | 1차 | 사용자 · 2026-11-28 | R18 |
| D-16 | (1차에서 이어짐) 중심은 문서 사이트 · 라이브러리 · MCP | 1차 | 사용자 · 2026-11-28 | 범위 |
| D-20 | (1차에서 이어짐) 웹 앱에 생성 CSS를 넣는 일은 범위 밖, 웹 소비는 3차 npm과 설치 안내 | 1차 | 사용자 · 2026-11-28 | R6, R12, R18 |
| D-21 | (1차에서 이어짐) 로드맵: 3차 라이브러리, 4차 llms · MCP · Skill, 5차 이후 컴포넌트, 차수마다 테크 스펙 | 1차 | 사용자 · 2026-11-28 | 범위 |
| D-22 | (1차에서 이어짐) Swift · Kotlin 생성물은 앱 코드에 기대지 않고, Kotlin 패키지는 `com.poppang.design.tokens`. Maven group은 3차에 정함 | 1차 | 사용자 · 2026-11-28 | D-59 |
| D-23 | (1차에서 이어짐) 문서 사이트와 MCP는 `dist/json/tokens.json`을 공통 데이터로 씀 | 1차 | 사용자 · 2026-11-28 | R6 |
| D-24 | (1차에서 이어짐) 한 저장소에 원천 · 생성기 · 플랫폼 패키지 · 문서 사이트 · MCP | 1차 | 사용자 · 2026-11-28 | 구현 설계 |
| D-26 | (1차에서 이어짐) iOS SPM(이 저장소 git 태그), Android GitHub Packages Maven, 웹 · MCP GitHub Packages npm, 조직 안에서만 배포, 원천 version 하나를 같이 씀 | 1차 | 사용자 · 2026-11-28 | 범위, R8 |
| D-27 | (1차에서 이어짐) 4차 MCP 데이터는 패키지에 넣음 | 1차 | 사용자 · 2026-11-28 | 범위 |
| D-29 | (1차에서 이어짐) 앱 세트와 웹 세트는 따로, 항목마다 지원 플랫폼을 따로 가짐 | 1차 | 사용자 · 2026-11-28 | R6, R7 |
| D-30 | (1차에서 이어짐) 값은 AI 코드 분석 후보 표에서 사람이 고른 것만 원천 · 문서에 더함 | 1차 | 사용자 · 2026-11-28 | 범위 |
| D-31 | (1차에서 이어짐) React Native는 iOS · AOS 다음 플랫폼 | 1차 | 사용자 · 2026-11-29 | R7 |
| D-32 | (1차에서 이어짐) React Native는 앱 세트를 쓰고 `dist/react-native/tokens.ts` | 1차 | 사용자 · 2026-11-29 | R7 |
| D-33 | (2차에서 이어짐) 루트 npm workspaces, 패키지는 하위 폴더 workspace | 2차 | 사용자 · 2026-11-29 | D-63 |
| D-36 | 대체됨: 지금은 이 저장소의 Pages로 게시해요(2차 테크 스펙의 2026-12-20 결정). (2차에서 이어짐: 문서 사이트는 공개 저장소 team-PopPang/poppang-design의 Pages, 소스는 비공개) | 2차 | 사용자 · 2026-11-29 | R12, D-74 |
| D-42 | (2차에서 이어짐) 글꼴 파일은 문서 사이트에 넣지 않음 | 2차 | 사용자 · 2026-11-29 | D-69 |
| D-44 | (2차에서 이어짐) `docs.yml`: push · PR 검사 · 빌드, main push 배포 | 2차 | 사용자 · 2026-11-29 | D-74, D-76 |
| D-46 | (2차에서 이어짐) 순수 함수 테스트는 `docs/test`, 빌드 결과 검사는 `docs/checks` | 2차 | 사용자 · 2026-11-29 | 7단계 |
| D-53 | (2차에서 이어짐) 쪽 주소 끝 `/`, MDX 상대 링크 끝 `/` | 2차 | 사용자 · 2026-11-29 | 7단계 |
| D-55 | SPM 패키지 · 제품 · 타깃 이름은 모두 `PopPangDesign`, 타입 이름은 `PPTokens` 그대로예요. 받는 앱 DSKit의 `PPColor`는 건드리지 않아요 | A `PopPangDesign`: `PopPangListKit` · `PopPang-*`와 표기가 같아요 / B `PoppangDesign`: 사이트 이름과 같지만 iOS 선례와 달라요 / C 모듈 `PPTokens`: 안의 타입 이름과 겹쳐요. DSKit은 `PPColor`, 우리는 `PPTokens.Palette`라 지금은 겹치지 않아요 | 사용자 · 2026-11-29 (Q2) | R1, R2 |
| D-56 | `Package.swift`는 저장소 루트에 두고 타깃 `path: "dist/ios"`로 생성 파일을 바로 가리켜요 | A `path` 지정: 생성기 · check · 테스트가 그대로예요 / B 생성기가 `Sources/PopPangDesign/`에 쓰게 바꿈: dist 경로 · 테스트 · 문서가 바뀌어요 / C 별도 저장소: D-26 "이 저장소 git 태그"와 어긋나요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q5) | R2 |
| D-57 | 태그 형식은 지금처럼 `vX.Y.Z`예요 | A `v` 유지: v0.1.0~v0.3.0과 이어지고 SwiftPM이 인식한다는 포럼 답이 있어요 / B 0.4.0부터 접두 없음: 같은 조직 SPM 배포(Nativepiece `publish-ios.ts:262`, PopPang-RN 1.3.0 이후)와 Apple 예시와 같지만 태그 이력이 섞여요 / C 같은 커밋에 둘 다: `v1.0.0`과 `1.0.0`이 어긋나면 충돌해요 | 사용자 · 2026-11-29 (Q1) | R1, R11 |
| D-58 | `swift-tools-version: 6.0`, `swiftLanguageModes: [.v5]`, `platforms: [.iOS(.v17)]`이에요 | A 6.0 + Swift 5 모드: 받는 앱 tools 버전(`Tuist/Package.swift:1`)과 같아요 / B Swift 6 모드: static `Color`가 동시성 검사를 통과하는지 확인 못 했어요. 최소 iOS는 받는 앱(`Project.swift:16` `.iOS("17.0")`)과 같게 17이에요(13도 typecheck는 통과) | 사용자 · 2026-11-29 (승인 때 추천 채택, Q5) | R2 |
| D-59 | Maven 좌표는 `com.poppang.design:poppang-design-android`, 배포 URL은 `https://maven.pkg.github.com/team-poppang/PopPang-DesignSystem`(소유자 소문자)이에요 | A group `com.poppang.design`: Kotlin 패키지 앞부분(D-22)이고 RN group `com.poppang`과 갈라져 받는 쪽이 저장소를 나눌 수 있어요 / B `com.poppang`: RN과 같아 나눌 수 없어요 / C artifact `tokens`: 5차 컴포넌트가 들어오기엔 이름이 좁아요. URL 소유자는 GitHub 문서대로 소문자로 쓰고 대문자 동작은 8단계에서 봐요 | 사용자 · 2026-11-29 (Q2, 좌표) | R4 |
| D-60 | Android 빌드 설정은 AGP 8.13.2, Gradle 8.13(wrapper는 PopPang-AOS에서 복사), Kotlin 2.3.0, compileSdk 36, minSdk 28, Java 11, compose `ui-graphics` · `ui-unit`(BOM 2025.12.01)이에요 | A 받는 앱과 같은 버전: 받는 쪽이 올릴 일이 없어요 / B 최신(BOM 2026.09.00 등): 받는 앱보다 높으면 받는 쪽이 올려야 해요. compileSdk 36은 받는 앱 37 이하이고 로컬 android-36이 있어요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q6) | R3 |
| D-61 | npm 패키지는 `@team-poppang/poppang-design-web`, `@team-poppang/poppang-design-react-native` 두 개예요 | A 두 개: Nativepiece `@team-poppang/nativepiece-<부분>` 꼴이고 RN이 CSS를 받지 않아요 / B 하나 + 하위 경로: Metro 0.84.4의 exports 처리를 확인 못 했어요 / C seed처럼 셋: 패키지 수만 늘어요 | 사용자 · 2026-11-29 (Q2) | R6, R7 |
| D-62 | 대체됨: D-77. (승인 때 안: 생성기가 `dist/web/poppang-tailwind-theme.css`를 만들어요. `@theme inline`이고 `--color-pp-<역할>` · `--font-pp-base` · `--radius-pp-card`가 `var(--pp-*)`를 가리켜요) | A 넣음 + `pp-` 접두: FE의 `--color-brand`와 겹치지 않고 값은 `--pp-*` 한 곳이에요 / B 접두 없음: FE `ink` · `page` · `open`과 이름이 달라 원천에 없는 이름표가 필요해요 / C 넣지 않음: 1차 로드맵 항목이 빠져요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q7) | R5, R6 |
| D-63 | npm 패키지는 `packages/web` · `packages/react-native` workspaces예요. `scripts/prepare-packages.mjs`가 dist를 복사하거나 컴파일하고(`--out`으로 임시 폴더도 받음), 복사본과 `lib/`은 git에 넣지 않아요. `exports` 없이 `files`만 둬요 | A workspaces + 복사: D-33을 따르고 dist가 정본이에요 / B 생성기가 `packages/`에 직접 씀: 생성 파일 위치 · check가 바뀌어요 / C 루트 패키지 하나: private 루트와 배포 패키지가 섞여요. 테스트는 임시 폴더에 만들어 봐서 `npm test`가 `packages:build`보다 먼저 돌아도 돼요(2차 `docs.yml:28-29` 순서) | 메인 · 2026-11-29 (계획 · 검토 반영) | R6, R7, R9 |
| D-64 | 버전 원천은 루트 `package.json` version이에요. `packages/*` version은 같은 값을 들고 테스트가 같은지 봐요. Gradle은 루트 `package.json`을 읽어요 | A 원천 하나 + 검사: D-26 lockstep / B 패키지 버전 0.0.0 + 배포 때 덮어씀: 저장소 상태와 배포본이 어긋나요 | 메인 · 2026-11-29 (D-26을 따름) | R4, R8, R19 |
| D-65 | RN 패키지는 `tsc`로 CommonJS `lib/tokens.js`와 `lib/tokens.d.ts`를 내고 `main` · `types`만 둬요 | A CJS js + d.ts: Metro의 node_modules TS 변환과 exports를 확인하지 않아도 돼요 / B `.ts`만 + `react-native` 필드: 근거가 비공식 블로그뿐이에요 / C ESM js: 다른 받는 쪽을 확인 못 했어요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q8) | R7 |
| D-66 | 릴리스는 Actions의 Run workflow(`release.yml`, `workflow_dispatch`)로 해요. 워크플로가 `scripts/bump-version.mjs`로 버전 · dist · expected 버전 줄을 고치고 `[REL] X.Y.Z` 커밋과 `vX.Y.Z` 태그를 만들어 배포해요 | A Run workflow: Nativepiece `release.yml`과 같은 방식이에요 / B 사람이 커밋 · 태그 push: 지금 관례지만 버전 줄을 손으로 고쳐요 / C 로컬 스크립트(RN식): 개인 `write:packages` 토큰이 필요해요 | 사용자 · 2026-11-29 (Q4) | R11, R19 |
| D-67 | 컴파일 확인: Android는 push · PR마다 ubuntu에서, Swift는 단계마다 로컬에서 하고 릴리스 때만 macOS job으로 해요 | A Linux 상시 + macOS 릴리스 때만: macOS 단가($0.062/분)가 Linux($0.006/분)의 약 10배이고 Linux에서는 SwiftUI가 안 돼요 / B 둘 다 상시: 포함 금액 $12에서 macOS는 약 190분이에요 / C 로컬만: CI가 깨짐을 못 막아요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q9) | R10, R11 |
| D-68 | 설치 쪽의 버전은 `InstallSnippet.astro`가 `sourceVersion()`으로 넣고, MDX에 버전을 쓰지 않아요 | A 컴포넌트: 버전을 올려도 MDX를 고칠 일이 없어요 / B MDX에 직접: 릴리스마다 고쳐야 해서 빠뜨리기 쉬워요 | 메인 · 2026-11-29 | R12 |
| D-69 | 글꼴 파일은 패키지에 넣지 않아요 | A 넣지 않음: 라이선스 확인 전이고 앱이 이미 등록해요(iOS `UIFont+SCDream.swift:103`, AOS `res/font/scdream*.otf`) / B 넣음: 재배포 라이선스를 확인 못 했고 DSKit 런타임 등록과 겹쳐요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q10) | R15 |
| D-70 | 3차에 `CHANGELOG.md`와 문서 CHANGELOG 쪽을 넣어요. STATUS.md처럼 빌드 때 읽어요 | 1차 로드맵 3차 행의 항목이에요. 릴리스 워크플로가 이 파일의 절로 버전 기록을 확인해요(R19) | 사용자 · 2026-11-28 (1차 로드맵) | R13, R19 |
| D-71 | 3차 첫 배포 버전은 0.4.0, 태그 `v0.4.0`이에요 | 기능을 더하면 minor를 올리는 관례예요(0.1.0 → 0.2.0 → 0.3.0) | 메인 · 2026-11-29 (관례) | R14, R16 |
| D-72 | Maven 배포는 워크플로 `GITHUB_TOKEN`(`packages: write`)으로 먼저 하고, 거절되면 classic PAT(`write:packages`)를 secret `MAVEN_PUBLISH_TOKEN`으로 등록해 바꿔요 | A `GITHUB_TOKEN` 먼저: secret이 필요 없어요. 문서가 "classic PAT만"이라고도 해서 서로 맞지 않아요 / B 처음부터 PAT: 개인 토큰이 저장소에 묶여요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q11) | R11 |
| D-73 | 배포 순서는 미리 검사(npm `--dry-run` · Maven 로컬 publish) → git 커밋 · 태그 push → Maven → npm이에요 | A 미리 검사 → Maven → npm: Maven이 거절돼도 npm 버전이 소모되지 않아요 / B npm → Maven: Maven이 거절되면 npm 0.4.0을 다시 쓸 수 없어요. git 태그는 지울 수 있어서 레지스트리보다 먼저 둬요 | 사용자 · 2026-11-29 (Q3, 레지스트리 순서) | R11 |
| D-74 | `docs.yml`에 `workflow_dispatch:` 트리거를 더하고, 릴리스 워크플로가 마지막에 `gh workflow run docs.yml --ref main`으로 문서를 다시 배포해요 | 워크플로가 `GITHUB_TOKEN`으로 push한 커밋은 다른 워크플로를 깨우지 않는 것으로 알고 있어요(확인 못 함). 그러면 문서 사이트의 원천 버전 · 설치 쪽 버전이 그대로예요. A dispatch: `docs.yml` 한 줄만 바꿔요 / B 릴리스가 배포 단계를 복사: 같은 배포 코드가 둘이 돼요 | 사용자 · 2026-11-29 (승인 때 추천 채택, Q12) | R11 |
| D-75 | 설치 안내는 한 쪽(`get-started/installation`)에 플랫폼 4절로 둬요 | 1차 로드맵은 "4쪽"이지만 2차가 쪽 목록을 meta.json에 한 번 정했고 설치 안내를 쪽 하나로 두었어요(2차 스펙 결정과 요구사항). 4쪽이면 meta.json과 사이드바를 다시 고쳐요 | 메인 · 2026-11-29 (검토 반영) | R12 |
| D-76 | CI는 `packages.yml`(push · PR 검사) · `release.yml`(Run workflow) · `docs.yml`(문서) 세 파일로 나눠요 | Nativepiece가 `ci.yml` · `release.yml`로 나눠요. 파일마다 단계가 겹치지 않아요 | 메인 · 2026-11-29 | R10, R11 |
| D-77 | Tailwind v4 테마는 seed `@seed-design/tailwind4-theme`과 같은 방식으로 둬요. 별도 npm 패키지 `@team-poppang/poppang-design-tailwind4-theme`(`main` · `exports` `index.css`, peer: `@team-poppang/poppang-design-web` 선택적 · `tailwindcss` 4), `@theme` 블록, 토큰 경로를 접두 없이 쓴 이름(`--color-role-brand` → `bg-role-brand`, `--radius-card` → `rounded-card`, `--font-family-base`)이에요. 생성 파일은 `dist/web/poppang-tailwind4-theme.css`예요 | 사용자가 "추상적이면 당근의 방식을 참고"라고 해서 seed dev `1de4a04`를 열어 봤어요(근거 7). A seed 방식: 별도 패키지 · `@theme` · 토큰 경로 이름 / B 승인 때 안(D-62): 웹 패키지 안 파일 · `@theme inline` · `pp-` 접두 / C 이름만 seed. FE와는 `--radius-card`만 같은 이름이고 값(`1rem`)도 같아요 | 사용자 · 2026-11-29 (Q13) | R5, R6, R20, 3 · 4 · 6 · 7단계 |
| D-78 | 8단계 받는 쪽 Maven 확인은 일반 Gradle `resolve()` 대신 AOS와 같은 저장소 블록 · 버전의 최소 Android 앱 `:app:compileDebugKotlin` 종료 코드 0으로 판단해요 | 안드로이드 플러그인 없는 일반 Gradle 프로젝트는 패키지를 찾았지만 Compose BOM 버전을 적용하지 못해 종료 코드 1이었어요. 받는 쪽은 Android 앱이고, 그 조건의 컴파일이 더 엄격한 확인이에요 | 사용자 · 2026-11-29 (Q14) | 8단계 완료 조건 |

### 질문

| 번호 | 질문 | 추천 | 이유 | 답 |
| --- | --- | --- | --- | --- |
| Q1 | git 태그 형식을 `v0.4.0`처럼 유지할까요, 0.4.0부터 `v` 없이 갈까요? | `v` 유지 | D-57. 저장소 태그 이력과 이어져요. 1단계에서 로컬 태그로 SwiftPM 인식을 먼저 확인해요 | `v0.4.0` 유지 (사용자, 2026-11-29) |
| Q2 | 패키지 이름을 iOS `PopPangDesign`, Android `com.poppang.design:poppang-design-android`, 웹 `@team-poppang/poppang-design-web`, RN `@team-poppang/poppang-design-react-native`로 할까요? | 네 | D-55 · D-59 · D-61 | 이대로 (사용자, 2026-11-29) |
| Q3 | 패키지 4개를 배포하는 순서를 어떻게 할까요? | 전부 미리 검사 → Maven → npm | D-73. Maven이 실패하기 쉬워요 | 전부 미리 검사 → Maven → npm (사용자, 2026-11-29) |
| Q4 | 릴리스를 사람이 태그를 push해 시작할까요, Run workflow 버튼으로 할까요? | 사람이 태그 push | 지금 관례를 그대로 써요 | Run workflow 버튼 (사용자, 2026-11-29) → D-66 |
| Q5 | `Package.swift`를 tools 6.0, Swift 5 언어 모드, `.iOS(.v17)`, 타깃 `path: "dist/ios"`로 둘까요? | 네 | D-56 · D-58. 받는 앱과 같은 tools 버전이에요 | 승인 때 추천 채택 (사용자, 2026-11-29) |
| Q6 | Android 라이브러리를 받는 앱과 같은 버전(AGP 8.13.2 · Gradle 8.13 · Kotlin 2.3.0 · minSdk 28 · Java 11 · BOM 2025.12.01)으로 빌드하고 compileSdk는 36으로 할까요? | 네 | D-60. 받는 쪽이 버전을 올릴 일이 없어요 | 승인 때 추천 채택 (사용자, 2026-11-29) |
| Q7 | 웹 패키지의 Tailwind v4 `@theme inline` 파일 이름에 `pp-` 접두(`bg-pp-brand`, `rounded-pp-card`)를 붙일까요? | 네 | D-62. FE 자체 `--color-brand`와 겹치지 않아요 | 승인 때 추천 채택 (사용자, 2026-11-29) → 대체됨(Q13 · D-77) |
| Q8 | RN 패키지를 `.ts` 대신 `tsc`로 만든 CommonJS `.js`와 `.d.ts`로 낼까요? | 네 | D-65. Metro의 node_modules TS 변환을 확인 못 했어요 | 승인 때 추천 채택 (사용자, 2026-11-29) |
| Q9 | Android 컴파일은 push · PR마다 Linux CI에서, Swift는 로컬 단계 확인과 릴리스 때 macOS job에서만 할까요? | 네 | D-67. macOS 분이 비싸요 | 승인 때 추천 채택 (사용자, 2026-11-29) |
| Q10 | 글꼴 파일(S-CoreDream · Pretendard)은 패키지에 넣지 않고 앱이 계속 가지게 할까요? | 네 | D-69. 재배포 라이선스를 확인 못 했어요 | 승인 때 추천 채택 (사용자, 2026-11-29) |
| Q11 | 첫 배포에서 `GITHUB_TOKEN`으로 Maven 배포가 거절되면, classic PAT(`write:packages`)를 secret `MAVEN_PUBLISH_TOKEN`으로 등록해 다시 할까요? | 네 | D-72. 문서끼리 맞지 않아 실제 배포로만 확인돼요 | 승인 때 추천 채택 (사용자, 2026-11-29) |
| Q12 | 릴리스 뒤 문서 사이트가 새 버전을 보이게 `docs.yml`에 `workflow_dispatch:`를 더하고 릴리스 워크플로가 부르게 할까요? | 네 | D-74. `docs.yml` 한 줄만 바뀌어요 | 승인 때 추천 채택 (사용자, 2026-11-29) |
| Q13 | Tailwind v4 테마를 seed(`@seed-design/tailwind4-theme`) 방식(별도 패키지 · `@theme` · 토큰 경로 이름)으로 바꿀까요? | seed 방식으로 바꿈 | D-77. "추상적이면 당근의 방식을 참고" | seed 방식으로 바꿈 (사용자, 2026-11-29) |
| Q14 | 8단계 완료 조건의 "임시 Gradle 프로젝트의 `probe` 설정을 `resolve()`하는 태스크 종료 코드 0"을 "AOS와 같은 저장소 블록 · 버전(AGP 8.13.2 · Kotlin 2.3.0)의 최소 Android 앱에서 `:app:compileDebugKotlin` 종료 코드 0"으로 바꿀까요? | 네 | 안드로이드 플러그인 없는 일반 Gradle 프로젝트는 패키지를 찾았지만 Compose BOM 버전을 적용하지 못해 `ui-graphics` · `ui-unit` 버전이 비어 종료 코드 1이었어요. 받는 쪽(Android 앱)과 같은 조건의 컴파일은 종료 코드 0이고 BOM이 1.10.0을 정해요 | 네 (사용자, 2026-11-29) → D-78 |

## 개발 체크리스트

검증 명령: `npm test`(`package.json:14`), `npm run generate`(`:15`), `npm run check`(`:16`), `npm run docs:build`(`:18`), `npm run docs:check [-- <이름>]`(`:19`). 만들 명령: `npm run packages:build`(4단계), `node scripts/bump-version.mjs <bump>`(6단계), 루트에서 `xcodebuild -scheme PopPangDesign -destination 'generic/platform=iOS Simulator' build`(1단계), `ANDROID_HOME=$HOME/Library/Android/sdk ./android/gradlew -p android :tokens:publishReleasePublicationToLocalRepository`(2단계). CI: `gh run watch <id> --exit-status`, `gh run view <id> --log-failed`.

범위 밖 요구사항 R18은 단계가 없어요.

### 1. Swift 패키지 (R1, R2)

대상: 루트 `Package.swift`, 루트 `.gitignore`(`.build/` · `.swiftpm/`)

건드리지 않을 것: `dist/ios/PPTokens.swift` · `src/generators/swift.mjs`, `package.json`

완료 조건: `xcodebuild -scheme PopPangDesign -destination 'generic/platform=iOS Simulator' build` 종료 코드 0, `npm test` 종료 코드 0

- [x] 검사 먼저: 지금 루트에서 `xcodebuild -scheme PopPangDesign ...`가 종료 코드 0이 아니에요(`Package.swift` 없음) — 확인: 실패 `xcodebuild -scheme PopPangDesign -destination 'generic/platform=iOS Simulator' build` 종료 코드 66("does not contain an Xcode project, workspace or package") → 통과 같은 명령 종료 코드 0(`** BUILD SUCCEEDED **`) (PopPang-DesignSystem `2939ca6`)
- [x] `Package.swift`: 이름 · 제품 · 타깃 `PopPangDesign`, tools 6.0, `swiftLanguageModes [.v5]`, `.iOS(.v17)`, 타깃 `path: "dist/ios"`(D-55 · D-56 · D-58) — 확인: `xcodebuild ... build` 종료 코드 0, `npm test` 종료 코드 0(57개) (PopPang-DesignSystem `2939ca6`)
- [x] `.gitignore`에 `.build/` · `.swiftpm/`를 더해요 — 확인: `xcodebuild` 뒤 `git status --short | grep -c "\.build\|\.swiftpm"` 출력 0(종료 코드 1, 무시된 파일이라 안 나옴) (PopPang-DesignSystem `2939ca6`)
- [x] 태그 인식 확인(D-57): scratchpad에 이 브랜치를 clone하고 로컬 태그 `v9.9.9`를 붙여요. 임시 소비 패키지 `.package(url: "file://<clone>", exact: "9.9.9")`로 `swift package resolve` 종료 코드 0을 봐요. 원격 태그는 만들지 않아요 — 확인: scratchpad clone에 로컬 태그 `v9.9.9`를 붙이고 임시 소비 패키지(`exact: "9.9.9"`)로 `swift package resolve` 종료 코드 0(`Package.resolved` `"version" : "9.9.9"`), 소비 패키지 `import PopPangDesign` · `PPTokens.Palette.mainOrange` `xcodebuild -scheme Consumer ... build` 종료 코드 0 (PopPang-DesignSystem `2939ca6`)
- [x] `swiftc -typecheck -swift-version 6` 결과를 진행 기록에 적어요(Swift 6 모드 대비) — 확인: `swiftc -typecheck -swift-version 6 -sdk <iphonesimulator> -target arm64-apple-ios17.0-simulator dist/ios/PPTokens.swift` 종료 코드 0 (PopPang-DesignSystem `2939ca6`)

### 2. Android 라이브러리 (R3, R4)

대상: `android/` 새 폴더(`settings.gradle.kts`, `build.gradle.kts`, `gradle.properties`, `gradlew` · `gradlew.bat` · `gradle/wrapper/*`, `tokens/build.gradle.kts`, `.gitignore`)

건드리지 않을 것: `dist/android/PPTokens.kt` · `src/generators/kotlin.mjs`, 루트 `package.json`(읽기만)

완료 조건: `ANDROID_HOME=$HOME/Library/Android/sdk ./android/gradlew -p android :tokens:publishReleasePublicationToLocalRepository` 종료 코드 0, `test -f android/build/local-repo/com/poppang/design/poppang-design-android/0.3.0/poppang-design-android-0.3.0.aar` 종료 코드 0

- [x] 검사 먼저: 지금 위 명령이 종료 코드 0이 아니에요(`android/` 없음) — 확인: 실패 `ANDROID_HOME=$HOME/Library/Android/sdk ./android/gradlew -p android :tokens:publishReleasePublicationToLocalRepository` 종료 코드 127(`android/gradlew` 없음) → 통과 같은 명령 종료 코드 0(`BUILD SUCCESSFUL`) (PopPang-DesignSystem `97eb00a`)
- [x] Gradle wrapper 8.13을 PopPang-AOS에서 복사해요(`gradle-wrapper.properties:4`, `gradle-wrapper.jar`가 복제본에 있어요) — 확인: `gradlew` · `gradlew.bat` · `gradle-wrapper.jar` · `gradle-wrapper.properties`(`gradle-8.13-bin.zip`)를 복사, 위 gradle 명령 종료 코드 0 (PopPang-DesignSystem `97eb00a`)
- [x] `tokens/build.gradle.kts`: `com.android.library` AGP 8.13.2, Kotlin 2.3.0, namespace `com.poppang.design.tokens`, compileSdk 36 · minSdk 28 · Java 11, `sourceSets.main` kotlin srcDir `../../dist/android`, compose `ui-graphics` · `ui-unit`, `singleVariant("release") { withSourcesJar() }`(D-60) — 확인: 위 gradle 명령 종료 코드 0, AAR `classes.jar`에 `com/poppang/design/tokens/` 클래스 9개(`PPPalette` · `PPColor` · `PPSpacing` · `PPRadius` · `PPFontSize` · `PPFontWeight` · `PPDefaultWeight` · `PPTypography` · `PPTokensKt`) (PopPang-DesignSystem `97eb00a`)
- [x] `maven-publish`: group `com.poppang.design`, artifact `poppang-design-android`, version은 루트 `package.json`에서 읽어요. 저장소 둘: `Local`(`rootProject.layout.buildDirectory.dir("local-repo")`, 즉 `android/build/local-repo`), `GitHubPackages`(`https://maven.pkg.github.com/team-poppang/PopPang-DesignSystem`, 자격은 `gpr.*` → `GITHUB_ACTOR` · `GITHUB_TOKEN`)(D-59 · D-64) — 확인: `test -f android/build/local-repo/com/poppang/design/poppang-design-android/0.3.0/poppang-design-android-0.3.0.aar` 종료 코드 0, POM에 `com.poppang.design:poppang-design-android:0.3.0`, `compose-bom:2025.12.01` import, `ui-graphics` · `ui-unit` compile (PopPang-DesignSystem `97eb00a`)
- [x] `android/.gitignore`: `build/` · `.gradle/` · `local.properties` — 확인: 빌드 뒤 `git status --short --untracked-files=all android`에 `build/` · `.gradle/`이 없고 9파일만 보여요(종료 코드 0) (PopPang-DesignSystem `97eb00a`)
- [x] 컴파일이 compose 컴파일러 플러그인을 요구하면 `org.jetbrains.kotlin.plugin.compose`를 더하고 진행 기록에 적어요 — 확인: 플러그인 없이 위 gradle 명령 종료 코드 0이라 더하지 않았어요(생성 Kotlin에 `@Composable`이 없어요) (PopPang-DesignSystem `97eb00a`)

### 3. Tailwind 테마 생성 (R5)

대상: `src/generators/tailwind.mjs`, `scripts/generate.mjs`(files 6번째), `scripts/check.mjs`(주석), `test/generator-tailwind.test.mjs`, `test/expected/poppang-tailwind4-theme.css`, `test/generate.test.mjs`(파일 6개), `dist/web/poppang-tailwind4-theme.css`

건드리지 않을 것: 기존 생성기 5개와 dist 5개, `tokens/`

완료 조건: `npm test -- generator-tailwind generate` 종료 코드 0, `npm run check` 종료 코드 0

- [x] 검사 먼저: `test/generator-tailwind.test.mjs`가 실패해요(종료 코드 1, 모듈 없음) — 확인: 실패 `npm test -- generator-tailwind` 종료 코드 1("Cannot find module '../src/generators/tailwind.mjs'") → 통과 같은 명령 종료 코드 0(2개) (PopPang-DesignSystem `4f12c60`)
- [x] `generateTailwindTheme(web, { version })`: 머리 주석 2줄, `@theme` 블록에 웹 세트 14개를 CSS 이름에서 `--pp-`만 뺀 이름으로 써요(`--color-role-<이름>: var(--pp-color-role-<이름>)` 12개, `--radius-card`, `--font-family-base`)(D-77, seed `index.css:1-405` 형식) — 확인: `npm test -- generator-tailwind generate` 종료 코드 0(4개) (PopPang-DesignSystem `4f12c60`)
- [x] 테스트: 기대 파일과 같은지, 웹 세트 토큰 14개가 한 줄씩 있는지 봐요 — 확인: `generator-tailwind` 2개(기대 파일 일치, 14개 이름 · `@theme inline` 없음 · hex 없음) 종료 코드 0 (PopPang-DesignSystem `4f12c60`)
- [x] `generate.mjs` · `generate.test.mjs`의 파일 목록을 6개로 늘리고 `npm run generate`를 돌려요 — 확인: generate 전 `npm run check` 종료 코드 1("poppang-tailwind4-theme.css (없음)") → `npm run generate` 뒤 `npm run check` 종료 코드 0("dist 파일 6개가 원천과 같아요."), `npm test` 종료 코드 0(59개) (PopPang-DesignSystem `4f12c60`)

### 4. npm 패키지 세 개 · 버전 같음 · 묶음 확인 (R6, R7, R8, R9, R20)

대상: 루트 `package.json`(workspaces `packages/*`, 스크립트 `packages:build`) · `package-lock.json`, `packages/web/{package.json,.gitignore}`, `packages/tailwind4-theme/{package.json,.gitignore}`, `packages/react-native/{package.json,tsconfig.json,.gitignore}`, `scripts/prepare-packages.mjs`, `test/packages.test.mjs`

건드리지 않을 것: `dist/`(읽기만), `docs/`, version 값(0.3.0 그대로)

완료 조건: `npm run packages:build` 종료 코드 0, `npm test -- packages` 종료 코드 0, `npm test` 종료 코드 0

- [x] 검사 먼저: `test/packages.test.mjs`가 실패해요(종료 코드 1, `packages/` 없음) — 확인: 실패 `npm test -- packages` 종료 코드 1(`prepare-packages.mjs` · `packages/` 없음, 5개 건너뜀) → 통과 같은 명령 종료 코드 0(5개) (PopPang-DesignSystem `a7b757d`)
- [x] 세 `package.json`: 이름(D-61 · D-77), version = 루트, `publishConfig.registry: https://npm.pkg.github.com`, `repository { url, directory }`, `files`. RN은 `main: lib/tokens.js`, `types: lib/tokens.d.ts`, `exports` 없음. Tailwind 테마는 seed처럼 `main` · `exports["."]` `index.css`, `peerDependencies` `@team-poppang/poppang-design-web`(`^0.3.0`, `peerDependenciesMeta` optional) · `tailwindcss` `4` — 확인: `packages` 테스트 "이름 · 버전 · 레지스트리 · 저장소", "Tailwind 테마는 seed처럼 index.css …" 종료 코드 0 (PopPang-DesignSystem `a7b757d`)
- [x] `packages/react-native/tsconfig.json`: CommonJS, `declaration`, `strict`, 입력 `../../dist/react-native/tokens.ts`, 출력 `lib/`(D-65). typescript를 devDependency로 더해요 — 확인: `npm run packages:build` 종료 코드 0, `lib/tokens.d.ts`에 `readonly sourceVersion: "0.3.0"` 등 `as const` 타입, `packages` 테스트 "RN 패키지의 CommonJS lib/tokens.js가 dist tokens.ts와 같은 ppTokens" 종료 코드 0 (PopPang-DesignSystem `a7b757d`)
- [x] `scripts/prepare-packages.mjs`: `poppang-tokens.css` · `tokens.json`을 `packages/web/`로, `poppang-tailwind4-theme.css`를 `packages/tailwind4-theme/index.css`로 복사하고 RN을 `tsc -p`로 컴파일해요. `--out <폴더>`를 주면 그 폴더에 세 패키지를 만들어요(D-63) — 확인: `npm run packages:build` 종료 코드 0("패키지 3개를 packages에 채웠어요."), 제자리 `npm pack --dry-run --json -w packages/<이름>`에서 `.gitignore`가 있어도 웹 `poppang-tokens.css` · `tokens.json`, 테마 `index.css`, RN `lib/tokens.d.ts` · `lib/tokens.js`가 들어가요 (PopPang-DesignSystem `a7b757d`)
- [x] 테스트(임시 폴더에 `--out`으로 만들어 봄): 버전 = 루트, scope `@team-poppang` 소문자, `npm pack --dry-run --json` 파일 목록(웹 CSS · JSON 2개, 테마 `index.css`, RN `lib/` 2개), 테마 peer 범위가 `^<루트 version>`, `require(<임시>/react-native/lib/tokens.js).ppTokens`가 `evalReactNative(dist)`와 같음 — 확인: `npm test -- packages` 종료 코드 0(5개), `npm test` 종료 코드 0(64개) (PopPang-DesignSystem `a7b757d`)

### 5. push · PR 검사 워크플로 (R10, R17)

대상: `.github/workflows/packages.yml`

건드리지 않을 것: `.github/workflows/docs.yml`, 저장소 secret

완료 조건: 브랜치 push에서 packages 워크플로 `gh run watch <id> --exit-status` 종료 코드 0

- [x] 검사 먼저: 브랜치 push 전에는 `gh workflow view packages.yml`이 종료 코드 1이에요 — 확인: 실패 push 전 `gh workflow view packages.yml` 종료 코드 1 → 통과 push 뒤 종료 코드 0, 실행 46224821512 `gh run watch --exit-status` 종료 코드 0 (PopPang-DesignSystem `dcb8fdd`)
- [x] verify(ubuntu): checkout → setup-node(`.nvmrc`) → `npm ci` → `npm test` → `npm run check` → `npm run packages:build` → setup-java 17 → Android 로컬 publish(D-67) — 확인: 실행 46224821512의 단계 checkout · setup-node · npm ci · npm test · npm run check · packages build · setup-java · android local publish가 모두 success(`gh run view --json jobs`), `gh run watch 46224821512 --exit-status` 종료 코드 0, 로그 "BUILD SUCCESSFUL in 1m 45s" (PopPang-DesignSystem `dcb8fdd`)
- [x] ubuntu 러너에 Android SDK가 없으면 SDK 설치 단계를 더하고 진행 기록에 적어요 — 확인: 실행 46224821512 종료 코드 0, 로그 `ANDROID_HOME=/usr/local/lib/android/sdk`라 SDK 설치 단계는 더하지 않았어요 (PopPang-DesignSystem `dcb8fdd`)

### 6. 버전 올리기 스크립트 · 릴리스 워크플로 (R11, R19)

대상: `scripts/bump-version.mjs`, `test/bump-version.test.mjs`, `.github/workflows/release.yml`, `.github/workflows/docs.yml`(`workflow_dispatch:` 한 줄, D-74)

건드리지 않을 것: 버전 값(0.3.0 그대로), `packages.yml`, 저장소 secret, 원격 태그

완료 조건: `npm test -- bump-version` 종료 코드 0, `node -e "require('yaml').parse(require('fs').readFileSync('.github/workflows/release.yml','utf8'))"` 종료 코드 0, `npm test` 종료 코드 0

- [x] 검사 먼저: `test/bump-version.test.mjs`가 실패해요(종료 코드 1, 스크립트 없음) — 확인: 실패 `npm test -- bump-version` 종료 코드 1(4개 중 3개 실패, 스크립트 없음) → 통과 같은 명령 종료 코드 0(4개) (PopPang-DesignSystem `4dcfd58`)
- [x] `bump-version.mjs`: 루트 · `packages/web` · `packages/tailwind4-theme` · `packages/react-native` version, 테마의 웹 peer 범위, lock(`npm install --package-lock-only`)을 같은 값으로 바꾸고, `npm run generate`를 돌리고, `test/expected/` 6파일 버전 줄을 고쳐요. `docs/package.json`은 건드리지 않아요. `CHANGELOG.md`에 `## X.Y.Z` 절이 없으면 아무것도 바꾸지 않고 종료 코드 1이에요(R19) — 확인: `npm test -- bump-version` 종료 코드 0, 실제 저장소 파일은 그대로(`git status`에 스크립트 · 테스트만) (PopPang-DesignSystem `4dcfd58`)
- [x] 테스트: 저장소 파일을 임시 폴더에 복사해 `9.9.9`로 올린 뒤 버전 5곳 · 테마 peer `^9.9.9` · dist 6파일 머리 · expected 버전 줄이 모두 `9.9.9`이고 `docs/package.json`은 그대로인지, CHANGELOG 절이 없으면 종료 코드 1이고 파일이 그대로인지 봐요 — 확인: 4개(9.9.9 전체 · minor 계산 · CHANGELOG 없음 → 종료 코드 1 · 같은/틀린 버전 → 종료 코드 1) 종료 코드 0, 9.9.9 뒤 expected 6파일이 사본 dist와 바이트가 같아요 (PopPang-DesignSystem `4dcfd58`)
- [x] `release.yml`: 구현 설계의 순서(swift job → release job 1~9), `permissions: contents: write, packages: write, actions: write`, `concurrency: release`, main이 아니면 실패, `dry_run` 입력(D-66 · D-73) — 확인: `node -e "require('yaml').parse(…release.yml…)"` 종료 코드 0(job swift · release), `npm test` 종료 코드 0(68개). 실제 실행은 main에 합친 뒤 8단계에서 해요 (PopPang-DesignSystem `4dcfd58`)
- [x] `docs.yml`에 `workflow_dispatch:`를 더해요(D-74) — 확인: YAML 파싱 종료 코드 0(on: push · pull_request · workflow_dispatch), 브랜치 docs 실행 46225253477 · packages 실행 46225253547 종료 코드 0 (PopPang-DesignSystem `4dcfd58`)

### 7. 설치 안내 · CHANGELOG 쪽 (R12, R13, R15)

대상: `docs/content/get-started/installation.mdx`, `docs/content/get-started/changelog.mdx`, `docs/content/meta.json`(changelog 한 줄), `docs/src/components/install/InstallSnippet.astro`, `docs/lib/changelog.ts`, `docs/test/changelog-lib.test.ts`, `CHANGELOG.md`(0.1.0~0.4.0), `docs/checks/installation.check.mjs`, `docs/checks/rules-status.check.mjs`(설치 쪽 검사 옮김)

건드리지 않을 것: 다른 MDX · 셸 · `docs/lib/tokens.ts`, 패키지 · 워크플로 파일

완료 조건: `npm test -- changelog-lib content-literals` 종료 코드 0, `npm run docs:build` 종료 코드 0, `npm run docs:check -- installation rules-status` 종료 코드 0

눈 확인: `/get-started/installation/`에 플랫폼 4절과 좌표 · 지금 원천 버전이 보이고, `/get-started/changelog/`에 0.1.0~0.4.0이 보여요

- [x] 검사 먼저: `installation.check.mjs`(좌표 5개와 `sourceVersion`이 보이는지)가 지금 빌드에서 실패해요 — 확인: 실패 `npm run docs:check -- installation` 종료 코드 1(2개 실패) → 통과 `npm run docs:build` 뒤 `npm run docs:check -- installation rules-status` 종료 코드 0(4개) (PopPang-DesignSystem `db68002`)
- [x] `InstallSnippet.astro`(`platform` 받음)가 `sourceVersion()`으로 코드 예를 그려요. iOS: Tuist `.package(url:, exact:)` + `.external(name: "PopPangDesign")`, Android: 저장소 블록 + `implementation`, RN · 웹: `.npmrc` 두 줄 + 설치, 웹은 `poppang-tokens.css` 불러오기와 `@import "tailwindcss"; @import "@team-poppang/poppang-design-tailwind4-theme";`(D-68 · D-77) — 확인: `installation.check`가 `exact: "0.3.0"` · `poppang-design-android:0.3.0` · `@0.3.0` 3개 npm 좌표를 찾아 종료 코드 0. iOS 코드 예를 임시 소비 패키지에서 `xcodebuild` 종료 코드 0, RN 코드 예를 격리 tsconfig로 `tsc` 종료 코드 0(`ppTokens.color.brand`가 `'#FF7A00'` 타입) (PopPang-DesignSystem `db68002`)
- [x] `installation.mdx`: 4절, 인증(`read:packages` classic PAT, `gh auth refresh -s read:packages`), "글꼴은 앱이 가짐", "Kotlin 굵기 이름 `scdreamN`은 앱이 `R.font`에 이음"(R15) — 확인: `npm test -- content-literals` 종료 코드 0. 눈 확인: dev 서버 `/get-started/installation/`에 플랫폼 4절 · 절마다 인증 → 설치 → 쓰기 · 코드 조각 버전 0.3.0 · 글꼴 안내 (PopPang-DesignSystem `db68002`)
- [x] `CHANGELOG.md`: 0.1.0 · 0.2.0 · 0.3.0(릴리스 노트에서) · 0.4.0 절. `docs/lib/changelog.ts`가 `?raw`로 읽어 파싱하고 `changelog.mdx`가 그려요(D-70) — 확인: `npm test -- changelog-lib` 종료 코드 0(3개), `installation.check` 변경 기록 버전 순서 `0.4.0, 0.3.0, 0.2.0, 0.1.0` 종료 코드 0. 눈 확인: `/get-started/changelog/`에 0.4.0 "다음 릴리스" · 0.3.0 "지금 버전" (PopPang-DesignSystem `db68002`)
- [x] `rules-status.check.mjs`에서 설치 쪽 "3차" 문구 검사를 지우고 설치 쪽 검사는 `installation.check.mjs`로 옮겨요 — 확인: `npm run docs:check` 종료 코드 0(15개), `npm test` 종료 코드 0(71개), 브랜치 packages 46225785823 · docs 46225785815 종료 코드 0 (PopPang-DesignSystem `db68002`)

### 8. README · STATUS · 합치기 · 첫 배포와 받는 쪽 확인: 사용자 확인 뒤 (R14, R16)

대상: `README.md`, `STATUS.md`, PR · main 합치기, `release.yml` 실행(dry_run 뒤 실제), scratchpad 임시 소비 프로젝트(SPM · Gradle · npm). 받는 쪽 확인에서 안내가 틀리면 `installation.mdx` 문구만 고쳐요

건드리지 않을 것: 앱 저장소 4개(D-15 · D-20), 패키지 · 워크플로 파일(고칠 것이 생기면 다음 patch로 새 단계)

완료 조건: `npm test && npm run check && npm run packages:build && npm run docs:build && npm run docs:check` 종료 코드 0, 릴리스 run `gh run watch <id> --exit-status` 종료 코드 0, `npm view @team-poppang/poppang-design-web@0.4.0 version --registry=https://npm.pkg.github.com` 종료 코드 0(테마 · RN 패키지도), `gh api /orgs/team-PopPang/packages/maven/com.poppang.design.poppang-design-android/versions` 종료 코드 0, 임시 SPM `swift package resolve` 종료 코드 0, AOS와 같은 저장소 블록 · 버전(AGP 8.13.2 · Kotlin 2.3.0)의 최소 Android 앱 `:app:compileDebugKotlin` 종료 코드 0(D-78), 임시 npm 프로젝트 `npm install` 뒤 `node -e` 종료 코드 0

- [x] 검사 먼저: 배포 전에는 `npm view @team-poppang/poppang-design-web@0.4.0 ...`이 종료 코드 0이 아니에요(테마 · RN 패키지도) — 확인: 실패 먼저 확인 안 함(배포 전에 돌리지 않았어요) → 통과 배포 뒤 `npm view @team-poppang/poppang-design-{web,tailwind4-theme,react-native}@0.4.0 version --registry=https://npm.pkg.github.com` 세 개 종료 코드 0 (PopPang-DesignSystem `7b783d2`)
- [x] STATUS 패키지 행을 ready로 바꾸고 메모에 좌표를 적어요. README: 로드맵 3차, `packages:build` 명령, `android/` · `packages/` 폴더, 릴리스 방법(Run workflow), 설치 쪽 링크 — 확인: `npm test` 종료 코드 0(71개, `docs-tables` 포함), `npm run docs:check -- rules-status` 종료 코드 0. README · STATUS의 버전 숫자는 릴리스 때 낡지 않게 `package.json` · CHANGELOG를 가리키게 했어요 (PopPang-DesignSystem `71a9950`)
- [x] PR을 열어 main에 합쳐요(2차처럼 merge commit) — 확인: PR #2 검사 `gh pr checks --watch` 종료 코드 0, merge commit `06402f2`, main packages 46226626829 · docs 46226626917 종료 코드 0(docs deploy success) (PopPang-DesignSystem `7b783d2`)
- [x] 사용자 확인 뒤 `release.yml`을 `bump=minor`, `dry_run=true`로 먼저 돌리고, 이어서 `dry_run=false`로 돌려요(0.4.0) — 확인: 첫 드라이런 46226809216 종료 코드 1(bump version "버전은 … 중 하나예요: (없음)") → `bump-version.mjs` 인자 버그를 PR #3(`b8ba1ce`)으로 고침 → 드라이런 46227075637 종료 코드 0(0.3.0 → 0.4.0, npm 3개 dry-run 각 0.4.0, Maven 로컬 BUILD SUCCESSFUL, push · 배포 단계 skipped) → 실제 46227276481 종료 코드 0(모든 단계 success) (PopPang-DesignSystem `7b783d2`)
- [x] Maven 배포가 거절되면 멈추고 D-72대로 해요. 태그를 지운 뒤 다시 돌려요 — 확인: `GITHUB_TOKEN`으로 거절되지 않았어요(실행 46227276481 maven publish success, `gh api /orgs/team-PopPang/packages/maven/com.poppang.design.poppang-design-android/versions` 종료 코드 0). PAT secret은 만들지 않았어요 (PopPang-DesignSystem `7b783d2`)
- [x] 임시 Gradle 프로젝트에 AOS `settings.gradle.kts:23-35` 블록과 DesignSystem 저장소 블록을 함께 두고 `com.poppang.design:poppang-design-android:0.4.0`이 풀리는지, 소유자 대문자 URL로도 풀리는지 봐요 — 확인: 일반 Gradle `probe` 태스크는 소문자 · 대문자 소유자 URL 모두에서 패키지를 찾았지만 BOM 버전 미적용으로 종료 코드 1이었어요(Q14). AOS와 같은 저장소 블록(RN 저장소 `com.poppang` 정규식 필터 포함)의 최소 Android 앱 `:app:compileDebugKotlin` 종료 코드 0(`PPPalette.mainOrange`를 `Color`, `PPSpacing.screenHorizontal`을 `Dp`로), 의존성 트리에서 `compose-bom:2025.12.01` → `ui-graphics`/`ui-unit` 1.10.0. 임시 SPM(`exact: "0.4.0"`) `swift package resolve` 종료 코드 0(5초, 캐시 368K) · `xcodebuild` 종료 코드 0 (PopPang-DesignSystem `7b783d2`)
- [x] 임시 npm 프로젝트에서 `.npmrc` + `npm install` 뒤 `ppTokens.sourceVersion`이 `0.4.0`인지 봐요 — 확인: `.npmrc` + `npm install`(패키지 3개 0.4.0 · tailwindcss 4) 종료 코드 0, `require(...react-native).ppTokens` → `0.4.0 #FF7A00` 종료 코드 0, Tailwind CLI 빌드 종료 코드 0에서 `.bg-role-brand` · `.text-role-surface` · `.rounded-card` · `.font-family-base` 생성 (PopPang-DesignSystem `7b783d2`)
- [x] 릴리스 뒤 `docs.yml` run이 생겼는지, 문서 사이트 머리가 "원천 버전 0.4.0"인지 봐요 — 확인: docs 46227478340(event `workflow_dispatch`, `7b783d2`) 종료 코드 0, build · deploy success. 같은 커밋에 push 이벤트 실행은 없었어요. 공개 사이트 머리 "원천 버전 0.4.0", 설치 안내 `poppang-design-android:0.4.0` (PopPang-DesignSystem `7b783d2`)

## 근거 1. PopPang-DesignSystem · Nativepiece · 실행 확인 (DesignSystem main `3f8f819`, Nativepiece main `1acb3f9`, 2026-11-29)

메인이 직접 열고 실행해 확인했어요.

### PopPang-DesignSystem (main `3f8f819`, 태그 v0.1.0 · v0.2.0 · v0.3.0, 로컬 경로 /Users/kimdonghyeon/develop/PopPang/PopPang-DesignSystem, 원격 team-PopPang/PopPang-DesignSystem 비공개)
- `package.json`: name `poppang-design-system`, version `0.3.0`, private, type module, engines node >=24, workspaces `["docs"]`, scripts test(vitest run) · generate · check · docs:dev · docs:build · docs:check. `.nvmrc` 24.
- 생성 파일(`npm run generate`가 씀, `npm run check`가 다시 만든 결과와 비교, 머리 주석 · 상수에 원천 버전 = package.json version):
  - `dist/ios/PPTokens.swift` 143줄: `import SwiftUI`, `public enum PPTokens { public static let sourceVersion = "0.3.0"; public enum Palette { public static let mainOrange = Color(red: 0xFF / 255, green: ..., blue: ...) ... } ... }`
  - `dist/android/PPTokens.kt` 133줄: `package com.poppang.design.tokens`, `import androidx.compose.ui.graphics.Color` · `...unit.dp` · `...unit.sp`, `const val PP_TOKENS_SOURCE_VERSION = "0.3.0"`, `object PPPalette {...}`, 굵기 enum `Light(3, "scdream3")` ~ `ExtraBold(7, "scdream7")`
  - `dist/react-native/tokens.ts` 102줄: `export const ppTokens = { sourceVersion: '0.3.0', ... } as const`
  - `dist/web/poppang-tokens.css` 19줄: `:root { --pp-color-role-*: #...; --pp-font-family-base: "Pretendard"; --pp-radius-card: 1rem; }`
  - `dist/json/tokens.json`: 토큰 83개(앱 69 · 웹 14)
- 1차 검증: 생성 Swift `swiftc -typecheck` 종료 코드 0, 생성 `tokens.ts` `tsc --strict` 종료 코드 0, Kotlin은 컴파일하지 않음(3차에서 확인하기로 함).
- 2차: `docs/` workspace(Astro 사이트), `.github/workflows/docs.yml`(push · PR: npm ci → test → check → docs:build → docs:check → 산출물, main push: 공개 저장소 team-PopPang/poppang-design에 deploy key로 강제 푸시 → https://team-poppang.github.io/poppang-design/), 설치 안내 쪽 `docs/content/get-started/installation.mdx`는 플랫폼 4개 제목과 "3차에서 채워요"만 있음, 플랫폼 지원 쪽은 STATUS.md를 빌드 때 읽음.
- STATUS.md 패키지 행: iOS 패키지(iOS not-ready, 메모 "3차: SPM"), Android 패키지(Android not-ready, "3차: GitHub Packages Maven"), React Native 패키지(RN not-ready, "3차: GitHub Packages npm"), npm 패키지(웹 not-ready, "3차: GitHub Packages npm(웹)"). `test/docs-tables.test.mjs`가 한 플랫폼 묶음 행의 다른 열이 not-planned인지 검사.
- 조직: team-PopPang은 Free 요금제(`gh api orgs/team-PopPang` plan free). 로컬 gh 사용자는 DesignSystem 저장소 admin.
- 로컬 도구: Node 26.10.0, Xcode(swiftc) 있음(1차에서 swiftc -typecheck 실행), Android SDK/Gradle 로컬 여부는 확인 안 함.

### Nativepiece (team-PopPang/Nativepiece, main `1acb3f9` "Release v0.1.3", 로컬 /Users/kimdonghyeon/develop/Nativepiece) — 같은 조직의 GitHub Packages npm 배포 선례
- 루트 `package.json` `nativepiece-monorepo` private, 패키지 3개: `@team-poppang/nativepiece-cli` · `@team-poppang/create-nativepiece` · `@team-poppang/nativepiece-runtime` 모두 version `0.1.3`, `publishConfig.registry: https://npm.pkg.github.com`, `repository: { url: https://github.com/team-PopPang/Nativepiece.git, directory: packages/<이름> }`, `files` 지정.
- `.github/workflows/release.yml`: `workflow_dispatch`(입력 bump patch|minor|major|custom, version, release_mode latest|draft), `permissions: contents: write, packages: write`, `concurrency: release`, main에서만 실행(`github.ref != refs/heads/main`이면 실패), `actions/setup-node@v4` with `registry-url: https://npm.pkg.github.com`, `scope: '@team-poppang'`, "세 패키지는 항상 같은 버전" — 버전이 다르면 실패하고 bump로 새 버전 계산. 주석: "버전 올리기 → 빌드·검사 → 커밋·태그 → npm 발행 → GitHub Release → 발행 검증을 한 번에 해요." 그 밖에 `ci.yml`, `verify-published.yml`, `.github/release-drafter.yml`.
- Android 배포는 CLI `packages/cli/src/commands/publish-android.ts`(로컬 Maven 저장소 → `maven.pkg.github.com` 업로드, `implementation("<group>:<artifactId>:<version>")` 안내).
- release.yml 단계(`sed -n 90,200p | grep`): `npm ci` → `npm version "<버전>" --workspaces --no-git-tag-version` → `npm run build` → `npm run typecheck` → 커밋 → `git tag "v$VERSION"` → `git push origin HEAD:main` · `git push origin "v$VERSION"` → `NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}`로 `npm publish -w "$pkg" $DRY_RUN`. 즉 태그는 `v` 접두, npm 배포 인증은 워크플로 `GITHUB_TOKEN`(packages: write).

### 메인이 실행으로 확인 (2026-11-29)
- `swiftc -typecheck -sdk $(xcrun --sdk iphonesimulator --show-sdk-path) -target arm64-apple-ios{13.0,15.0,17.0}-simulator dist/ios/PPTokens.swift` → 세 버전 모두 종료 코드 0. 즉 생성 Swift는 iOS 13 타깃에서도 타입 검사를 통과해요(최소 iOS는 받는 앱 17.0보다 낮아도 됨).
- 로컬 도구: Apple Swift 6.4, Xcode 27.0, OpenJDK 17.0.21, Android SDK 폴더 `~/Library/Android/sdk`(platforms: android-35 android-36 android-37.0 , build-tools: 35.0.0 36.0.0 ), ANDROID_HOME 환경 변수 없음, 전역 gradle · kotlinc 없음(Gradle wrapper를 저장소에 두어야 함).

### 1단계 실행 확인 (PopPang-DesignSystem `2939ca6`)

- `xcodebuild -scheme PopPangDesign -destination 'generic/platform=iOS Simulator' build`: `Package.swift` 전에는 종료 코드 66("does not contain an Xcode project, workspace or package"), 뒤에는 종료 코드 0(`** BUILD SUCCEEDED **`).
- scratchpad clone + 로컬 태그 `v9.9.9` + 소비 패키지 `.package(url: "file://…/ds", exact: "9.9.9")`: `swift package resolve` 종료 코드 0, 출력 "resolved at 9.9.9", `Package.resolved` `"version" : "9.9.9"`. 소비 타깃(`import PopPangDesign`, `PPTokens.Palette.mainOrange`, `PPTokens.sourceVersion`) `xcodebuild -scheme Consumer` 종료 코드 0.
- `swiftc -typecheck -swift-version 6 -sdk $(xcrun --sdk iphonesimulator --show-sdk-path) -target arm64-apple-ios17.0-simulator dist/ios/PPTokens.swift` 종료 코드 0.

### 2단계 실행 확인 (PopPang-DesignSystem `97eb00a`)

- `ANDROID_HOME=$HOME/Library/Android/sdk ./android/gradlew -p android :tokens:publishReleasePublicationToLocalRepository`: `android/` 전에는 종료 코드 127, 뒤에는 종료 코드 0(`BUILD SUCCESSFUL in 18s`, 29 tasks).
- `unzip -l classes.jar`: `com/poppang/design/tokens/` 아래 `PPColor` · `PPDefaultWeight` · `PPFontSize` · `PPFontWeight` · `PPPalette` · `PPRadius` · `PPSpacing` · `PPTokensKt` · `PPTypography` `.class` 9개.
- POM: `com.poppang.design:poppang-design-android:0.3.0`, `androidx.compose:compose-bom:2025.12.01`(pom, import), `androidx.compose.ui:ui-graphics` · `ui-unit`(compile), `kotlin-stdlib:2.3.0`(compile).

### 5단계 실행 확인 (PopPang-DesignSystem `dcb8fdd`)

- `gh run view 46224821512 --log | grep`: `ANDROID_HOME=/usr/local/lib/android/sdk`, `BUILD SUCCESSFUL in 1m 45s`. ubuntu-latest 러너에 Android SDK가 미리 있어요.

### 8단계 실행 확인 (PopPang-DesignSystem `7b783d2`, 태그 `v0.4.0`)

- 릴리스 run 46227276481(`gh workflow run release.yml -f bump=minor -f dry_run=false`) 종료 코드 0. macOS job 로그 `Xcode 26.6`.
- `gh run list --branch main`: `7b783d2`에는 `docs workflow_dispatch success`만 있고 push 이벤트 실행이 없어요.
- `gh api repos/team-PopPang/PopPang-DesignSystem/branches/main/protection` → "Upgrade to GitHub Pro or make this repository public to enable this feature."(보호 규칙 없음, 워크플로 push 가능).
- 임시 SPM: "Working copy of https://github.com/team-PopPang/PopPang-DesignSystem resolved at 0.4.0", 5초, `.build/repositories` 368K.
- 임시 일반 Gradle(`probe` 설정, 안드로이드 플러그인 없음): "Could not find androidx.compose.ui:ui-graphics:." · "ui-unit:."(버전 빈칸), 두 URL 모두 "Required by: root project : > com.poppang.design:poppang-design-android:0.4.0"(패키지는 찾음). 게시된 `.module` 런타임 변형에는 `androidx.compose:compose-bom` `requires 2025.12.01`(category platform)이 있어요.
- 임시 Android 앱(AGP 8.13.2 · Kotlin 2.3.0, AOS 저장소 블록 + 설치 안내 블록): `:app:compileDebugKotlin` "BUILD SUCCESSFUL in 4s", `:app:dependencies`에서 `compose-bom:2025.12.01` → `ui-graphics:1.10.0` · `ui-unit:1.10.0`.
- 임시 npm: `npm install` 3개 + `tailwindcss@4` + `@tailwindcss/cli@4` "added 31 packages", RN `0.4.0 #FF7A00`, Tailwind 빌드 `.bg-role-brand { background-color: var(--color-role-brand); }` 등 4개.

## 근거 2. PopPang-iOS (origin/main `36c5d09`, 2026-11-29)

gp-research-app(sonnet)이 받는 쪽 선례를 조사했어요.

**주제 1. 외부 SPM 패키지를 넣는 방식**
| 항목 | 내용 | 근거 |
|---|---|---|
| Tuist 버전 | 4.210.0 | `.tuist-version:1`, `mise.toml:2` |
| 외부 패키지 선언 | `Tuist/Package.swift`의 `dependencies`. 9개이고 전부 `exact:` | `Tuist/Package.swift:136-147` |
| team-PopPang 선례 1 | PopPangListKit, `https` URL, `exact: "1.1.0"`. 바로 위 주석 줄은 `.upToNextMinor(from: "1.0.0")` | `Tuist/Package.swift:146-147` |
| team-PopPang 선례 2 | PopPang-RN은 Tuist 매니페스트 `.remote(url:, requirement: .exact("1.6.0"))` | `Projects/App/Project.swift:8` |
| URL 형식 | 전부 `https://github.com/...`, ssh 없음 | `Tuist/Package.swift:137-147` |
| Package.resolved | PopPangListKit 1.1.0, revision과 version 기록 | `Tuist/Package.resolved:194-200` |
| 설치 명령 | `tuist install` → `tuist generate` | `Makefile:218`, `fastlane/Fastfile:83` |
| target에 붙이는 방식 | `Projects/Shared/ThirdParty/Project.swift`에 `.external(name: "PopPangListKit")`을 모으고 feature는 ThirdParty에 의존 | `Projects/Shared/ThirdParty/Project.swift:26`, `Docs/architecture/poppang-listkit.md:52` |

**주제 2. 지원 버전**
| 항목 | 내용 | 근거 |
|---|---|---|
| deployment target | 앱 · DSKit · 템플릿 모두 `.iOS("17.0")`, `[.iPhone]` | `Projects/App/Project.swift:13,16`, `Projects/Shared/DSKit/Project.swift:8,11` |
| Swift tools version | `// swift-tools-version: 6.0` (`Tuist/Package.swift`) | `Tuist/Package.swift:1` |
| Swift 언어 모드 | 설정 없음, 문서도 "확인 필요" | `Docs/architecture/modules.md:76` |
| CI Xcode | macOS 15 러너, Xcode_26.2 | `.github/workflows/1. poppang-build.yml:22,38` |
| 로컬 Xcode | Xcode 27.0 / iOS 27.0 시뮬레이터 검증 문서 | `Docs/architecture/poppang-listkit.md:318` |

**주제 3. 이름 겹침**
| 항목 | 내용 | 근거 |
|---|---|---|
| 기존 DS 모듈 | `Projects/Shared/DSKit`, 모듈 `DSKit` | `Projects/Shared/DSKit/Project.swift` |
| `PPTokens`, `PoppangDesign` | 소스에 없음 | `git grep` |
| `PPColor` | 이미 있음: DSKit `public enum PPColor`. 우리 파일은 `PPTokens.Palette`라 지금은 안 겹침 | `Projects/Shared/DSKit/Sources/Token/PPColor.swift:6` |
| 이름 표기 | 기존 패키지는 `PopPangListKit`(대문자 P). 후보 `PoppangDesign`과 표기가 다름 | `Tuist/Package.swift:147` |

**주제 4. CI 인증**
| 항목 | 내용 | 근거 |
|---|---|---|
| CI 설치 | `tuist install`, 토큰 · ssh · netrc · insteadOf 설정 없음 | `.github/workflows/1. poppang-build.yml:66-67` |
| secret 이름 | `MAIL_USERNAME`, `MAIL_PASSWORD`, `PERSONAL_ACCESS_TOKEN`(이슈 자동 브랜치), SPM과 무관 | `.github/workflows/3. ...:293`, `4. issue-auto-branch.yml:24` |
| 예전 흔적 | `Makefile`의 `GITHUB_ACCESS_TOKEN` 타깃은 주석 처리 | `Makefile:79-87` |

**주제 5. S-CoreDream**
| 항목 | 내용 | 근거 |
|---|---|---|
| 파일 | `Projects/Shared/DSKit/Resources/Fonts/SCDream1.otf`~`SCDream9.otf` | `git ls-tree` |
| 등록 | `UIAppFonts` 없음, DSKit이 `CTFontManagerRegisterFontsForURL`로 런타임 등록 | `UIFont+SCDream.swift:103` |
| 판단 재료 | 패키지에 글꼴을 넣지 않으면 앱(DSKit)이 계속 번들 · 등록 | 종합 |

**확인 못 함**: PopPangListKit 저장소가 비공개인지(CI가 토큰 없이 받음 → 공개이거나 워크플로 밖 설정). Swift 언어 모드. Tuist로 비공개 패키지 받는 선례 없음. CI Xcode 26.2 vs 로컬 27.0.
**지시문**: `AGENTS.md:119`(작업 멈추고 승인 묻는 규칙) — 데이터로만 보고.

## 근거 3. PopPang-AOS (main `26831e2`, 2026-11-29)

gp-research-app(sonnet)이 depth 1 복제본으로 조사했어요.

**주제 1. GitHub Packages Maven 소비 선례**
| 항목 | 내용 | 근거 |
|---|---|---|
| repositories | `dependencyResolutionManagement`, `RepositoriesMode.FAIL_ON_PROJECT_REPOS` | `settings.gradle.kts:14-15` |
| URL | `https://maven.pkg.github.com/team-PopPang/PopPang-RN` | `settings.gradle.kts:30` |
| 저장소 이름 | `PopPangReactNativePackages` | `settings.gradle.kts:29` |
| 인증 | Gradle 속성 `gpr.user`, `gpr.key` → 없으면 환경 변수 `GITHUB_ACTOR`, `GITHUB_TOKEN`. 둘 다 있을 때만 저장소 추가 | `settings.gradle.kts:23-27` |
| 그룹 제한 | `content { includeGroupByRegex("com\\.poppang(\\..*)?") }` | `settings.gradle.kts:35` |
| 받는 좌표 | `com.poppang:poppang-rn-android:1.6.0`, `com.poppang:poppang-rn-android-compose:1.6.0`, 버전 키 `poppangRnAndroid` | `gradle/libs.versions.toml:25,60-61` |
| README 안내 | `read:packages` 토큰을 `~/.gradle/gradle.properties`에 `gpr.user` · `gpr.key`로 | `README.md:17-23` |
| 그룹 충돌 | 토큰 라이브러리 group을 `com.poppang`으로 하면 정규식 때문에 RN 저장소 한 곳에서만 찾음. 다른 저장소(PopPang-DesignSystem)에서 받으려면 settings에 저장소를 하나 더 두고 content 필터를 나눠야 함 | `settings.gradle.kts:35` |

**주제 2. 빌드 도구**
Gradle 8.13 (`gradle-wrapper.properties:4`), AGP 8.13.2, Kotlin 2.3.0, Compose 플러그인 `org.jetbrains.kotlin.plugin.compose`(kotlin 버전), Compose BOM 2025.12.01 (`libs.versions.toml:2,10,17,46,69`), version catalog 사용, compileSdk 37 · minSdk 28 · targetSdk 36, Java 11 / jvmTarget 11 (`app/build.gradle.kts:13,17,19,84-89`), namespace `com.poppang.PopPang`.

**주제 3. 이름 겹침**
`com.poppang.design.tokens`, `PPPalette` · `PPColor` · `PPSpacing` · `PPTypography` · `PP_TOKENS_SOURCE_VERSION` 없음(`git grep`). 테마는 `app/src/main/java/com/poppang/PopPang/ui/theme/{Color,Theme,Type}.kt`, `mainOrange = Color(0xFFFF7A00)`.

**주제 4. 글꼴**
`app/src/main/res/font/scdream1.otf`~`scdream9.otf`. `FontFamily(Font(R.font.scdreamN))`(`Type.kt:10`, `RenewalUi.kt:49-53`). 라이브러리가 글꼴을 싣지 않으면 앱이 계속 가지고 있어야 하고, 문자열 "scdreamN" → `R.font` 매핑 코드가 앱에 필요(지금은 없음).

**주제 5. CI**
`.github/workflows` 없음(복제본에 `.github` 파일 0개). secret 이름 확인 못 함.

**확인 못 함**: 이 앱에는 publish 선례가 없음(배포 쪽 선례는 PopPang-RN 저장소에 있을 것). 같은 `gpr.*` 자격 증명(PAT `read:packages`)이 PopPang-DesignSystem 패키지에도 통하는지. Compose BOM 2025.12.01의 compose-ui 버전.
**지시문**: 없음.

## 근거 4. PopPang-FE (main `7e5403e`, 2026-11-29)

gp-research-app(sonnet)이 depth 1 복제본으로 조사했어요.

**주제 1**: npm, `package-lock.json` v3, `.nvmrc` 24, engines 없음, Dockerfile `node:24-bookworm-slim`, CI `.nvmrc` 읽음(`deploy.yml:35`). `next` 16.2.10, `react` 19.2.4. `type` 필드 없음, tsconfig `module: esnext`, `moduleResolution: bundler`.

**주제 2. Tailwind**
| 항목 | 내용 | 근거 |
|---|---|---|
| 버전 | `tailwindcss` `^4`(lock 4.3.2), `@tailwindcss/postcss` | `package.json`, `package-lock.json:7667-7668`, `postcss.config.mjs` |
| CSS 위치 | `src/shared/styles/globals.css`, `src/app/layout.tsx:5`가 import | |
| import | `@import "tailwindcss";` | `globals.css:1` |
| `:root` | `--page-background`, `--surface`, `--surface-muted`, `--text-strong`, `--text-muted`, `--brand`(#e8503c), `--brand-strong`, `--brand-deep`, `--border-soft`, `--focus`, `--state-open`, `--state-upcoming` | `globals.css:3-16` |
| `@theme inline` | `--color-page`, `--color-surface`, `--color-surface-muted`, `--color-ink`, `--color-ink-muted`, `--color-brand`, `--color-brand-strong`, `--color-brand-deep`, `--color-border-soft`, `--color-focus`, `--color-open`, `--color-upcoming`, `--font-sans`, `--container-content: 72rem`, `--radius-card: 1rem`, `--shadow-card`. 값은 `var(--brand)`처럼 `:root` 참조 | `globals.css:18-35` |
| 외부 CSS import | 선례 없음, 구조상 첫 줄 `@import`로 추가 가능 | `globals.css:1` |

**주제 3. 비공개 패키지**: `.npmrc` 없음, GitHub Packages 선례 없음(`npm.pkg.github`, `@team-poppang`, `NODE_AUTH_TOKEN` 검색 0). CI secret은 `WEB_EC2_KNOWN_HOSTS`, `WEB_EC2_DEPLOY_KEY`뿐, `setup-node`에 `registry-url` 없음, `npm ci`(`deploy.yml:33-38,57-58`). Dockerfile은 `.npmrc`를 복사하지 않고 `npm ci`(`Dockerfile:6-7`).

**주제 4. 지침**: `AGENTS.md:14` "page는 route 조립만 담당하며 첫 수직 단위에는 큰 page, 범용 디자인 시스템, 불필요한 barrel을 만들지 않는다." `AGENTS.md:16` "승인 없이 dependency, architecture, endpoint, 환경변수를 늘리거나 ... 하지 않는다." `AGENTS.md:14` "Tailwind semantic token을 우선". `AGENTS.md:15` 완료 전 `npm run verify`.

**주제 5. Pretendard**: `next/font/local`, `./fonts/PretendardVariable.woff2`, `weight: '45 920'`, `variable: '--font-pretendard'`(`layout.tsx:10-15,28`), Pretendard Variable v1.3.9, 라이선스 파일 `src/app/fonts/LICENSE-Pretendard.txt:3-5`. `--font-sans: var(--font-pretendard), Pretendard, "Noto Sans KR", ...`(`globals.css:31`).

**이름 대응**: `--brand` ↔ `--pp-color-role-brand`, `--color-brand`(@theme) ↔ 같은 값, `--radius-card: 1rem` ↔ `--pp-radius-card: 1rem`, 나머지 대응 확인 못 함.
**확인 못 함**: `@theme inline`과 외부 변수 이름이 합쳐질 때 우선순위. Dockerfile 빌드에서 scope 패키지 받는 법. `AGENTS.md:14` "범용 디자인 시스템" 금지가 외부 토큰 패키지 소비에도 적용되는지(해석 둘).
**지시문**: `AGENTS.md:4`(Next 문서 먼저 읽기), `AGENTS.md:9-17`(작업 규칙) — 보고만.

## 근거 5. PopPang-RN (origin/main `b13ce98`, 2026-11-29)

gp-research-app(sonnet)이 조사했어요.

**주제 1. 배포 선례**
| 항목 | 내용 | 근거 |
|---|---|---|
| 배포 대상 | npm 패키지 아님. iOS는 Swift Package(XCFramework zip을 GitHub Release로), Android는 GitHub Packages Maven | `README.md:6,163,166` |
| 배포 도구 | Nativepiece CLI `nativepiece publish ios\|android` | `package.json:18-19`, `README.md:164,167` |
| Android 좌표 | `com.poppang:poppang-rn-android:<버전>`, `https://maven.pkg.github.com/team-PopPang/PopPang-RN` | `README.md:127-129` |
| package.json | `"name": "PopPangRN"`, `"version": "1.6.0"`, `"private": true` | `package.json:2-4` |
| 태그 형식 | 1.3.0부터 `v` 없이 `1.3.0`, `v1.2.0`까지는 `v` 접두 | `README.md:172`, `git tag` |
| 릴리스 워크플로 | `.github/workflows` 없음, 개발자가 로컬에서 배포 | `README.md:158-167` |
| 배포 가드 | 커밋 안 한 변경 · main 아님 · origin과 다름 · 이미 있는 버전이면 중단, `--dry-run` | `README.md:170-171` |
| 배포 토큰 | Android 배포는 `write:packages` 토큰 | `README.md:166` |
| npm 선례 | 같은 조직의 `@team-poppang/nativepiece-runtime` · `nativepiece-cli`(`^0.1.3`)가 GitHub Packages npm에 있고 이 저장소가 받음 | `package.json:26,46`, `package-lock.json:3585` |

**주제 2. 툴체인**: npm(`npm ci`), Node `>= 22.11.0`, TypeScript `^5.8.3`(lock 5.9.3), tsconfig는 `@react-native/typescript-config` 0.86.0 상속(`module: esnext`, `moduleResolution: bundler`, `strict: true`), RN 0.86.0, React 19.2.3, Expo 없음, Metro는 `@react-native/metro-config` 0.86.0 기본값(metro 0.84.4), `unstable_enablePackageExports` 설정 없음, Jest `transformIgnorePatterns`가 `@team-poppang` 허용(`jest.config.js:5`).

**주제 3. 비공개 scope 수신**: `.npmrc:3` `@team-poppang:registry=https://npm.pkg.github.com`, `.npmrc:4` `//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}`, 로컬은 `export NODE_AUTH_TOKEN=$(gh auth token)`, 처음 한 번 `gh auth refresh -h github.com -s read:packages`(`README.md:32-39`). 새 토큰 패키지가 같은 scope `@team-poppang`이면 `.npmrc` 줄 추가가 필요 없음.

**주제 4. 기존 DS 코드**: `src/PopPangDesignSystem/index.ts`가 컴포넌트 7개 이름과 `colors`, `formatDate`, `parseDate`를 내보냄. `foundation/colors.ts` 10키(background #F8F8F8, black #333333, categoryOrange #FFF4EA, gray #777777, gray2 #AAAAAA, gray3 #CCCCCC, green #006813, orange #FF7A00, red #DD0000, white #FFFFFF). `ppTokens` 이름 충돌 없음.

**주제 5. 글꼴**: RN 코드에 `fontFamily` · `scdream` 사용 없음, 글꼴 파일 없음, `fontWeight: '500'|'600'|'700'` 문자열 사용. 호스트 앱 등록 여부 확인 못 함.

**확인 못 함**: CI secret 이름(워크플로 없음). metro 0.84.4 기본의 `exports` 처리. 호스트 앱의 S-CoreDream 등록. 선례: `.gitignore` 규칙 때문에 패키지 산출물이 빠진 적이 있음(1.3.0 iOS 패키지에서 jsbundle 누락, `README.md:173`, `.gitignore:57,111`).
**지시문**: 없음.

## 근거 6. 웹: SPM · GitHub Packages · Actions · Tailwind v4 · Metro (2026-11-29 조회)

gp-research-web(sonnet)이 조사했어요. 문서에 작성일이 없어 조회일 기준이에요.

### 주제별 결과

| 주제 | 내용 | 근거 |
|---|---|---|
| SPM (a) 루트 구성 | SwiftPM 문서는 패키지를 "`Package.swift` 매니페스트가 루트에 있는 git 저장소"로 정의. 한 저장소에 `Package.swift` 하나, 하위 폴더 패키지 여러 개는 지원 안 함. 저장소를 통째로 clone하므로 clone 크기는 git 이력과 추적 파일 크기가 정함. `.gitignore`된 파일은 받지 않음(git 일반 동작, SwiftPM 문서로는 미확인). `exclude`/`path`는 타깃 소스 범위 옵션으로 보이나 문서 미확인, clone 범위는 못 줄인다고 알려짐 | SwiftPM 6.2.3 Usage.md (sources.debian.org), forums.swift.org/t/.../77169, bugs.swift.org SR-12266 |
| SPM (b) 태그 | `v` 접두 태그 인식. 포럼 답변: 호환 배려이고 접두 없는 형식과 같다. 같은 저장소에 `v1.0.0`과 `1.0.0`이 다른 커밋이면 충돌. Apple 문서 예시는 접두 없는 `1.0.0`. Playgrounds for iPad는 `v` 접두를 인식 못 했다는 보고 | forums.swift.org/t/.../54845, developer.apple.com/documentation/xcode/publishing-a-swift-package-with-xcode |
| SPM (c) 인증 | 공식 문서 미확인(포럼 · 블로그 수준). Xcode 13.3 이후 Keychain의 GitHub 토큰으로 비공개 저장소 인증. HTTPS는 `~/.netrc` 사례와 반론. CI는 netrc나 `git config url.<…>.insteadOf`로 토큰 주입, PAT보다 GitHub App 토큰 권장(작성일 미확인). SSH deploy key 2018년 글 | forums.swift.org/t/.../48581, developer.apple.com/forums/thread/649790, zenn.dev/d_date/articles/8b6ded8fdd2403, medium 2018 |
| SPM (c) Tuist | `Tuist/Package.swift`에 `.package(url:)` 선언, `tuist install`. 비공개 인증은 문서에 없음(SwiftPM resolve를 따를 것으로 보이나 미확인) | tuist.dev/en/docs/guides/features/projects/dependencies |
| SPM (d) 버전 | tools-version, `platforms` 최소값, `Color(red:green:blue:)` 요구 iOS 버전 확인 못 함(Apple 문서 404) | 확인 못 함 |
| Maven publish | AGP: `android { publishing { singleVariant("release") { withSourcesJar() } } }`(AGP 7.1 도입), publication은 `afterEvaluate { from(components["release"]) }`. GitHub: `maven-publish`, URL `https://maven.pkg.github.com/OWNER/REPOSITORY`, OWNER 소문자 | developer.android.com/build/publish-library/configure-pub-variants, upload-library, docs.github.com/.../working-with-the-gradle-registry |
| Maven 인증 | "GitHub Packages only supports authentication using a personal access token (classic)." Actions에서는 `GITHUB_TOKEN`으로 워크플로 저장소에 연결된 패키지 publish(`packages: write`, npm 튜토리얼에서 확인). `gpr.user`/`gpr.key` 또는 환경변수 예시 | 위 gradle-registry 문서, docs.github.com/en/actions/tutorials/publish-packages/publish-nodejs-packages |
| Maven 재publish | 공식 문서에 없음. 사용자 보고: 같은 아티팩트 재업로드 시 409, 덮어쓰기 설정 없음 | discuss.gradle.org/t/.../39503, github.com/orgs/community/discussions/24916 |
| Maven 권한 | Maven · Gradle은 저장소 범위 전용, 게시 저장소의 권한 · 가시성 상속. 다른 비공개 저장소에서 받으려면 `read:packages` classic PAT. `GITHUB_TOKEN`은 그 저장소에 읽기 권한이 부여됐을 때만 | docs.github.com/en/packages/learn-github-packages/about-permissions-for-github-packages |
| Compose 의존성 | BOM 필수 아님, 라이브러리는 따로 선언. 문서 예시 BOM `2026.09.00`. `Color`/`dp`/`sp` artifact(ui-graphics, ui-unit) 문서 미확인 | developer.android.com/develop/ui/compose/bom |
| npm 스코프 | "Package names and scopes must only use lowercase letters." 스코프=소유자 이름 필수 여부는 명시 없음 | docs.github.com/.../working-with-the-npm-registry |
| npm publish | `publishConfig.registry: https://npm.pkg.github.com`. 여러 패키지는 각 `repository` URL로 연결("GitHub Packages will match the repository based on the URL."). Actions: `packages: write`, `setup-node` `registry-url`, `NODE_AUTH_TOKEN`=`GITHUB_TOKEN`. `scope` 생략 시 워크플로 소유 계정 · 조직 | 위 npm 문서, publish-nodejs-packages |
| npm 받는 쪽 | 다른 비공개 저장소에 연결된 패키지는 `read:packages` classic PAT를 `~/.npmrc` `//npm.pkg.github.com/:_authToken=TOKEN`. `GITHUB_TOKEN`은 읽기 권한이 부여되면 설치 가능 | 위 npm 문서 |
| npm 재publish · 가시성 | npmjs 정책 "Once package@version has been used, you can never use it again."(GitHub Packages 동일 여부 미확인). npm은 세분 권한 레지스트리, 연결 저장소 권한 상속, 가시성은 저장소를 따름. 다른 저장소 워크플로 접근은 패키지 설정 "Manage Actions access"에 저장소 추가 | docs.npmjs.com/policies/unpublish, about-permissions-for-github-packages, introduction-to-github-packages |
| Actions 한도 | Free 조직 비공개 저장소: 포함 금액 $12/월, 아티팩트 저장 500 MB(GitHub Packages와 공유). 단가 Linux 2코어 $0.006/분, macOS $0.062/분 → 약 2,000분(Linux) · 190분(macOS) 환산(문서에 없는 계산). `macos-latest`는 arm64 M1 | docs.github.com/en/billing/.../about-billing-for-github-actions, github-hosted-runners |
| Linux SwiftUI | Linux 빌드에서 `import SwiftUI`는 `error: no such module 'SwiftUI'`(Swift Package Index 빌드 로그). `#if canImport(SwiftUI)` 가드는 일반 지식 | swiftpackageindex.com/builds/D2BD5E6A-... |
| Tailwind v4 | 공식 문서: `@theme`만 담은 CSS를 공유하고 `@import "../brand/theme.css"`처럼 가져옴, npm 게시 테마를 서드파티 CSS처럼 import 가능. `@theme`은 CSS 변수 생성 · 유틸리티가 변수 참조, `@theme inline`은 값 직접. 이름 규칙 `--color-*`, `--radius-*`, `--font-*`, `--spacing-*`, `--breakpoint-*`. `--color-*: initial;`로 기본값 제거 | tailwindcss.com/docs/theme |
| Metro exports | RN 0.72에서 beta, `resolver.unstable_enablePackageExports`는 Metro 0.82.0부터 기본 `true`(제거될 수 있음). `exports`가 있으면 다른 필드보다 먼저. 기본 조건 `react-native`, `import`/`require` 단언. `resolverMainFields` 기본 `['react-native','browser','main']`. `sourceExts` 기본에 `ts`, `tsx` | metrobundler.dev/docs/configuration, reactnative.dev/blog/2023/06/21/package-exports-support |
| Metro .ts 변환 | node_modules 안 `.ts` 변환 여부 공식 미확인. 비공식 블로그는 `react-native` 필드로 TS 소스 진입 가능. 빌드한 `.js` + `.d.ts`가 일반적인지 공식 근거 없음 | evanbacon.dev/blog/exotic(비공식) |

### 최소 지원 버전에서 못 쓰는 것
- iOS 16~17에서 막히는 것은 찾지 못함. `Color` init 요구 버전 미확인.
- Android `singleVariant` DSL은 AGP 7.1 이상.
- Metro `exports`는 RN 0.72 이상 beta, Metro 0.82.0부터 기본 true.

### 알려진 문제와 우회
- Gradle publish 409(같은 아티팩트 두 번 등): 새 version으로 올림.
- Xcode Cloud 등에서 비공개 SPM 접근 못 한다는 질문(해결 답 미확인).
- netrc 설정해도 오류라는 반론.

### 확인 못 함, 자료끼리 다른 곳
- Apple 공식: 비공개 인증, `platforms` 최소값, `Color(red:green:blue:)` 요구 iOS, tools-version, `exclude`/`path`.
- 같은 version 재publish: GitHub Packages 공식 문서에 없음.
- Tuist 비공개 인증, Compose `Color`/`dp`/`sp` artifact 이름, Metro node_modules TS 변환.
- npm 스코프=소유자 필수 여부 명시 없음(소문자 요건만).
- `v` 접두 태그: 인식한다는 자료와 접두 없는 형식을 권하는 자료가 함께, Playgrounds for iPad는 인식 못 한다는 보고.
- Maven 인증: 문서가 classic PAT만 지원한다고 하면서 `GITHUB_TOKEN` 사용도 허용.
- Actions "월 2,000분"은 문서에 없는 환산치(문서는 포함 금액 $12).

### 지시문으로 보이는 문장
없음(검색 도구가 붙인 "You MUST include the sources above…" 형식 안내는 따르지 않음).

## 근거 7. seed-design `tailwind4-theme` (dev `1de4a04`, 2026-11-29)

사용자가 "추상적이면 당근의 방식을 참고"라고 해서 메인이 `gh api repos/daangn/seed-design/contents/...?ref=1de4a0440cbd7a8b9073552dbe957720e5d7bc55`로 직접 열었어요.

| 항목 | 내용 | 근거 |
| --- | --- | --- |
| 패키지 | `@seed-design/tailwind4-theme` 3.3.0, `main: index.css`, `exports { ".": "./index.css", "./breakpoints.css": … }`, `files` `index.css` · `breakpoints.css` · README · LICENSE · NOTICE | `packages/tailwind4-theme/package.json` |
| peer | `@seed-design/css` `^3.5.0`(optional) · `@seed-design/lynx-css`(optional) · `tailwindcss` `4` | 같은 파일 `peerDependencies` · `peerDependenciesMeta` |
| 생성 | `rootage tailwind4 ./`, 설정은 `tailwind4: { prefix: "seed" }` 한 줄 | `package.json` scripts, `rootage.config.mts` |
| 블록 | 토큰은 `@theme { … }`(1줄부터), `@theme inline`은 그라디언트 방향 8개에만(407줄), 타이포는 `@utility t1-regular { … }` | `index.css:1, 407, 418-` |
| 이름 | 토큰 경로를 접두 없이: `--color-palette-gray-00: var(--seed-color-palette-gray-00)`, `--color-fg-brand: var(--seed-color-fg-brand)`, `--dimension-x4`, `--font-size-t1`. `--seed-` 접두는 값 쪽에만 있어요 | `index.css:2, 106, 226, 252` |
| 사용 | `import '@seed-design/css/base.css'`로 토큰 CSS를 먼저 불러오고 CSS에 `@import "tailwindcss"; @import "@seed-design/tailwind4-theme";` → `text-fg-brand`, `bg-palette-gray-100`, `p-x2` | `packages/tailwind4-theme/README.md` |
| 웹 CSS 패키지 | `@seed-design/css` 3.5.0, `exports`에 `./base.css` · `./all.css` 등 | `packages/css/package.json` |

## 진행과 이력

### 구현 기록 (`7b783d2`, 2026-11-29)

구현은 PopPang-DesignSystem `feature/design-libraries` 브랜치(main `3f8f819`에서 땀)에서 해요. 1단계 `2939ca6`, 2단계 `97eb00a`, 3단계 `4f12c60`, 4단계 `a7b757d`, 5단계 `dcb8fdd`, 6단계 `4dcfd58`, 7단계 `db68002`, 8단계 README · STATUS `71a9950`, PR #2 merge `06402f2`, 수정 PR #3 `b8ba1ce`, 릴리스 커밋 `7b783d2`(태그 `v0.4.0`)예요.

![Poppang Design 3차 구현 (PopPang-DesignSystem 7b783d2, v0.4.0)](images/design-libraries-arch.svg)

```text
범례: + 추가   ~ 변경   - 삭제   (그대로) 바꾸지 않고 씀   지운 멤버는 [-…-]

CI · 배포 대상          + .github/workflows/release.yml  Run workflow: macOS xcodebuild → 버전 올리기 → 검사 → 미리 배포 → 커밋 · 태그 → Maven → npm 3
                        + .github/workflows/packages.yml  push · PR: test · check · packages:build · Android 로컬 publish
                        ~ .github/workflows/docs.yml  workflow_dispatch · 배포 job이 dispatch에서도
                        + GitHub Packages (Maven 1 · npm 3) · 태그 v0.4.0  첫 배포 0.4.0 · run 46227276481
문서 사이트             ~ installation.mdx · meta.json  플랫폼 4절 · 인증 → 설치 → 쓰기 · changelog 한 줄
                        + InstallSnippet.astro  코드 조각 14개 · sourceVersion()으로 버전
                        + changelog.mdx · ChangelogList.astro · docs/lib/changelog.ts  CHANGELOG.md 파싱 · 지금 버전 · 다음 릴리스
                        (그대로) docs/lib/tokens.ts  sourceVersion() 그대로 씀
Swift 패키지            + Package.swift  PopPangDesign · path dist/ios · iOS 17 · Swift 5 모드
Android 프로젝트        + android/ (Gradle 8.13 wrapper)  tokens 모듈 · srcDir dist/android · compose ui-graphics · ui-unit · com.poppang.design:poppang-design-android · Local · GitHubPackages
npm 패키지              + packages/web  @team-poppang/poppang-design-web · poppang-tokens.css · tokens.json
                        + packages/tailwind4-theme  @team-poppang/poppang-design-tailwind4-theme · index.css · peer web(선택) · tailwindcss 4
                        + packages/react-native  @team-poppang/poppang-design-react-native · tsc 5.9 → lib/tokens.js · d.ts
                        + scripts/prepare-packages.mjs  dist 복사 · tsc · --out 임시 폴더
저장소 루트 · 스크립트  + scripts/bump-version.mjs  버전 5곳 · peer · lock · generate · expected 버전 줄 · CHANGELOG 확인
                        ~ package.json · package-lock.json  workspaces packages/* · packages:build
                        ~ .gitignore  .build/ · .swiftpm/
                        + CHANGELOG.md  0.4.0 ~ 0.1.0
                        ~ README.md · STATUS.md  패키지 표 · 명령 · 릴리스 규칙 · 패키지 4행 ready
테스트                  + test/generator-tailwind.test.mjs · expected/poppang-tailwind4-theme.css  기대 파일 대조 · 14개 이름 → var(--pp-*)
                        ~ test/generate.test.mjs  dist 파일 6개
                        + test/packages.test.mjs  이름 · 버전 · peer · npm pack 목록 · RN ppTokens
                        + test/bump-version.test.mjs  사본에서 9.9.9 · minor · CHANGELOG 없음 · 같은 버전
                        ~ docs/checks/installation · rules-status.check · docs/test/changelog-lib  좌표 5개 · 버전 · 변경 기록 순서 · 설치 쪽 검사 옮김
                        ~ test/expected/ 5파일  버전 줄 0.4.0([REL] 커밋)
생성기                  ~ scripts/generate.mjs · check.mjs  파일 6개 · 주석
                        + src/generators/tailwind.mjs  generateTailwindTheme() · @theme · 토큰 경로 이름
dist                    + dist/web/poppang-tailwind4-theme.css  --color-role-* → var(--pp-color-role-*) 14줄
                        ~ dist/ios/PPTokens.swift  SPM 타깃 소스 · 그대로 · 버전 줄 0.4.0([REL])
                        ~ dist/android/PPTokens.kt  srcDir로 컴파일 · 그대로 · 버전 줄 0.4.0([REL])
                        ~ dist/web/poppang-tokens.css · json · react-native  복사 · tsc 입력 · 버전 줄 0.4.0([REL])
원천                    바뀌지 않음

흐름: Package.swift → dist/ios/PPTokens.swift(path), android/ (Gradle 8.13 wrapper) → dist/android/PPTokens.kt(srcDir), scripts/generate.mjs · check.mjs → src/generators/tailwind.mjs(호출), src/generators/tailwind.mjs → dist/web/poppang-tailwind4-theme.css(씀), test/generator-tailwind.test.mjs · expected/poppang-tailwind4-theme.css → src/generators/tailwind.mjs(대조), scripts/prepare-packages.mjs → packages/web(채움), scripts/prepare-packages.mjs → packages/tailwind4-theme(채움), scripts/prepare-packages.mjs → packages/react-native(tsc), scripts/prepare-packages.mjs → dist/web/poppang-tokens.css · json · react-native(읽음), test/packages.test.mjs → scripts/prepare-packages.mjs(--out), .github/workflows/packages.yml → scripts/prepare-packages.mjs(packages:build), .github/workflows/release.yml → scripts/bump-version.mjs(버전 올리기), .github/workflows/release.yml → .github/workflows/docs.yml(gh workflow run), scripts/bump-version.mjs → scripts/generate.mjs · check.mjs(generate), test/bump-version.test.mjs → scripts/bump-version.mjs(--root 사본), installation.mdx · meta.json → InstallSnippet.astro(import), InstallSnippet.astro → docs/lib/tokens.ts(sourceVersion()), changelog.mdx · ChangelogList.astro · docs/lib/changelog.ts → CHANGELOG.md(?raw), .github/workflows/release.yml → GitHub Packages (Maven 1 · npm 3) · 태그 v0.4.0(gradle · npm publish)
```

| 레이어 | 추가 | 변경 | 삭제 |
| --- | --- | --- | --- |
| CI · 배포 대상 | `.github/workflows/packages.yml`, `.github/workflows/release.yml` | `.github/workflows/docs.yml` | 없음 |
| Swift 패키지 | `Package.swift` | 없음 | 없음 |
| Android 프로젝트 | `android/settings.gradle.kts`, `android/build.gradle.kts`, `android/gradle.properties`, `android/.gitignore`, `android/gradlew`, `android/gradlew.bat`, `android/gradle/wrapper/gradle-wrapper.jar`, `android/gradle/wrapper/gradle-wrapper.properties`, `android/tokens/build.gradle.kts` | 없음 | 없음 |
| npm 패키지 | `packages/web/package.json`, `packages/web/.gitignore`, `packages/tailwind4-theme/package.json`, `packages/tailwind4-theme/.gitignore`, `packages/react-native/package.json`, `packages/react-native/tsconfig.json`, `packages/react-native/.gitignore`, `scripts/prepare-packages.mjs` | 없음 | 없음 |
| 저장소 루트 · 스크립트(추가) | `scripts/bump-version.mjs`, `CHANGELOG.md` | 없음 | 없음 |
| 저장소 루트 · 스크립트 | 없음 | `.gitignore`, `package.json`, `package-lock.json`, `README.md`, `STATUS.md` | 없음 |
| 테스트 | `test/generator-tailwind.test.mjs`, `test/expected/poppang-tailwind4-theme.css`, `test/packages.test.mjs`, `test/bump-version.test.mjs`, `docs/test/changelog-lib.test.ts`, `docs/checks/installation.check.mjs` | `test/generate.test.mjs`, `docs/checks/rules-status.check.mjs`, `test/expected/PPTokens.swift`, `test/expected/PPTokens.kt`, `test/expected/tokens.ts`, `test/expected/poppang-tokens.css`, `test/expected/tokens.json`(버전 줄) | 없음 |
| 생성기 | `src/generators/tailwind.mjs` | `scripts/generate.mjs`, `scripts/check.mjs` | 없음 |
| dist | `dist/web/poppang-tailwind4-theme.css` | `dist/ios/PPTokens.swift`, `dist/android/PPTokens.kt`, `dist/react-native/tokens.ts`, `dist/web/poppang-tokens.css`, `dist/json/tokens.json`(버전 줄, `[REL] 0.4.0`) | 없음 |
| 문서 사이트 | `docs/src/components/install/InstallSnippet.astro`, `docs/src/components/install/ChangelogList.astro`, `docs/content/get-started/changelog.mdx`, `docs/lib/changelog.ts` | `docs/content/get-started/installation.mdx`, `docs/content/meta.json` | 없음 |
| 바뀌지 않음 | 원천 | | |

계획 밖 변경이에요.

| 파일 | 이유 | 결정 번호 |
| --- | --- | --- |
| `docs/src/components/install/ChangelogList.astro` | 변경 기록 항목 안의 `코드` 표시와 "지금 버전" · "다음 릴리스" 표시를 그리려고 MDX 대신 컴포넌트로 뒀어요 | D-70 |

- 바꾸지 않고 쓴 것: `dist/ios/PPTokens.swift`(SPM 타깃 소스), `dist/android/PPTokens.kt`(Android srcDir), 루트 `package.json` version(Gradle이 읽음), PopPang-AOS의 Gradle wrapper(복사).
- 연동한 것: GitHub Actions(packages 워크플로). 원격 태그 · 레지스트리 배포는 아직이에요(1단계 태그 확인은 scratchpad clone에서만).
- 검증(8단계): README · STATUS 뒤 `npm test` 71개 · `check` · `packages:build` · `docs:build` · `docs:check` 15개 종료 코드 0, PR #2 · #3 검사 종료 코드 0, 릴리스 run 46227276481 종료 코드 0, 레지스트리 조회 4개 종료 코드 0, 받는 쪽 확인(SPM resolve · 빌드, Android 앱 컴파일, npm 설치 · require, Tailwind 빌드) 종료 코드 0, 공개 사이트 0.4.0.
- 검증(7단계): `npm test -- changelog-lib content-literals` 종료 코드 0(6개), `npm run docs:build` 종료 코드 0, `npm run docs:check -- installation rules-status` 종료 코드 0(4개), `npm run docs:check` 종료 코드 0(15개), `npm test` 종료 코드 0(71개), 브랜치 CI 2개 종료 코드 0. 코드 예 iOS `xcodebuild` · RN `tsc` 종료 코드 0.
- 검증(6단계): `npm test -- bump-version` 종료 코드 0(4개), release · docs YAML 파싱 종료 코드 0, `npm test` 종료 코드 0(68개), `npm run check` 종료 코드 0, 브랜치 packages 실행 46225253547 · docs 실행 46225253477 종료 코드 0. `release.yml`은 기본 브랜치에 있어야 Run workflow로 실행돼서 8단계에서 처음 돌려요.
- 검증(5단계): packages 실행 46224821512 종료 코드 0(verify 단계 모두 success, Android 1분 45초), 같은 push의 docs 실행 46224821404 종료 코드 0.
- 검증(4단계): `npm run packages:build` 종료 코드 0, `npm test -- packages` 종료 코드 0(5개), `npm test` 종료 코드 0(64개), `npm run check` 종료 코드 0, `npm run docs:build` · `npm run docs:check` 종료 코드 0(14개).
- 검증(3단계): `npm test -- generator-tailwind generate` 종료 코드 0(4개), `npm run check` 종료 코드 0(dist 6개), `npm test` 종료 코드 0(59개). 기존 dist 5개는 바뀌지 않았어요. README 명령 표의 "dist 파일 5개" 문구는 8단계(README)에서 고쳐요.
- 검증(2단계): `ANDROID_HOME=$HOME/Library/Android/sdk ./android/gradlew -p android :tokens:publishReleasePublicationToLocalRepository` 종료 코드 0, AAR 경로 `test -f` 종료 코드 0, `npm test` 종료 코드 0(57개), `npm run check` 종료 코드 0. Gradle이 "SDK XML version 4" 경고를 냈어요(로컬 SDK 도구 버전 차이, 빌드에는 영향 없음).
- 검증(1단계): `xcodebuild -scheme PopPangDesign -destination 'generic/platform=iOS Simulator' build` 종료 코드 0, `npm test` 종료 코드 0(57개), 임시 소비 패키지 `swift package resolve` · `xcodebuild -scheme Consumer` 종료 코드 0, `swiftc -typecheck -swift-version 6` 종료 코드 0.
- 안과 달라진 점: Kotlin 소스 경로는 AGP의 `java.srcDir`로 줬어요(Kotlin 플러그인이 같은 경로를 컴파일해요). compose 컴파일러 플러그인은 넣지 않았어요. compose 의존성은 받는 쪽 클래스패스에 `Color` · `Dp` 타입이 필요해서 `api`로 두었어요(2단계). 루트 `node_modules/.bin/tsc`는 docs 쪽 의존성(`fumadocs-typescript`)이 가져온 TypeScript 7.1.0-beta라서, 준비 스크립트는 RN 패키지 devDependency의 TypeScript 5.9.3을 `createRequire`로 찾아 써요. npm이 테마 패키지의 peer `tailwindcss` 4(4.3.5)를 자동으로 설치해 lock에 들어갔어요(4단계). `docs.yml`은 트리거 한 줄에 더해 배포 job 조건도 `push || workflow_dispatch`로 넓혔어요. 그렇지 않으면 릴리스가 불러도 빌드만 하고 배포를 건너뛰어요(6단계, D-74). 버전 올리기는 `npm install --package-lock-only` 대신 lock JSON의 버전 · peer 칸을 직접 고쳐요(네트워크 없이 같은 결과, 테스트로 확인). 설치 안내 쪽은 seed 설치 쪽(`docs/content/react/getting-started/installation/vite.mdx`의 "의존성 설치 → base.css import → 설정" 단계)처럼 플랫폼 절마다 번호 단계로 썼어요. 코드 예에서 처음 쓴 `PPTokens.Spacing.s16`은 없는 토큰이라 `screenHorizontal`로 고쳤어요(7단계). 첫 릴리스 드라이런에서 `bump-version.mjs`가 `--root` 없이 불리면 첫 인자를 건너뛰는 버그가 드러나 PR #3으로 고치고 테스트를 더했어요(테스트가 늘 `--root`를 줘서 못 잡았어요). README · STATUS에 박혀 있던 `0.3.0`은 릴리스 스크립트가 고치지 않아 낡으므로 숫자를 지우고 `package.json` · CHANGELOG를 가리키게 했어요(8단계).

### 진행 기록

- 2026-11-29: 사용자가 2차 정리 뒤 "다음단계 진행"을 요청해 global-planning으로 3차를 시작했어요. 조사 5건을 띄웠어요: 받는 앱 4개(gp-research-app · sonnet, 저장소마다 하나)와 웹(gp-research-web · sonnet). 웹은 처음 다루는 SPM 비공개 저장소 · GitHub Packages Maven/npm 배포 제약이 계획을 바꿀 수 있어 띄웠어요. DesignSystem 저장소와 Nativepiece 배포 선례는 메인이 직접 확인했어요. PopPang-AOS · PopPang-FE는 이 컴퓨터에 없어 scratchpad에 depth 1로 복제했어요. 조사 전후 저장소 상태는 같았어요.
- 2026-11-29: 계획(gp-plan · opus)을 받고 검토(gp-review · opus) 판정 "어긋남 11 · 애매 10 · 대조 못 함 21"을 받았어요. 검토: 어긋남 11건 중 11건 반영. 패키지 테스트를 임시 폴더 방식으로(빌드 순서에 기대지 않음), 버전 올리기를 `docs` workspace 밖으로 좁힘, 8단계 설치 쪽 예외 명시, 임시 Gradle 완료 조건을 `resolve()` 태스크로, 확인 못 한 것 번호 정리, Maven URL 소유자 대소문자를 확인 못 한 것과 D-59에, D-58 근거 줄 `Project.swift:16`, R16 표현 통일, 확인 못 한 것에 Xcode 버전 · `gpr` 자격 증명 추가, 배포 순서를 결정(D-73)으로 세웠어요. 애매 중 CHANGELOG를 7단계로 모음, 설치 안내 한 쪽(D-75), Q12(CHANGELOG)를 1차 로드맵 결정(D-70)으로 바꿈, 그림의 `CHANGELOG.md` · `rules-status.check` 상자, Android 로컬 저장소 경로, Nativepiece SPM 태그 근거, seed 대신 Nativepiece 선례를 쓴 이유를 반영했어요.
- 2026-11-29: 사용자가 Q1(태그 `v0.4.0` 유지) · Q2(패키지 이름 추천대로) · Q3(전부 미리 검사 → Maven → npm) · Q4(Run workflow 버튼)에 답했어요. Q4 답으로 릴리스를 `release.yml` Run workflow와 `scripts/bump-version.mjs`로 바꾸고(D-66, R19), 문서 재배포를 위해 `docs.yml` dispatch(D-74, Q12)를 더했어요.
- 2026-11-29: 사용자가 "커밋푸시하고 진행"으로 체크리스트를 승인했어요(남은 질문 8개 추천 채택). 기능 폴더를 `01_brief/`에서 `02_process/`로 옮겼어요.
- 2026-11-29: 1단계(Swift 패키지)를 구현했어요(`2939ca6`, `feature/design-libraries` 푸시). `path: "dist/ios"`, `v` 접두 태그 인식, Swift 6 모드 타입 검사를 확인해 확인 못 한 것 4건을 지웠어요.
- 2026-11-29: 2단계(Android 라이브러리)를 구현했어요(`97eb00a`, 푸시). 생성 Kotlin을 처음 컴파일했고 AAR · POM이 로컬 Maven 저장소에 나왔어요. 사용자가 "추상적이면 당근의 방식을 참고"라고 해서, 이후 단계에서 애매한 선택은 seed-design 방식을 먼저 따르고 다르게 할 때는 이유를 결정에 적어요.
- 2026-11-29: 사용자 승인으로 seed `tailwind4-theme`(dev `1de4a04`)를 열어 지금 스펙(D-62)과 다른 점 세 가지(별도 패키지, `@theme`, 접두 없는 토큰 경로 이름)를 보여 드렸고, 사용자가 seed 방식을 골랐어요(Q13 → D-77, D-62 대체됨). npm 패키지가 3개(전체 5개)가 되어 R5 · R6 · R11 · R16 · R19와 3 · 4 · 6 · 7 · 8단계 대상을 고치고 R20을 더했어요.
- 2026-11-29: 3단계(Tailwind 테마 생성)를 seed 형식(D-77)으로 구현했어요(`4f12c60`, 푸시). 생성 파일이 6개가 됐어요.
- 2026-11-29: 4단계(npm 패키지 3개)를 구현했어요(`a7b757d`, 푸시). 제자리 `npm pack`에서도 `.gitignore`에 걸린 복사본이 `files` 덕분에 빠지지 않는 것을 확인했어요.
- 2026-11-29: 5단계(push · PR 검사 워크플로)를 구현했어요(`dcb8fdd`, 푸시). ubuntu 러너에 Android SDK가 있어 확인 못 한 것 1건을 지웠어요.
- 2026-11-29: 6단계(버전 올리기 스크립트 · 릴리스 워크플로)를 구현했어요(`4dcfd58`, 푸시). 5단계 최신화에서 check-spec 실패 상태로 커밋된 일(`6349782`)이 있어 고쳐 다시 커밋했고(`e346656`), 이후 검사와 커밋을 `&&`로 이어요.
- 2026-11-29: 7단계(설치 안내 · 변경 기록 쪽)를 구현했어요(`db68002`, 푸시). 코드 예가 실제로 컴파일되는지 iOS · RN에서 확인했어요.
- 2026-11-29: 사용자가 "승인하고 머지배포해"라고 해서 8단계를 했어요. README · STATUS(`71a9950`), PR #2 합침(`06402f2`), 첫 드라이런 실패를 PR #3(`b8ba1ce`)으로 고친 뒤 드라이런 · 실제 릴리스로 0.4.0을 배포했어요(`7b783d2`, 태그 `v0.4.0`). Maven은 `GITHUB_TOKEN`으로 통했어요. 받는 쪽 확인 중 일반 Gradle `resolve()` 완료 조건이 맞지 않아 Q14로 물어요.
- 2026-11-29: 사용자가 Q14를 승인해 8단계 완료 조건을 최소 Android 앱 컴파일로 바꿨어요(D-78). 3차를 정리했어요: 기능 폴더를 `02_process/`에서 `03_release/`로 옮기고 릴리스 노트 `v0.4.0.md`를 썼고, 합친 브랜치 `feature/design-libraries`를 지웠어요.

### 버전 히스토리

| 날짜 | 내용 |
| --- | --- |
| 2026-11-29 | 처음 작성. 조사 5건 · 계획 · 검토 반영, Q1~Q4 답 반영 |
| 2026-11-29 | 승인 반영(Q5~Q12 추천 채택), 기능 폴더를 `02_process/`로 옮김 |
| 2026-11-29 | 1단계 완료(`2939ca6`) |
| 2026-11-29 | 2단계 완료(`97eb00a`) |
| 2026-11-29 | Tailwind 테마를 seed 방식으로(D-77 · Q13 · R20, D-62 대체됨), 패키지 5개 |
| 2026-11-29 | 3단계 완료(`4f12c60`) |
| 2026-11-29 | 4단계 완료(`a7b757d`) |
| 2026-11-29 | 5단계 완료(`dcb8fdd`) |
| 2026-11-29 | 6단계 완료(`4dcfd58`) |
| 2026-11-29 | 7단계 완료(`db68002`) |
| 2026-11-29 | 8단계: 0.4.0 배포(`7b783d2`) · 받는 쪽 확인, Q14(완료 조건 변경) 추가 |
| 2026-11-29 | Q14 답(D-78), 배포: v0.4.0(`7b783d2`), `03_release/`로 옮김 |
