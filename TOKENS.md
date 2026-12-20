# 토큰 표

토큰은 색, 글자 크기, 간격 같은 값에 붙인 이름이에요. 코드에 값을 직접 쓰는 대신 토큰 이름을 쓰면, 값이 바뀌어도 패키지만 올리면 돼요.

이 문서에서는 토큰의 값과 플랫폼별 이름을 찾을 수 있어요. 색과 글자를 눈으로 보려면 [문서 사이트의 색](https://team-poppang.github.io/PopPang-DesignSystem/foundations/color/)을 보세요.

## 목차

- [앱 토큰](#앱-토큰)
- [웹 토큰](#웹-토큰)
- [지금 Android 앱과 다른 점](#지금-android-앱과-다른-점)

## 앱 토큰

iOS, Android, React Native가 함께 써요. 값은 iOS 앱을 기준으로 맞췄어요.

### 색 팔레트

앱에서 쓰는 색의 목록이에요. 화면에는 되도록 아래 역할 색을 쓰세요.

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

### 역할 색

쓰임새로 이름을 붙인 색이에요. `A → B`는 A를 가리키고, 실제 값이 B라는 뜻이에요.

| 토큰 | 값 | Swift | Kotlin | React Native | 설명 |
| --- | --- | --- | --- | --- | --- |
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

### 간격

요소 사이를 띄울 때 써요.

| 토큰 | 값 | Swift | Kotlin | React Native | 설명 |
| --- | --- | --- | --- | --- | --- |
| `$dimension.s4` | `4px` | `PPTokens.Spacing.s4` | `PPSpacing.s4` | `ppTokens.spacing.s4` |  |
| `$dimension.s5` | `5px` | `PPTokens.Spacing.s5` | `PPSpacing.s5` | `ppTokens.spacing.s5` |  |
| `$dimension.s8` | `8px` | `PPTokens.Spacing.s8` | `PPSpacing.s8` | `ppTokens.spacing.s8` |  |
| `$dimension.s10` | `10px` | `PPTokens.Spacing.s10` | `PPSpacing.s10` | `ppTokens.spacing.s10` |  |
| `$dimension.s12` | `12px` | `PPTokens.Spacing.s12` | `PPSpacing.s12` | `ppTokens.spacing.s12` |  |
| `$dimension.s15` | `15px` | `PPTokens.Spacing.s15` | `PPSpacing.s15` | `ppTokens.spacing.s15` |  |
| `$dimension.s20` | `20px` | `PPTokens.Spacing.s20` | `PPSpacing.s20` | `ppTokens.spacing.s20` |  |
| `$dimension.s24` | `24px` | `PPTokens.Spacing.s24` | `PPSpacing.s24` | `ppTokens.spacing.s24` |  |
| `$dimension.screen-horizontal` | `$dimension.s15` → `15px` | `PPTokens.Spacing.screenHorizontal` | `PPSpacing.screenHorizontal` | `ppTokens.spacing.screenHorizontal` | 화면 좌우 여백 |

### 모서리 둥글기

버튼, 카드, 시트의 모서리에 써요.

| 토큰 | 값 | Swift | Kotlin | React Native | 설명 |
| --- | --- | --- | --- | --- | --- |
| `$radius.small` | `5px` | `PPTokens.Radius.small` | `PPRadius.small` | `ppTokens.radius.small` | 버튼 · 입력창 |
| `$radius.medium` | `10px` | `PPTokens.Radius.medium` | `PPRadius.medium` | `ppTokens.radius.medium` | 카드 · 이미지 |
| `$radius.large` | `16px` | `PPTokens.Radius.large` | `PPRadius.large` | `ppTokens.radius.large` | 시트 · 큰 카드 |

### 글꼴과 글자 크기

줄 높이와 자간은 글자 크기에 곱하는 비율이에요.

| 토큰 | 값 | Swift | Kotlin | React Native | 설명 |
| --- | --- | --- | --- | --- | --- |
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

### 글자 굵기

숫자는 S-CoreDream 글꼴 파일의 번호예요(3 = `SCDream3`). `default`로 시작하는 이름은 글자 크기마다 정해 둔 기본 굵기예요.

| 토큰 | 값 | Swift | Kotlin | React Native | 설명 |
| --- | --- | --- | --- | --- | --- |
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

## 웹 토큰

웹만 써요. 앱 토큰과 이름이 같아도 값은 따로 정해요.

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

## 지금 Android 앱과 다른 점

Android 앱 코드(PopPang-AOS `26831e2`)를 분석했을 때 앱 토큰과 달랐던 점이에요. Android 화면을 고칠 때 참고하세요.

| 항목 | 분석한 Android 코드 | 앱 토큰 |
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
