# 토큰 후보 표

AI가 앱 · 웹 코드를 읽어 만든 토큰 후보예요. 사람이 행마다 판정(채택 · 수정 · 제외)을 정하고, 채택 · 수정한 행만 원천 `tokens/`에 들어가요. 원천은 이 표와 하나하나 같아야 해요(`npm test -- candidates-sync`).

- 분석한 코드: PopPang-iOS `origin/main` `36c5d09`(`Projects/Shared/DSKit/Sources/`), PopPang-AOS `main` `26831e2`(`app/src/main/java/com/poppang/PopPang/ui/theme/`), PopPang-RN `main` `b13ce98`(`src/PopPangDesignSystem/foundation/colors.ts`), PopPang-FE `main` `d5d746d`(`src/shared/styles/globals.css`, `src/app/layout.tsx`)
- 판정 상태: 앱 세트 행(2026-11-28)과 웹 세트 행(2026-11-29)은 AI 제안을 사용자가 그대로 승인했어요. 값을 바꾸려면 판정을 `수정`으로 두고 제안 값을 고친 뒤 원천을 같이 고쳐요.
- 제안 값은 원천 YAML에 들어가는 값 그대로예요. `$`로 시작하면 같은 세트의 다른 토큰을 가리켜요.

## 앱 세트 (iOS · AOS · React Native 공통)

| 세트 | 토큰 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| app | `$color.palette.main-orange` | mainOrange #FF7A00 (`UIConstants.swift:13`) | mainOrange #FF7A00 (`Color.kt:9`) | orange #FF7A00 (`colors.ts:9`) | `#FF7A00` | 채택 | 역할 토큰이 가리킴 |
| app | `$color.palette.sub-orange2` | subOrange2 #FFF6ED (`UIConstants.swift:15`) | 없음 | 없음 | `#FFF6ED` | 채택 | 역할 토큰이 가리킴 |
| app | `$color.palette.main-black` | mainBlack #333333 (`UIConstants.swift:23`) | mainBlack #333333 (`Color.kt:15`) | black #333333 (`colors.ts:3`) | `#333333` | 채택 | 역할 토큰이 가리킴 |
| app | `$color.palette.sub-black` | subBlack #000000 (`UIConstants.swift:24`) | 없음 (apple #000000 `Color.kt:6`은 로그인 브랜드 색) | 없음 | `#000000` | 채택 | 역할 토큰이 가리킴 |
| app | `$color.palette.main-gray` | mainGray #777777 (`UIConstants.swift:31`) | mainGray1 #777777 (`Color.kt:16`) | gray #777777 (`colors.ts:5`) | `#777777` | 채택 | 역할 토큰이 가리킴 |
| app | `$color.palette.main-gray2` | mainGray2 #AAAAAA (`UIConstants.swift:32`) | mainGray2 #AAAAAA (`Color.kt:17`) | gray2 #AAAAAA (`colors.ts:6`) | `#AAAAAA` | 채택 | 역할 토큰이 가리킴 |
| app | `$color.palette.main-gray3` | mainGray3 #CCCCCC (`UIConstants.swift:33`) | mainGray3 #CCCCCC (`Color.kt:18`) | gray3 #CCCCCC (`colors.ts:7`) | `#CCCCCC` | 채택 | 역할 토큰이 가리킴 |
| app | `$color.palette.main-gray4` | mainGray4 #F8F8F8 (`UIConstants.swift:34`) | mainGray4 #F8F8F8 (`Color.kt:21`) | background #F8F8F8 (`colors.ts:2`) | `#F8F8F8` | 채택 | 역할 토큰이 가리킴 |
| app | `$color.palette.main-gray5` | mainGray5 #EEEEEE (`UIConstants.swift:35`) | mainGray5 #EEEEEE (`Color.kt:23`) | 없음 | `#EEEEEE` | 채택 | 역할 토큰이 가리킴 |
| app | `$color.palette.main-white` | mainWhite #F1F1F1 (`UIConstants.swift:18`) | mainWhite #F1F1F1 (`Color.kt:12`) | 없음 | `#F1F1F1` | 채택 | 역할 토큰이 가리킴 |
| app | `$color.palette.sub-white` | subWhite #FFFFFF (`UIConstants.swift:19`) | 없음 (google #FFFFFF `Color.kt:7`은 로그인 브랜드 색) | white #FFFFFF (`colors.ts:11`) | `#FFFFFF` | 채택 | 역할 토큰이 가리킴 |
| app | `$color.palette.main-red` | mainRed #DD0000 (`UIConstants.swift:16`) | mainRed #E06B00 (`Color.kt:10`) | red #DD0000 (`colors.ts:10`) | `#DD0000` | 채택 | AOS는 #E06B00. iOS 값으로 통일(D-14) |
| app | `$color.palette.main-green` | mainGreen #006813 (`UIConstants.swift:17`) | mainGreen #006813 (`Color.kt:11`) | green #006813 (`colors.ts:8`) | `#006813` | 채택 | 역할 토큰이 가리킴 |
| app | `$color.role.brand` | brand → mainOrange (`PPColor.swift:8`) | 없음 (역할 이름 없음) | 없음 | `$color.palette.main-orange` | 채택 |  |
| app | `$color.role.brand-subtle` | brandSubtle → subOrange2 (`PPColor.swift:10`) | 없음 (역할 이름 없음) | 없음 | `$color.palette.sub-orange2` | 채택 |  |
| app | `$color.role.text-primary` | textPrimary → mainBlack (`PPColor.swift:13`) | 없음 (역할 이름 없음) | 없음 | `$color.palette.main-black` | 채택 |  |
| app | `$color.role.text-strong` | textStrong → subBlack (`PPColor.swift:15`) | 없음 (역할 이름 없음) | 없음 | `$color.palette.sub-black` | 채택 |  |
| app | `$color.role.text-secondary` | textSecondary → mainGray (`PPColor.swift:17`) | 없음 (역할 이름 없음) | 없음 | `$color.palette.main-gray` | 채택 |  |
| app | `$color.role.text-tertiary` | textTertiary → mainGray2 (`PPColor.swift:19`) | 없음 (역할 이름 없음) | 없음 | `$color.palette.main-gray2` | 채택 |  |
| app | `$color.role.text-on-brand` | textOnBrand → mainWhite (`PPColor.swift:21`) | 없음 (역할 이름 없음) | 없음 | `$color.palette.main-white` | 채택 |  |
| app | `$color.role.background` | background → subWhite (`PPColor.swift:24`) | 없음 (역할 이름 없음) | 없음 | `$color.palette.sub-white` | 채택 |  |
| app | `$color.role.background-secondary` | backgroundSecondary → mainGray4 (`PPColor.swift:26`) | 없음 (역할 이름 없음) | 없음 | `$color.palette.main-gray4` | 채택 |  |
| app | `$color.role.border` | border → mainGray3 (`PPColor.swift:29`) | 없음 (역할 이름 없음) | 없음 | `$color.palette.main-gray3` | 채택 |  |
| app | `$color.role.divider` | divider → mainGray5 (`PPColor.swift:31`) | 없음 (역할 이름 없음) | 없음 | `$color.palette.main-gray5` | 채택 |  |
| app | `$color.role.error` | error → mainRed (`PPColor.swift:34`) | 없음 (역할 이름 없음) | 없음 | `$color.palette.main-red` | 채택 |  |
| app | `$color.role.success` | success → mainGreen (`PPColor.swift:36`) | 없음 (역할 이름 없음) | 없음 | `$color.palette.main-green` | 채택 |  |
| app | `$color.role.tab-selected` | tabSelected #A3172B (`PPColor.swift:39`) | 없음 | 없음 | `#A3172B` | 채택 | 팔레트 없이 직접 값 |
| app | `$dimension.s4` | s4 4 (`PPSpacing.swift:6`) | 없음 (`N.dp` 하드코딩) | 없음 | `4px` | 채택 | AOS가 새로 따름 |
| app | `$dimension.s5` | s5 5 (`PPSpacing.swift:7`) | 없음 (`N.dp` 하드코딩) | 없음 | `5px` | 채택 | AOS가 새로 따름 |
| app | `$dimension.s8` | s8 8 (`PPSpacing.swift:8`) | 없음 (`N.dp` 하드코딩) | 없음 | `8px` | 채택 | AOS가 새로 따름 |
| app | `$dimension.s10` | s10 10 (`PPSpacing.swift:9`) | 없음 (`N.dp` 하드코딩) | 없음 | `10px` | 채택 | AOS가 새로 따름 |
| app | `$dimension.s12` | s12 12 (`PPSpacing.swift:10`) | 없음 (`N.dp` 하드코딩) | 없음 | `12px` | 채택 | AOS가 새로 따름 |
| app | `$dimension.s15` | s15 15 (`PPSpacing.swift:11`) | 없음 (`N.dp` 하드코딩) | 없음 | `15px` | 채택 | AOS가 새로 따름 |
| app | `$dimension.s20` | s20 20 (`PPSpacing.swift:12`) | 없음 (`N.dp` 하드코딩) | 없음 | `20px` | 채택 | AOS가 새로 따름 |
| app | `$dimension.s24` | s24 24 (`PPSpacing.swift:13`) | 없음 (`N.dp` 하드코딩) | 없음 | `24px` | 채택 | AOS가 새로 따름 |
| app | `$dimension.screen-horizontal` | screenHorizontal = contentPadding 15 (`PPSpacing.swift:16`) | 없음 | 없음 | `$dimension.s15` | 채택 | 화면 좌우 여백 |
| app | `$radius.small` | small 5 (`PPSpacing.swift:22`) | 없음 (`RoundedCornerShape` 하드코딩) | 없음 | `5px` | 채택 | AOS가 새로 따름 |
| app | `$radius.medium` | medium 10 (`PPSpacing.swift:24`) | 없음 (`RoundedCornerShape` 하드코딩) | 없음 | `10px` | 채택 | AOS가 새로 따름 |
| app | `$radius.large` | large 16 (`PPSpacing.swift:26`) | 없음 (`RoundedCornerShape` 하드코딩) | 없음 | `16px` | 채택 | AOS가 새로 따름 |
| app | `$font-size.display` | display 26pt (`PPTextStyle.swift:35`) | 없음 | 없음 | `26px` | 채택 | AOS에 없는 크기 |
| app | `$font-size.title1` | title1 20pt (`PPTextStyle.swift:37`) | Black20, Bold20 (`Type.kt`) | 없음 | `20px` | 채택 |  |
| app | `$font-size.title2` | title2 18pt (`PPTextStyle.swift:39`) | ExtraBold18, Bold18, Medium18 (`Type.kt`) | 없음 | `18px` | 채택 |  |
| app | `$font-size.title3` | title3 17pt (`PPTextStyle.swift:41`) | Bold17, Medium17 (`Type.kt`) | 없음 | `17px` | 채택 |  |
| app | `$font-size.body1` | body1 15pt (`PPTextStyle.swift:43`) | Bold15, Medium15, Regular15 (`Type.kt`) | 없음 | `15px` | 채택 |  |
| app | `$font-size.body2` | body2 14pt (`PPTextStyle.swift:45`) | Medium14 (`Type.kt`) | 없음 | `14px` | 채택 |  |
| app | `$font-size.body3` | body3 13pt (`PPTextStyle.swift:47`) | Medium13 (`Type.kt`) | 없음 | `13px` | 채택 |  |
| app | `$font-size.body4` | body4 12pt (`PPTextStyle.swift:49`) | Bold12, Medium12, Regular12, Light12 (`Type.kt`) | 없음 | `12px` | 채택 |  |
| app | `$font-size.caption1` | caption1 11pt (`PPTextStyle.swift:51`) | Medium11, Regular11 (`Type.kt`) | 없음 | `11px` | 채택 |  |
| app | `$font-size.caption2` | caption2 10pt (`PPTextStyle.swift:53`) | Bold10, Medium10, Regular10, Light10 (`Type.kt`) | 없음 | `10px` | 채택 |  |
| app | `$font-size.caption3` | caption3 9pt (`PPTextStyle.swift:55`) | Regular9 (`Type.kt`) | 없음 | `9px` | 채택 |  |
| app | `$line-height.ratio` | 1.4 (`PPTextStyle.swift:76`) | 1.4배 (`Type.kt`) | 없음 | `1.4` | 채택 |  |
| app | `$letter-spacing.ratio` | 0.02 (`PPTextStyle.swift:79`) | 0.02em (`Type.kt`) | 없음 | `0.02` | 채택 |  |
| app | `$font-weight.light` | light SCDream3 (`UIFont+SCDream.swift:9`) | scdream3 | 없음 | `3` | 채택 |  |
| app | `$font-weight.regular` | regular SCDream4 (`UIFont+SCDream.swift:10`) | scdream4 | 없음 | `4` | 채택 |  |
| app | `$font-weight.medium` | medium SCDream5 (`UIFont+SCDream.swift:11`) | scdream5 | 없음 | `5` | 채택 |  |
| app | `$font-weight.bold` | bold SCDream6 (`UIFont+SCDream.swift:12`) | scdream6 | 없음 | `6` | 채택 |  |
| app | `$font-weight.extra-bold` | extraBold SCDream7 (`UIFont+SCDream.swift:13`) | scdream7 | 없음 | `7` | 채택 |  |
| app | `$font-weight.default.display` | display 기본 굵기 extra-bold (`PPTextStyle.swift:60`) | 스타일 이름에 굵기가 붙음 (`Type.kt`) | 없음 | `$font-weight.extra-bold` | 채택 |  |
| app | `$font-weight.default.title1` | title1 기본 굵기 bold (`PPTextStyle.swift:60`) | 스타일 이름에 굵기가 붙음 (`Type.kt`) | 없음 | `$font-weight.bold` | 채택 |  |
| app | `$font-weight.default.title2` | title2 기본 굵기 bold (`PPTextStyle.swift:60`) | 스타일 이름에 굵기가 붙음 (`Type.kt`) | 없음 | `$font-weight.bold` | 채택 |  |
| app | `$font-weight.default.title3` | title3 기본 굵기 bold (`PPTextStyle.swift:60`) | 스타일 이름에 굵기가 붙음 (`Type.kt`) | 없음 | `$font-weight.bold` | 채택 |  |
| app | `$font-weight.default.body1` | body1 기본 굵기 medium (`PPTextStyle.swift:60`) | 스타일 이름에 굵기가 붙음 (`Type.kt`) | 없음 | `$font-weight.medium` | 채택 |  |
| app | `$font-weight.default.body2` | body2 기본 굵기 medium (`PPTextStyle.swift:60`) | 스타일 이름에 굵기가 붙음 (`Type.kt`) | 없음 | `$font-weight.medium` | 채택 |  |
| app | `$font-weight.default.body3` | body3 기본 굵기 regular (`PPTextStyle.swift:60`) | 스타일 이름에 굵기가 붙음 (`Type.kt`) | 없음 | `$font-weight.regular` | 채택 |  |
| app | `$font-weight.default.body4` | body4 기본 굵기 regular (`PPTextStyle.swift:60`) | 스타일 이름에 굵기가 붙음 (`Type.kt`) | 없음 | `$font-weight.regular` | 채택 |  |
| app | `$font-weight.default.caption1` | caption1 기본 굵기 regular (`PPTextStyle.swift:60`) | 스타일 이름에 굵기가 붙음 (`Type.kt`) | 없음 | `$font-weight.regular` | 채택 |  |
| app | `$font-weight.default.caption2` | caption2 기본 굵기 light (`PPTextStyle.swift:60`) | 스타일 이름에 굵기가 붙음 (`Type.kt`) | 없음 | `$font-weight.light` | 채택 |  |
| app | `$font-weight.default.caption3` | caption3 기본 굵기 regular (`PPTextStyle.swift:60`) | 스타일 이름에 굵기가 붙음 (`Type.kt`) | 없음 | `$font-weight.regular` | 채택 |  |
| app | `$font-family.base` | S-CoreDream (`UIFont+SCDream.swift:6`) | S-CoreDream `scdream1~9`, 리뉴얼은 Inter · Noto Sans KR (`RenewalUi.kt:49-76`) | 없음 | `S-CoreDream` | 채택 | AOS 리뉴얼 글꼴도 S-CoreDream으로 통일(D-14) |
| app | `$color.palette.kakao` | kakao #FEE500 (`UIConstants.swift:10`) | kakao #F9E001 (`Color.kt:5`) | 없음 |  | 제외 | 로그인 브랜드 색 |
| app | `$color.palette.apple` | apple #1B1B1B (`UIConstants.swift:11`) | apple #000000 (`Color.kt:6`) | 없음 |  | 제외 | 로그인 브랜드 색 |
| app | `$color.palette.category-orange` | categoryOrange #FFF4EA (`UIConstants.swift:12`) | 없음 | categoryOrange #FFF4EA (`colors.ts:4`) |  | 제외 | 역할 토큰이 가리키지 않음 |
| app | `$color.palette.sub-orange` | subOrange #DE5C00 (`UIConstants.swift:14`) | 없음 | 없음 |  | 제외 | 역할 토큰이 가리키지 않음 |
| app | `$color.palette.sub-white2` | subWhite2 mainGray3 (`UIConstants.swift:21`) | 없음 | 없음 |  | 제외 | 역할 토큰이 가리키지 않음 |
| app | `$color.palette.sub-white3` | subWhite3 #F2F2F2 (`UIConstants.swift:22`) | 없음 | 없음 |  | 제외 | 역할 토큰이 가리키지 않음 |
| app | `$color.palette.sub-black2` | subBlack2 #323232 (`UIConstants.swift:25`) | 없음 | 없음 |  | 제외 | 역할 토큰이 가리키지 않음 |
| app | `$color.palette.sub-black3` | subBlack3 #3D1D1C (`UIConstants.swift:26`) | 없음 | 없음 |  | 제외 | 역할 토큰이 가리키지 않음 |
| app | `$color.palette.best-post-title` | bestPostTitle subWhite (`UIConstants.swift:28`) | 없음 | 없음 |  | 제외 | 역할 토큰이 가리키지 않음 |
| app | `$color.palette.best-post-address` | bestPostAddress mainGray5 (`UIConstants.swift:30`) | 없음 | 없음 |  | 제외 | 역할 토큰이 가리키지 않음 |
| app | `$color.palette.main-gray6` | mainGray6 #999999 (`UIConstants.swift:36`) | 없음 | 없음 |  | 제외 | 역할 토큰이 가리키지 않음 |
| app | `$color.palette.main-gray7` | mainGray7 #F3F4F6 (`UIConstants.swift:37`) | 없음 | 없음 |  | 제외 | 역할 토큰이 가리키지 않음 |
| app | `$color.palette.main-gray8` | mainGray8 #DDDDDD (`UIConstants.swift:38`) | 없음 | 없음 |  | 제외 | 역할 토큰이 가리키지 않음 |
| app | `$color.palette.main-gray9` | mainGray9 #666666 (`UIConstants.swift:39`) | mainGray9 #999999 (`Color.kt:25`) | 없음 |  | 제외 | 역할 토큰이 가리키지 않음. AOS mainGray9는 #999999로 이름과 값이 엇갈림 |
| app | `$color.palette.onboarding-gray` | onboardingGray #8B8B8B (`UIConstants.swift:41`) | 없음 | 없음 |  | 제외 | 온보딩 · 가입 화면 전용 색 |
| app | `$color.palette.onboarding-card` | onboardingCard #FEF2E7 (`UIConstants.swift:43`) | 없음 | 없음 |  | 제외 | 온보딩 · 가입 화면 전용 색 |
| app | `$color.palette.onboarding-body` | onboardingBody #555555 (`UIConstants.swift:45`) | 없음 | 없음 |  | 제외 | 온보딩 · 가입 화면 전용 색 |
| app | `$color.palette.onboarding-dot` | onboardingDot #D9D9D9 (`UIConstants.swift:47`) | 없음 | 없음 |  | 제외 | 온보딩 · 가입 화면 전용 색 |
| app | `$color.palette.register-text` | registerText #1A1A1A (`UIConstants.swift:49`) | 없음 | 없음 |  | 제외 | 온보딩 · 가입 화면 전용 색 |
| app | `$color.palette.register-title` | registerTitle #121212 (`UIConstants.swift:51`) | 없음 | 없음 |  | 제외 | 온보딩 · 가입 화면 전용 색 |
| app | `$color.palette.register-track` | registerTrack #EDEDED (`UIConstants.swift:53`) | 없음 | 없음 |  | 제외 | 온보딩 · 가입 화면 전용 색 |
| app | `$color.palette.register-chip-border` | registerChipBorder #E0E0E0 (`UIConstants.swift:55`) | 없음 | 없음 |  | 제외 | 온보딩 · 가입 화면 전용 색 |
| app | `$color.palette.register-chip-selected` | registerChipSelected #FFF3E8 (`UIConstants.swift:57`) | 없음 | 없음 |  | 제외 | 온보딩 · 가입 화면 전용 색 |
| app | `$color.palette.register-valid` | registerValid #1A8C3D (`UIConstants.swift:59`) | 없음 | 없음 |  | 제외 | 온보딩 · 가입 화면 전용 색 |

## 웹 세트 (웹만, 앱 세트와 값 독립)

| 세트 | 토큰 | 웹 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- |
| web | `$color.role.page-background` | --page-background #FBF7F2 (`globals.css:4`) | `#FBF7F2` | 채택 |  |
| web | `$color.role.surface` | --surface #FFFFFF (`globals.css:5`) | `#FFFFFF` | 채택 |  |
| web | `$color.role.surface-muted` | --surface-muted #F6EFE8 (`globals.css:6`) | `#F6EFE8` | 채택 |  |
| web | `$color.role.text-strong` | --text-strong #2A211B (`globals.css:7`) | `#2A211B` | 채택 | 앱 세트에도 같은 이름이 있음(앱 #000000). 값은 독립(D-29) |
| web | `$color.role.text-muted` | --text-muted #6E5C50 (`globals.css:8`) | `#6E5C50` | 채택 |  |
| web | `$color.role.brand` | --brand #E8503C (`globals.css:9`) | `#E8503C` | 채택 | 앱 세트에도 같은 이름이 있음(앱 #FF7A00). 값은 독립(D-29) |
| web | `$color.role.brand-strong` | --brand-strong #BC3A28 (`globals.css:10`) | `#BC3A28` | 채택 |  |
| web | `$color.role.brand-deep` | --brand-deep #9E2F1F (`globals.css:11`) | `#9E2F1F` | 채택 |  |
| web | `$color.role.border-soft` | --border-soft #EEE0D5 (`globals.css:12`) | `#EEE0D5` | 채택 |  |
| web | `$color.role.focus` | --focus #2F6FED (`globals.css:13`) | `#2F6FED` | 채택 |  |
| web | `$color.role.state-open` | --state-open #1E7F5C (`globals.css:14`) | `#1E7F5C` | 채택 |  |
| web | `$color.role.state-upcoming` | --state-upcoming #B7791F (`globals.css:15`) | `#B7791F` | 채택 |  |
| web | `$radius.card` | --radius-card 1rem (`globals.css:33`) | `16px` | 채택 | CSS 출력은 1rem |
| web | `$font-family.base` | Pretendard Variable (`layout.tsx:10-14`, `globals.css:31`) | `Pretendard` | 채택 | 대체 글꼴 스택(Noto Sans KR 등)은 넣지 않음 |
| web | `$dimension.container-content` | --container-content 72rem (`globals.css:32`) |  | 제외 | 레이아웃 폭. 1차 토큰 종류 밖 |
| web | `$shadow.card` | --shadow-card 0 0.35rem 1.1rem rgb(80 50 30 / 0.07) (`globals.css:34`) |  | 제외 | 그림자 토큰은 1차 범위 밖(D-8 범위 표) |
