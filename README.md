# PopPang-DesignSystem

Poppang Design의 토큰 원천 · 생성기 · 문서 사이트 · 패키지예요. 당근 SEED Design처럼 토큰 원천 하나에서 iOS · Android · React Native · 웹 코드를 만들고, 문서 사이트에서 렌더링해 보여 주고, 패키지 8개로 조직 안에 배포해요. 기본 컴포넌트(Button · Chip)는 문서에서 웹 라이브 미리보기와 플랫폼별 코드로 보여 주고, 앱 세 플랫폼도 패키지로 받거나 소스를 복사해 쓸 수 있어요. 다음 단계에서 MCP로 키워요.

문서 사이트: https://team-poppang.github.io/poppang-design/ · 설치 안내: https://team-poppang.github.io/poppang-design/get-started/installation/ · 변경 기록: [CHANGELOG.md](CHANGELOG.md)

| 플랫폼 | 패키지 | 받는 곳 |
| --- | --- | --- |
| iOS | `PopPangDesign`(SPM, 이 저장소 루트 `Package.swift`), product `PopPangDesign` · `PopPangDesignComponents` | git 태그 `vX.Y.Z` |
| Android | `com.poppang.design:poppang-design-android`, `com.poppang.design:poppang-design-android-components` | GitHub Packages Maven |
| 웹 | `@team-poppang/poppang-design-web`, `@team-poppang/poppang-design-tailwind4-theme`, `@team-poppang/poppang-design-react`(Button · Chip) | GitHub Packages npm |
| React Native | `@team-poppang/poppang-design-react-native`, `@team-poppang/poppang-design-react-native-components` | GitHub Packages npm |

- 앱 세트(`tokens/app/`): iOS · Android · React Native가 같이 쓰는 값이에요. iOS 기준으로 색 · 크기 · 글꼴을 통일해요. React Native 화면은 iOS · Android 앱 안에 들어가서 같은 값을 써요.
- 웹 세트(`tokens/web/`): 웹만 쓰는 값이에요. 앱 세트와 이름이 같아도 값은 독립이에요.
- 값은 앱 코드에서 스크립트로 가져오지 않아요. AI가 코드를 분석해 만든 후보 표(토큰 `analysis/candidates.md`, 컴포넌트 `analysis/component-candidates.md`)에서 사람이 채택 · 수정한 것만 원천에 들어가요.
- 컴포넌트(`components/app/` · `components/web/`): seed 형식 스펙이에요. 웹은 React 패키지로 배포해요. 앱(iOS · Android · React Native)은 플랫폼 컴포넌트 패키지로 받거나, 같은 소스(`docs/registry/`)를 복사해 직접 코딩해요. 패키지 소스가 곧 `docs/registry/`예요.
- 기획과 결정: 이 저장소 `planning/`의 `planning/01_design-system-tokens`(1차 토큰) · `planning/02_design-docs-site`(2차 문서 사이트) · `planning/03_design-libraries`(3차 라이브러리) · `planning/04_design-components`(4차 컴포넌트) · `planning/05_design-app-components`(5차 앱 컴포넌트 패키지) · `planning/06_design-home-components`(6차 홈 화면 컴포넌트, 기획 중) 기능 폴더의 `tech-spec.md`(같은 내용 `tech-spec.html`)

## 명령

Node 24 이상이 필요해요(`.nvmrc`).

| 명령 | 하는 일 |
| --- | --- |
| `npm install` | 의존성 설치 |
| `npm test` | 전체 테스트(원천 검사, 후보 표 일치, 생성기, 통일 검사, generate · check, 이 문서의 표) |
| `npm run generate` | 원천(토큰 · 컴포넌트 스펙)을 검사하고 `dist/` 파일 8개를 다시 만들어요. 검사가 실패하면 쓰지 않아요 |
| `npm run check` | `dist/`가 원천에서 다시 만든 결과와 같은지 봐요. 다르면 종료 코드 1 |
| `npm run docs:dev` | 문서 사이트 개발 서버(http://localhost:4321/poppang-design/) |
| `npm run docs:build` | 문서 사이트를 `docs/out/`에 빌드해요 |
| `npm run packages:build` | npm 패키지 5개(`packages/*`)를 dist · docs/registry에서 채워요(복사 · RN · React · RN 컴포넌트는 tsc) |
| `npm run snippets:check` | 문서 코드 탭의 웹 · React Native 코드를 tsc로 검사해요 |
| `node scripts/check-snippets.mjs --swift` | 문서 SwiftUI 코드를 typecheck해요(macOS · Xcode) |
| `./android/gradlew -p android :snippets:compileReleaseKotlin` | 문서 Compose 코드를 컴파일해요(배포하지 않는 모듈) |
| `./android/gradlew -p android :tokens:publishReleasePublicationToLocalRepository :components:publishReleasePublicationToLocalRepository` | Android AAR 두 개(토큰 · 컴포넌트)를 `android/build/local-repo`에 만들어요(로컬은 `ANDROID_HOME` 필요) |
| `xcodebuild -scheme PopPangDesign -destination 'generic/platform=iOS Simulator' build` | SPM 토큰 product를 빌드해요. 컴포넌트는 `-scheme PopPangDesignComponents` |
| `node scripts/bump-version.mjs <patch\|minor\|major\|X.Y.Z>` | 버전 · lock · dist · 테스트 기대 파일 버전 줄을 함께 올려요. 보통은 릴리스 워크플로가 불러요 |
| `npm run docs:check` | 빌드한 `docs/out/`을 검사해요(쪽 · 토큰 앵커 83개 · 스와치 · JSON 바이트 · 링크). `docs:build` 뒤에 돌려요. 이름으로 거를 수 있어요(`npm run docs:check -- color`) |

## 폴더

```text
analysis/candidates.md   AI 코드 분석 후보 표(판정: 채택 · 수정 · 제외)
analysis/component-candidates.md 컴포넌트 후보 표(같은 판정)
components/app/ · components/web/ 컴포넌트 스펙(seed ComponentSpec 형식, Button · Chip, 앱 세트에 홈 화면 10개 · 공용 18개)
tokens/app/              앱 세트 원천(Rootage 형식 YAML 7개)
tokens/web/              웹 세트 원천(YAML 4개)
src/model/               원천 읽기 · 검사(alias · 모드 · 이름 · 지원 플랫폼)
src/generators/          Swift · Kotlin · React Native · CSS · Tailwind 테마 · JSON · 컴포넌트(JSON · CSS) 생성기
scripts/                 generate · check · prepare-packages · bump-version · check-snippets
dist/ios/PPTokens.swift  앱 세트 → SwiftUI (앱 코드 의존 없음)
dist/android/PPTokens.kt 앱 세트 → Compose (com.poppang.design.tokens)
dist/react-native/tokens.ts 앱 세트 → React Native (ppTokens, as const)
dist/web/poppang-tokens.css 웹 세트 → :root --pp-* (rem)
dist/web/poppang-tailwind4-theme.css 웹 세트 → Tailwind v4 @theme (seed tailwind4-theme 형식)
dist/json/tokens.json    두 세트 · 값 · alias 체인 · 지원 플랫폼 · 세 플랫폼 이름
dist/json/components.json 컴포넌트 · 세트별 platforms · schema · 정의(토큰 참조 + 값)
dist/web/poppang-components.css 웹 컴포넌트 CSS(.pp-button · .pp-chip)
planning/                기획과 결정(차수별 tech-spec.md · tech-spec.html)
docs/                    문서 사이트(npm workspace, Astro + Fumadocs)
docs/content/            쪽 MDX와 meta.json(사이드바 순서, 컴포넌트는 종류별 묶음 docs/lib/component-kinds.ts)
docs/src/components/     토큰 표 · 스와치 · 타이포 견본 · 플랫폼 지원 표 · 컴포넌트 예제 카드
docs/src/fonts/pretendard/  문서 글꼴 Pretendard 1.3.9(나눈 woff2 92개 · SIL OFL 1.1 LICENSE.txt)
docs/examples/           컴포넌트 예제(web · ios · android · react-native)
docs/registry/           컴포넌트 소스(ios · android · react-native · web). 패키지 소스이자 직접 코딩 원문. 문서 미리보기는 web 코드로 그려요
docs/lib/                tokens.json · components.json · STATUS.md · 예제를 읽는 함수
docs/checks/             빌드 결과 검사(npm run docs:check)
Package.swift            SPM 패키지 PopPangDesign(타깃 소스 dist/ios)
android/                 Android 라이브러리(Gradle wrapper, tokens 모듈이 dist/android를, components 모듈이 docs/registry/android를 컴파일, snippets는 문서 예제 컴파일 확인용)
packages/                npm 패키지 web · tailwind4-theme · react-native · react · react-native-components(복사본 · lib/은 git에 넣지 않음)
CHANGELOG.md             버전별 변경. 릴리스는 이 파일에 ## X.Y.Z 절이 있어야 나가요
.github/workflows/docs.yml  검사 · 빌드 · main push 때 공개 저장소 Pages 배포
.github/workflows/packages.yml  push · PR 때 패키지 검사(테스트 · check · packages:build · snippets:check · Android 빌드 · snippets 컴파일)
.github/workflows/release.yml  Run workflow 릴리스(버전 올리기 → 검사 → 태그 → Maven → npm → 문서 재배포)
```

## 규칙

- 생성 파일을 직접 고치지 않는다. `dist/`는 `npm run generate`로만 바꿔요. 머리 주석과 `$generated`에 원천 버전(`package.json` version)이 들어가요.
- 원천에 토큰을 더하거나 값을 바꾸려면 먼저 `analysis/candidates.md`에 행을 두고 판정을 정해요. 원천은 후보 표의 채택 · 수정 행과 같아야 해요(`npm test -- candidates-sync`).
- 토큰 이름은 `$<종류>.<분류>.<이름>`이고 iOS 이름을 kebab-case로 바꿔 써요(`mainOrange` → `main-orange`). CSS 변수는 `--pp-<종류>-<분류>-<이름>`이에요.
- 다크 모드는 아직 값이 없어요. `color` 컬렉션 모드는 `theme-light` 하나예요.
- 문서 쪽 MDX에는 토큰 값(hex · px)을 직접 쓰지 않아요. 컴포넌트가 `dist/json/tokens.json`에서 꺼내요(`npm test -- content-literals`).
- 문서 사이트는 main push 때 CI가 `docs/out`을 공개 저장소 `team-PopPang/poppang-design`에 올려 GitHub Pages로 게시해요. 이 저장소와 후보 표는 비공개 그대로예요. 인증은 그 저장소의 deploy key와 이 저장소 secret `PAGES_DEPLOY_KEY`예요.
- 릴리스는 Actions의 Run workflow(`release.yml`)로 해요. 먼저 `CHANGELOG.md`에 `## X.Y.Z` 절을 적고, `dry_run`으로 확인한 뒤 실제로 돌려요. 패키지 8개가 같은 버전으로 나가고, 같은 버전은 다시 배포할 수 없어서 실패하면 다음 patch로 가요.

## 통일 표

### 1. 앱 세트 (iOS · Android · React Native 공통)

| 토큰 | 값 | Swift | Kotlin | React Native | 설명 |
| --- | --- | --- | --- | --- | --- |
| `$color.palette.main-orange` | `#FF7A00` | `PPTokens.Palette.mainOrange` | `PPPalette.mainOrange` | `ppTokens.palette.mainOrange` |  |
| `$color.palette.sub-orange2` | `#FFF6ED` | `PPTokens.Palette.subOrange2` | `PPPalette.subOrange2` | `ppTokens.palette.subOrange2` |  |
| `$color.palette.main-black` | `#333333` | `PPTokens.Palette.mainBlack` | `PPPalette.mainBlack` | `ppTokens.palette.mainBlack` |  |
| `$color.palette.sub-black` | `#000000` | `PPTokens.Palette.subBlack` | `PPPalette.subBlack` | `ppTokens.palette.subBlack` |  |
| `$color.palette.main-gray` | `#777777` | `PPTokens.Palette.mainGray` | `PPPalette.mainGray` | `ppTokens.palette.mainGray` |  |
| `$color.palette.main-gray2` | `#AAAAAA` | `PPTokens.Palette.mainGray2` | `PPPalette.mainGray2` | `ppTokens.palette.mainGray2` |  |
| `$color.palette.main-gray3` | `#CCCCCC` | `PPTokens.Palette.mainGray3` | `PPPalette.mainGray3` | `ppTokens.palette.mainGray3` |  |
| `$color.palette.main-gray4` | `#F8F8F8` | `PPTokens.Palette.mainGray4` | `PPPalette.mainGray4` | `ppTokens.palette.mainGray4` |  |
| `$color.palette.main-gray5` | `#EEEEEE` | `PPTokens.Palette.mainGray5` | `PPPalette.mainGray5` | `ppTokens.palette.mainGray5` |  |
| `$color.palette.main-white` | `#F1F1F1` | `PPTokens.Palette.mainWhite` | `PPPalette.mainWhite` | `ppTokens.palette.mainWhite` |  |
| `$color.palette.sub-white` | `#FFFFFF` | `PPTokens.Palette.subWhite` | `PPPalette.subWhite` | `ppTokens.palette.subWhite` |  |
| `$color.palette.main-red` | `#DD0000` | `PPTokens.Palette.mainRed` | `PPPalette.mainRed` | `ppTokens.palette.mainRed` |  |
| `$color.palette.main-green` | `#006813` | `PPTokens.Palette.mainGreen` | `PPPalette.mainGreen` | `ppTokens.palette.mainGreen` |  |
| `$color.role.brand` | `$color.palette.main-orange` → `#FF7A00` | `PPTokens.Role.brand` | `PPColor.brand` | `ppTokens.color.brand` | 주요 버튼 배경, 강조 글자 · 아이콘 |
| `$color.role.brand-subtle` | `$color.palette.sub-orange2` → `#FFF6ED` | `PPTokens.Role.brandSubtle` | `PPColor.brandSubtle` | `ppTokens.color.brandSubtle` | 브랜드 색을 옅게 깐 배경 |
| `$color.role.text-primary` | `$color.palette.main-black` → `#333333` | `PPTokens.Role.textPrimary` | `PPColor.textPrimary` | `ppTokens.color.textPrimary` | 본문 글자 |
| `$color.role.text-strong` | `$color.palette.sub-black` → `#000000` | `PPTokens.Role.textStrong` | `PPColor.textStrong` | `ppTokens.color.textStrong` | 가장 진한 글자 |
| `$color.role.text-secondary` | `$color.palette.main-gray` → `#777777` | `PPTokens.Role.textSecondary` | `PPColor.textSecondary` | `ppTokens.color.textSecondary` | 보조 설명 글자 |
| `$color.role.text-tertiary` | `$color.palette.main-gray2` → `#AAAAAA` | `PPTokens.Role.textTertiary` | `PPColor.textTertiary` | `ppTokens.color.textTertiary` | 안내 · 비활성 글자 |
| `$color.role.text-on-brand` | `$color.palette.main-white` → `#F1F1F1` | `PPTokens.Role.textOnBrand` | `PPColor.textOnBrand` | `ppTokens.color.textOnBrand` | 브랜드 색 배경 위의 글자 |
| `$color.role.background` | `$color.palette.sub-white` → `#FFFFFF` | `PPTokens.Role.background` | `PPColor.background` | `ppTokens.color.background` | 기본 화면 배경 |
| `$color.role.background-secondary` | `$color.palette.main-gray4` → `#F8F8F8` | `PPTokens.Role.backgroundSecondary` | `PPColor.backgroundSecondary` | `ppTokens.color.backgroundSecondary` | 구역을 나누는 옅은 회색 배경 |
| `$color.role.border` | `$color.palette.main-gray3` → `#CCCCCC` | `PPTokens.Role.border` | `PPColor.border` | `ppTokens.color.border` | 입력창 · 카드 테두리 |
| `$color.role.divider` | `$color.palette.main-gray5` → `#EEEEEE` | `PPTokens.Role.divider` | `PPColor.divider` | `ppTokens.color.divider` | 구분선 |
| `$color.role.error` | `$color.palette.main-red` → `#DD0000` | `PPTokens.Role.error` | `PPColor.error` | `ppTokens.color.error` | 오류 안내 |
| `$color.role.success` | `$color.palette.main-green` → `#006813` | `PPTokens.Role.success` | `PPColor.success` | `ppTokens.color.success` | 성공 안내 |
| `$color.role.tab-selected` | `#A3172B` | `PPTokens.Role.tabSelected` | `PPColor.tabSelected` | `ppTokens.color.tabSelected` | 탭바에서 고른 탭의 아이콘 · 글자 (팔레트 없이 직접 값) |
| `$dimension.s4` | `4px` | `PPTokens.Spacing.s4` | `PPSpacing.s4` | `ppTokens.spacing.s4` |  |
| `$dimension.s5` | `5px` | `PPTokens.Spacing.s5` | `PPSpacing.s5` | `ppTokens.spacing.s5` |  |
| `$dimension.s8` | `8px` | `PPTokens.Spacing.s8` | `PPSpacing.s8` | `ppTokens.spacing.s8` |  |
| `$dimension.s10` | `10px` | `PPTokens.Spacing.s10` | `PPSpacing.s10` | `ppTokens.spacing.s10` |  |
| `$dimension.s12` | `12px` | `PPTokens.Spacing.s12` | `PPSpacing.s12` | `ppTokens.spacing.s12` |  |
| `$dimension.s15` | `15px` | `PPTokens.Spacing.s15` | `PPSpacing.s15` | `ppTokens.spacing.s15` |  |
| `$dimension.s20` | `20px` | `PPTokens.Spacing.s20` | `PPSpacing.s20` | `ppTokens.spacing.s20` |  |
| `$dimension.s24` | `24px` | `PPTokens.Spacing.s24` | `PPSpacing.s24` | `ppTokens.spacing.s24` |  |
| `$dimension.screen-horizontal` | `$dimension.s15` → `15px` | `PPTokens.Spacing.screenHorizontal` | `PPSpacing.screenHorizontal` | `ppTokens.spacing.screenHorizontal` | 화면 좌우 여백 |
| `$font-family.base` | `S-CoreDream` | `PPTokens.fontFamily` | `PPTypography.FONT_FAMILY` | `ppTokens.fontFamily` |  |
| `$font-size.display` | `26px` | `PPTokens.FontSize.display` | `PPFontSize.display` | `ppTokens.fontSize.display` |  |
| `$font-size.title1` | `20px` | `PPTokens.FontSize.title1` | `PPFontSize.title1` | `ppTokens.fontSize.title1` |  |
| `$font-size.title2` | `18px` | `PPTokens.FontSize.title2` | `PPFontSize.title2` | `ppTokens.fontSize.title2` |  |
| `$font-size.title3` | `17px` | `PPTokens.FontSize.title3` | `PPFontSize.title3` | `ppTokens.fontSize.title3` |  |
| `$font-size.body1` | `15px` | `PPTokens.FontSize.body1` | `PPFontSize.body1` | `ppTokens.fontSize.body1` |  |
| `$font-size.body2` | `14px` | `PPTokens.FontSize.body2` | `PPFontSize.body2` | `ppTokens.fontSize.body2` |  |
| `$font-size.body3` | `13px` | `PPTokens.FontSize.body3` | `PPFontSize.body3` | `ppTokens.fontSize.body3` |  |
| `$font-size.body4` | `12px` | `PPTokens.FontSize.body4` | `PPFontSize.body4` | `ppTokens.fontSize.body4` |  |
| `$font-size.caption1` | `11px` | `PPTokens.FontSize.caption1` | `PPFontSize.caption1` | `ppTokens.fontSize.caption1` |  |
| `$font-size.caption2` | `10px` | `PPTokens.FontSize.caption2` | `PPFontSize.caption2` | `ppTokens.fontSize.caption2` |  |
| `$font-size.caption3` | `9px` | `PPTokens.FontSize.caption3` | `PPFontSize.caption3` | `ppTokens.fontSize.caption3` |  |
| `$line-height.ratio` | `1.4` | `PPTokens.lineHeightRatio` | `PPTypography.LINE_HEIGHT_RATIO` | `ppTokens.lineHeightRatio` | 글자 크기 대비 행간 배수 |
| `$letter-spacing.ratio` | `0.02` | `PPTokens.letterSpacingRatio` | `PPTypography.LETTER_SPACING_RATIO` | `ppTokens.letterSpacingRatio` | 글자 크기 대비 자간 비율 |
| `$font-weight.light` | `3` | `PPTokens.FontWeight.light` | `PPFontWeight.Light` | `ppTokens.fontWeight.light` |  |
| `$font-weight.regular` | `4` | `PPTokens.FontWeight.regular` | `PPFontWeight.Regular` | `ppTokens.fontWeight.regular` |  |
| `$font-weight.medium` | `5` | `PPTokens.FontWeight.medium` | `PPFontWeight.Medium` | `ppTokens.fontWeight.medium` |  |
| `$font-weight.bold` | `6` | `PPTokens.FontWeight.bold` | `PPFontWeight.Bold` | `ppTokens.fontWeight.bold` |  |
| `$font-weight.extra-bold` | `7` | `PPTokens.FontWeight.extraBold` | `PPFontWeight.ExtraBold` | `ppTokens.fontWeight.extraBold` |  |
| `$font-weight.default.display` | `$font-weight.extra-bold` → `7` | `PPTokens.DefaultWeight.display` | `PPDefaultWeight.display` | `ppTokens.defaultWeight.display` |  |
| `$font-weight.default.title1` | `$font-weight.bold` → `6` | `PPTokens.DefaultWeight.title1` | `PPDefaultWeight.title1` | `ppTokens.defaultWeight.title1` |  |
| `$font-weight.default.title2` | `$font-weight.bold` → `6` | `PPTokens.DefaultWeight.title2` | `PPDefaultWeight.title2` | `ppTokens.defaultWeight.title2` |  |
| `$font-weight.default.title3` | `$font-weight.bold` → `6` | `PPTokens.DefaultWeight.title3` | `PPDefaultWeight.title3` | `ppTokens.defaultWeight.title3` |  |
| `$font-weight.default.body1` | `$font-weight.medium` → `5` | `PPTokens.DefaultWeight.body1` | `PPDefaultWeight.body1` | `ppTokens.defaultWeight.body1` |  |
| `$font-weight.default.body2` | `$font-weight.medium` → `5` | `PPTokens.DefaultWeight.body2` | `PPDefaultWeight.body2` | `ppTokens.defaultWeight.body2` |  |
| `$font-weight.default.body3` | `$font-weight.regular` → `4` | `PPTokens.DefaultWeight.body3` | `PPDefaultWeight.body3` | `ppTokens.defaultWeight.body3` |  |
| `$font-weight.default.body4` | `$font-weight.regular` → `4` | `PPTokens.DefaultWeight.body4` | `PPDefaultWeight.body4` | `ppTokens.defaultWeight.body4` |  |
| `$font-weight.default.caption1` | `$font-weight.regular` → `4` | `PPTokens.DefaultWeight.caption1` | `PPDefaultWeight.caption1` | `ppTokens.defaultWeight.caption1` |  |
| `$font-weight.default.caption2` | `$font-weight.light` → `3` | `PPTokens.DefaultWeight.caption2` | `PPDefaultWeight.caption2` | `ppTokens.defaultWeight.caption2` |  |
| `$font-weight.default.caption3` | `$font-weight.regular` → `4` | `PPTokens.DefaultWeight.caption3` | `PPDefaultWeight.caption3` | `ppTokens.defaultWeight.caption3` |  |
| `$radius.small` | `5px` | `PPTokens.Radius.small` | `PPRadius.small` | `ppTokens.radius.small` | 버튼 · 입력창 |
| `$radius.medium` | `10px` | `PPTokens.Radius.medium` | `PPRadius.medium` | `ppTokens.radius.medium` | 카드 · 이미지 |
| `$radius.large` | `16px` | `PPTokens.Radius.large` | `PPRadius.large` | `ppTokens.radius.large` | 시트 · 큰 카드 |

### 2. 분석 시점 Android 코드와의 차이 (참고)

PopPang-AOS `26831e2` 기준이에요. 앱 UI는 사람이 이 저장소와 앱 코드를 참고해 구현하며 맞춰요. 원천 값이 바뀌면 이 표도 같이 고쳐요.

| 항목 | Android 지금 | 앱 세트 |
| --- | --- | --- |
| 같은 이름 · 값 | mainOrange · mainGreen · mainWhite · mainBlack · mainGray2~5 | 그대로 따름 |
| 이름 | mainGray1 #777777 | `main-gray`(iOS mainGray) |
| 오류 색 | mainRed #E06B00 | `main-red` #DD0000 |
| 팔레트 | subOrange2 · subBlack · subWhite 이름 없음 | #FFF6ED · #000000 · #FFFFFF를 새로 따름 |
| 간격 · 반경 | 토큰 없음(`N.dp` · `RoundedCornerShape` 하드코딩) | 간격 9 · 반경 3을 새로 따름 |
| 글자 스타일 | `Type.kt` 26개, 24 · 8 · 7sp는 Android에만 있음 | 11개(iOS에만 있는 26pt 포함) |
| 굵기 | `RenewalBold`는 scdream7, `Black20`은 scdream9 | bold = 6, 굵기 이름은 light 3 ~ extra-bold 7 |
| 글꼴 | 리뉴얼 화면은 Inter · Noto Sans KR | S-CoreDream |
| 로그인 색 | apple #000000 · google #FFFFFF | 앱 세트에 넣지 않음(로그인 브랜드 색) |

### 3. 웹 세트 (웹만, 앱 세트와 값 독립)

| 토큰 | 값 | CSS 변수 |
| --- | --- | --- |
| `$color.role.page-background` | `#FBF7F2` | `--pp-color-role-page-background` |
| `$color.role.surface` | `#FFFFFF` | `--pp-color-role-surface` |
| `$color.role.surface-muted` | `#F6EFE8` | `--pp-color-role-surface-muted` |
| `$color.role.text-strong` | `#2A211B` | `--pp-color-role-text-strong` |
| `$color.role.text-muted` | `#6E5C50` | `--pp-color-role-text-muted` |
| `$color.role.brand` | `#E8503C` | `--pp-color-role-brand` |
| `$color.role.brand-strong` | `#BC3A28` | `--pp-color-role-brand-strong` |
| `$color.role.brand-deep` | `#9E2F1F` | `--pp-color-role-brand-deep` |
| `$color.role.border-soft` | `#EEE0D5` | `--pp-color-role-border-soft` |
| `$color.role.focus` | `#2F6FED` | `--pp-color-role-focus` |
| `$color.role.state-open` | `#1E7F5C` | `--pp-color-role-state-open` |
| `$color.role.state-upcoming` | `#B7791F` | `--pp-color-role-state-upcoming` |
| `$font-family.base` | `Pretendard` | `--pp-font-family-base` |
| `$radius.card` | `16px` | `--pp-radius-card` |

## 로드맵

| 차수 | 목표 | 상태 |
| --- | --- | --- |
| 1차 | 토큰 원천 · 통일 규칙 · 생성기(React Native 포함) | 이 저장소 `v0.2.0` |
| 2차 | 문서 사이트(Astro + Fumadocs)에서 토큰을 렌더링해 보여 주기 | 이 저장소 `v0.3.0`, https://team-poppang.github.io/poppang-design/ |
| 3차 | 라이브러리: iOS SPM · Android Maven · React Native npm · 웹 npm · Tailwind 테마 (조직 안 배포) | 이 저장소 `v0.4.0`부터, 설치 안내 쪽 |
| 4차 | 컴포넌트: Button · Chip 스펙, 웹 React 패키지, 문서 라이브 미리보기 · 플랫폼 코드 탭, 앱 구현 코드 | 이 저장소 `v0.5.0`부터 |
| 5차 | 앱 컴포넌트 패키지: SPM product · Android artifact · RN npm, 문서 설치 절 패키지로 쓰기 · 직접 코딩 | 이 저장소 `v0.6.0`부터 |
| 6차 | iOS 홈 화면 컴포넌트 10개 앱 세트 스펙(`platforms: [ios]`), 문서 컴포넌트 쪽 · 종류별 사이드바 · 전체 보기(카드 격자) 쪽 | 이 저장소 `v0.7.0`부터 |
| 7차 | llms.txt · 문서 MCP · Skill | 다음 |
| 8차 | 공용 컴포넌트 8개, 구현 현황 쪽 | 이 저장소 `v0.8.0`부터 |
| 9차 | 홈 · 공용 컴포넌트 18개를 iOS · Android · React Native · 웹 네 플랫폼 코드와 패키지로, 문서 미리보기는 웹 코드로 | 이 저장소 `v0.8.0`부터 |
| 10차 | 공용 컴포넌트 10개 더하기(IconButton · Switch · Calendar · Toast 등), 네 플랫폼 코드와 문서 쪽 | `main`에 있음, `v0.9.0`에 낼 예정 |
| 11차 이후 | 컴포넌트 더하기(다이얼로그 · 소셜 로그인 버튼 등) | 다음 |

플랫폼별 지원 상태는 [STATUS.md](STATUS.md)에 있어요.
