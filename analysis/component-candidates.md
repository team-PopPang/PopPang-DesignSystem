# 컴포넌트 후보 표

AI가 앱 · 웹 코드를 읽어 만든 컴포넌트 값 후보예요. 사람이 행마다 판정(채택 · 수정 · 제외)을 정하고, 채택 · 수정한 행만 컴포넌트 스펙 `components/`에 들어가요. 스펙은 이 표와 하나하나 같아야 해요(`npm test -- component-candidates-sync`).

- 분석한 코드: PopPang-iOS `origin/main` `36c5d09`(`Projects/Shared/DSKit/Sources/Component/`, `Projects/Features/AuthFeatureV2/Sources/Presentation/RegisterComponents.swift`), PopPang-AOS `main` `26831e2`(`app/src/main/java/com/poppang/PopPang/view/`), PopPang-RN `main` `b13ce98`(`src/PopPangDesignSystem/components/`), PopPang-FE `main` `7e5403e`(`src/shared/ui/`, `src/features/popup/ui/`, `src/app/site-header.tsx`). 웹 역할 색은 토큰 후보 표(FE `d5d746d`)에서 정한 것을 그대로 써요.
- 판정 상태: 사용자 승인(2026-11-29). AI 제안을 사용자가 그대로 승인했어요. 값을 바꾸려면 판정을 `수정`으로 두고 제안 값을 고친 뒤 스펙을 같이 고쳐요.
- 제안 값은 스펙 YAML에 들어가는 값 그대로예요. `$`로 시작하면 같은 세트의 토큰을 가리켜요. 색은 토큰 참조만 쓰고, 토큰에 없는 색은 가장 가까운 토큰에 매핑해 지금 값을 메모에 남겨요. 치수는 토큰이나 `Npx`, 불투명도 · 배율은 숫자, 시간은 `Nms`예요.
- 정의 키는 `<정의>:<상태>`예요. 정의는 `base`(모든 변형) 또는 `<축>=<값>`, 상태는 `enabled` · `pressed` · `disabled` · `selected`예요.
- 앱 세트 제안은 iOS 값이 기준이에요(1차 D-14). AOS · RN이 다르면 메모에 남겨요. 웹 세트는 FE 값이 기준이고, FE에 없는 것은 앱 구조를 웹 역할 색으로 옮긴 제안이에요(메모 "제안").

## Button · 앱 세트 (iOS · AOS · React Native)

iOS `PPButtonStyle`(`Component/Button/PPButtonStyle.swift`, DSKit 신 기준)을 기준으로 했어요. `MainOrangeButton`(높이 56, 반경 5)은 같은 모양이에요. RN 디자인 시스템에는 버튼이 없어요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `button` | app | `base:enabled` | `root.paddingX` | `PPSpacing.s20` 20 (`PPButtonStyle.swift:64`) | `RenewalPrimaryButton` 가로 12dp (`RenewalUi.kt:125-128`) | 없음 | — | `$dimension.s20` | 채택 | AOS 12dp. iOS로 통일(D-14) |
| `button` | app | `base:enabled` | `root.cornerRadius` | `PPRadius.small` 5 (`PPButtonStyle.swift:67`) | 리뉴얼 10dp (`RenewalUi.kt:127`), 레거시 `CustomButton` 5dp (`CustomButton.kt:36-50`) | 없음 | — | `$radius.small` | 채택 | AOS 리뉴얼은 10dp |
| `button` | app | `base:enabled` | `label.fontWeight` | `.bold` (`PPButtonStyle.swift:62`) | SCDream5 (`RenewalUi.kt:136`) | 없음 | — | `$font-weight.bold` | 채택 | AOS는 bold 아님 |
| `button` | app | `base:pressed` | `root.scale` | 0.95 (`PressableButtonStyle.swift:16-18`) | M3 ripple, 값 없음 | 없음 | — | `0.95` | 채택 | |
| `button` | app | `base:pressed` | `root.opacity` | 0.85 (`PressableButtonStyle.swift:16-18`) | M3 ripple, 값 없음 | 없음 | — | `0.85` | 채택 | |
| `button` | app | `base:pressed` | `root.duration` | easeInOut 0.1초 (`PressableButtonStyle.swift:16-18`) | 없음 | 없음 | — | `100ms` | 채택 | |
| `button` | app | `base:disabled` | `root.opacity` | 0.4 (`PPButtonStyle.swift:75`) | 불투명도 대신 색을 바꿈(아래 행) | 없음 | — | `0.4` | 채택 | |
| `button` | app | `base:disabled` | `root.color` | 없음(불투명도만) | 배경 #EEEEEE, 글자 `RenewalMuted` (`RenewalUi.kt:131-133`) | 없음 | — | `$color.role.divider` | 제외 | iOS 방식(불투명도 0.4)으로 통일(D-14) |
| `button` | app | `variant=primary:enabled` | `root.color` | `PPColor.brand` #FF7A00 (`PPButtonStyle.swift:90-91`) | mainOrange #FF7A00 (`RenewalUi.kt:131`) | 없음 | — | `$color.role.brand` | 채택 | |
| `button` | app | `variant=primary:enabled` | `label.color` | `textOnBrand` #F1F1F1 (`PPButtonStyle.swift:81-82`) | White #FFFFFF (`RenewalUi.kt:136`) | 없음 | — | `$color.role.text-on-brand` | 채택 | AOS #FFFFFF |
| `button` | app | `variant=outline:enabled` | `root.color` | `background` #FFFFFF (`PPButtonStyle.swift:92-93`) | `CustomButton3` White (`CustomButton.kt:74-90`) | 없음 | — | `$color.role.background` | 채택 | |
| `button` | app | `variant=outline:enabled` | `root.strokeColor` | `brand` #FF7A00 (`PPButtonStyle.swift:70-71`) | `CustomButton3` mainOrange (`CustomButton.kt:74-90`) | 없음 | — | `$color.role.brand` | 채택 | |
| `button` | app | `variant=outline:enabled` | `root.strokeWidth` | 1pt (`PPButtonStyle.swift:70-71`) | 1dp (`CustomButton.kt:74-90`) | 없음 | — | `1px` | 채택 | |
| `button` | app | `variant=outline:enabled` | `label.color` | `brand` #FF7A00 (`PPButtonStyle.swift:83-84`) | mainOrange (`CustomButton.kt:74-90`) | 없음 | — | `$color.role.brand` | 채택 | |
| `button` | app | `variant=text:enabled` | `root.paddingX` | 0 (`PPButtonStyle.swift:64`) | `CustomButton4` 패딩 없음 (`CustomButton.kt:93-107`) | 없음 | — | `0px` | 채택 | |
| `button` | app | `variant=text:enabled` | `label.color` | `brand` #FF7A00 (`PPButtonStyle.swift:83-84`) | `CustomButton4` 흰 글자 (`CustomButton.kt:93-107`) | 없음 | — | `$color.role.brand` | 채택 | AOS는 어두운 배경 위 흰 글자 |
| `button` | app | `size=large:enabled` | `root.minHeight` | 56 (`PPButtonStyle.swift:25-34`), `MainOrangeButton` 56 | 52dp (`RenewalUi.kt:125-128`) | 없음 | — | `56px` | 채택 | AOS 52dp |
| `button` | app | `size=large:enabled` | `label.fontSize` | body2 14 (`PPButtonStyle.swift:36-43`) | 15sp (`RenewalUi.kt:136`) | 없음 | — | `$font-size.body2` | 채택 | AOS 15sp |
| `button` | app | `size=medium:enabled` | `root.minHeight` | 44 (`PPButtonStyle.swift:25-34`) | `CustomButton3` 40dp (`CustomButton.kt:74-90`) | 없음 | — | `44px` | 채택 | |
| `button` | app | `size=medium:enabled` | `label.fontSize` | body2 14 (`PPButtonStyle.swift:36-43`) | Medium12 (`CustomButton.kt:74-90`) | 없음 | — | `$font-size.body2` | 채택 | |
| `button` | app | `size=small:enabled` | `root.minHeight` | 32 (`PPButtonStyle.swift:25-34`) | 없음 | 없음 | — | `32px` | 채택 | |
| `button` | app | `size=small:enabled` | `label.fontSize` | body4 12 (`PPButtonStyle.swift:36-43`) | 없음 | 없음 | — | `$font-size.body4` | 채택 | |

## Chip · 앱 세트 (iOS · AOS · React Native)

iOS `RegisterChip`(`RegisterComponents.swift:50-90`, 누르면 선택이 바뀌는 칩)을 기준으로 했어요. AOS `RenewalChip`(`RenewalUi.kt:144-188`), RN `PopPangSelectableChip`(`PopPangSelectableChip.tsx`)과 같은 역할이에요. iOS `PopupCategoryTag`는 선택 상태가 없는 표시용 태그라 넣지 않았어요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `chip` | app | `base:enabled` | `root.color` | `subWhite` #FFFFFF (`RegisterComponents.swift:72`) | White (`RenewalUi.kt:159`) | 흰 배경 (`PopPangSelectableChip.tsx:42`) | — | `$color.role.background` | 채택 | |
| `chip` | app | `base:enabled` | `root.strokeColor` | `registerChipBorder` #E0E0E0 (`RegisterComponents.swift:84`, `UIConstants.swift:55`) | `RenewalLine` #E0E0E0 (`RenewalUi.kt:48,165`) | `gray3` #CCCCCC (`PopPangSelectableChip.tsx:43`) | — | `$color.role.divider` | 수정 | #E0E0E0은 토큰에 없어 가장 가까운 `divider` #EEEEEE로 매핑(D-82). RN은 `border` #CCCCCC |
| `chip` | app | `base:enabled` | `root.strokeWidth` | 1pt (`RegisterComponents.swift:75`) | 1dp (`RenewalUi.kt:160-167`) | 1px (`PopPangSelectableChip.tsx:44`) | — | `1px` | 채택 | |
| `chip` | app | `base:enabled` | `root.minHeight` | 39 (`RegisterComponents.swift:22,70`) | 고정 없음, 세로 패딩 11dp (`RenewalUi.kt:169`) | 34 (`PopPangSelectableChip.tsx:48,55`) | — | `39px` | 채택 | RN 34 |
| `chip` | app | `base:enabled` | `root.paddingX` | 15 (`RegisterComponents.swift:23,69`) | 15dp (`RenewalUi.kt:169`) | solid 14 · soft 16 (`PopPangSelectableChip.tsx:48,55`) | — | `$dimension.s15` | 채택 | |
| `chip` | app | `base:enabled` | `root.cornerRadius` | `Capsule()` (`RegisterComponents.swift:72-75`) | 19dp (`RenewalUi.kt:159`) | 17 · 18 (`PopPangSelectableChip.tsx:48,55`) | — | `9999px` | 채택 | 캡슐. 높이의 절반보다 크면 양 끝이 반원이에요 |
| `chip` | app | `base:enabled` | `label.color` | `mainBlack` #333333 (`RegisterComponents.swift:68`) | #333333 (`RenewalUi.kt:180`) | `gray` #777777 (`PopPangSelectableChip.tsx:53,57`) | — | `$color.role.text-primary` | 채택 | RN #777777 |
| `chip` | app | `base:enabled` | `label.fontSize` | 14 (`RegisterComponents.swift:67`) | 14sp (`RenewalUi.kt:177-179`) | 12 (`PopPangSelectableChip.tsx:47`) | — | `$font-size.body2` | 채택 | RN 12 |
| `chip` | app | `base:enabled` | `label.fontWeight` | light (`RegisterComponents.swift:67`) | SCDream3 Light (`RenewalUi.kt:177-179`) | solid 500 (`PopPangSelectableChip.tsx:57`) | — | `$font-weight.light` | 채택 | |
| `chip` | app | `base:pressed` | `root.scale` | `PressableButtonStyle` 0.95 (`RegisterComponents.swift:78`) | 값 없음 | 값 없음 | — | `0.95` | 채택 | Button과 같은 눌림 |
| `chip` | app | `base:pressed` | `root.opacity` | `PressableButtonStyle` 0.85 (`RegisterComponents.swift:78`) | 값 없음 | 값 없음 | — | `0.85` | 채택 | |
| `chip` | app | `base:pressed` | `root.duration` | 0.1초 (`PressableButtonStyle.swift:16-18`) | 값 없음 | 값 없음 | — | `100ms` | 채택 | |
| `chip` | app | `base:selected` | `root.color` | `registerChipSelected` #FFF3E8 (`RegisterComponents.swift:72`, `UIConstants.swift:57`) | `RenewalPeach` #FFF3E8 (`RenewalUi.kt:47,159`) | soft `categoryOrange` #FFF4EA · solid orange (`PopPangSelectableChip.tsx:50,56`) | — | `$color.role.brand-subtle` | 수정 | #FFF3E8은 토큰에 없어 가장 가까운 `brand-subtle` #FFF6ED로 매핑(D-82) |
| `chip` | app | `base:selected` | `root.strokeColor` | `mainOrange` #FF7A00 (`RegisterComponents.swift:85`) | mainOrange (`RenewalUi.kt:163`) | orange (`PopPangSelectableChip.tsx:51,56`) | — | `$color.role.brand` | 채택 | |
| `chip` | app | `base:selected` | `label.color` | `mainOrange` #FF7A00 (`RegisterComponents.swift:68`) | mainOrange (`RenewalUi.kt:180`) | soft orange · solid white (`PopPangSelectableChip.tsx:54,58`) | — | `$color.role.brand` | 채택 | |
| `chip` | app | `base:selected` | `label.fontWeight` | extraBold (`RegisterComponents.swift:67`) | SCDream7 (`RenewalUi.kt:177-179`) | 지정 없음 | — | `$font-weight.extra-bold` | 채택 | |
| `chip` | app | `base:disabled` | `root.opacity` | 없음 | 없음 | 없음 (props `PopPangSelectableChip.tsx:5-15`) | — | `0.4` | 제외 | 앱 3개 어디에도 없음(Q10) |
| `chip` | app | `base:selected` | `icon.color` | 없음 | 선택 시 "✓" mainOrange (`RenewalUi.kt:173`) | 없음 | — | `$color.role.brand` | 제외 | AOS만 체크 표시. 아이콘 슬롯을 두지 않아요 |
| `chip` | app | `variant=solid:selected` | `root.color` | 없음 | 없음 | solid 선택 배경 orange (`PopPangSelectableChip.tsx:56`) | — | `$color.role.brand` | 제외 | RN만 있는 변형. 변형 축을 두지 않아요 |
| `chip` | app | `variant=added:enabled` | `root.strokeColor` | `added` 테두리 #FFF3E8 (`RegisterComponents.swift:86`) | 없음 | 없음 | — | `$color.role.brand-subtle` | 제외 | 회원가입 화면 전용 모양 |
| `chip` | app | `size=compact:enabled` | `label.fontSize` | 없음 | `compact` 12sp, 패딩 12 · 6dp (`RenewalUi.kt:169,177`) | 없음 | — | `$font-size.body4` | 제외 | AOS만 있는 크기. 크기 축을 두지 않아요 |

## Button · 웹 세트 (웹)

FE `RefreshButton`(`src/shared/ui/refresh-button.tsx:1-17`, 클래스 `rounded-full bg-brand-strong px-5 py-3 text-sm font-bold text-white hover:bg-brand-deep focus-visible:outline-focus`)을 기준으로 했어요. FE에는 outline · text 버튼과 크기 단계가 없어요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `button` | web | `base:enabled` | `root.paddingX` | — | — | — | `px-5` 20px (`refresh-button.tsx:1-17`) | `20px` | 채택 | 웹 세트에는 간격 토큰이 없어요 |
| `button` | web | `base:enabled` | `root.cornerRadius` | — | — | — | `rounded-full` (`refresh-button.tsx:1-17`) | `9999px` | 채택 | |
| `button` | web | `base:enabled` | `root.focusColor` | — | — | — | `focus-visible:outline-focus`, outline 2px · offset 2px (`refresh-button.tsx:1-17`) | `$color.role.focus` | 채택 | 굵기 · 간격 2px는 생성 CSS에 고정 |
| `button` | web | `base:enabled` | `label.fontWeight` | — | — | — | `font-bold` (`refresh-button.tsx:1-17`) | `700` | 채택 | |
| `button` | web | `base:disabled` | `root.opacity` | — | — | — | 버튼 없음. 갤러리 컨트롤 `opacity: 0.3` (`popup-image-gallery.module.css:35-67`) | `0.3` | 채택 | |
| `button` | web | `variant=primary:enabled` | `root.color` | — | — | — | `bg-brand-strong` (`refresh-button.tsx:1-17`) | `$color.role.brand-strong` | 채택 | |
| `button` | web | `variant=primary:enabled` | `label.color` | — | — | — | `text-white` (`refresh-button.tsx:1-17`) | `$color.role.surface` | 채택 | 흰색 토큰이 `surface` #FFFFFF예요 |
| `button` | web | `variant=primary:pressed` | `root.color` | — | — | — | `hover:bg-brand-deep` (`refresh-button.tsx:1-17`) | `$color.role.brand-deep` | 수정 | FE는 hover. 우리 상태는 pressed예요(R2) |
| `button` | web | `variant=outline:enabled` | `root.color` | — | — | — | 없음 | `$color.role.surface` | 채택 | 제안 |
| `button` | web | `variant=outline:enabled` | `root.strokeColor` | — | — | — | 없음 | `$color.role.brand-strong` | 채택 | 제안 |
| `button` | web | `variant=outline:enabled` | `root.strokeWidth` | — | — | — | 없음 | `1px` | 채택 | 제안. FE 테두리는 1px(`border`) |
| `button` | web | `variant=outline:enabled` | `label.color` | — | — | — | 없음 | `$color.role.brand-strong` | 채택 | 제안 |
| `button` | web | `variant=outline:pressed` | `root.color` | — | — | — | 섹션 링크 `hover:bg-surface-muted` (`site-header.tsx:36`) | `$color.role.surface-muted` | 채택 | 제안 |
| `button` | web | `variant=text:enabled` | `root.paddingX` | — | — | — | 없음 | `0px` | 채택 | 제안. 앱과 같아요 |
| `button` | web | `variant=text:enabled` | `label.color` | — | — | — | 없음 | `$color.role.brand-strong` | 채택 | 제안 |
| `button` | web | `variant=text:pressed` | `label.color` | — | — | — | 없음 | `$color.role.brand-deep` | 채택 | 제안 |
| `button` | web | `size=large:enabled` | `root.minHeight` | — | — | — | 없음 | `52px` | 채택 | 제안 |
| `button` | web | `size=large:enabled` | `label.fontSize` | — | — | — | 없음 | `16px` | 채택 | 제안. `text-base` |
| `button` | web | `size=medium:enabled` | `root.minHeight` | — | — | — | `py-3` + `text-sm` 행간 20px = 44px (`refresh-button.tsx:1-17`) | `44px` | 채택 | |
| `button` | web | `size=medium:enabled` | `label.fontSize` | — | — | — | `text-sm` 14px (`refresh-button.tsx:1-17`) | `14px` | 채택 | |
| `button` | web | `size=small:enabled` | `root.minHeight` | — | — | — | 없음 | `32px` | 채택 | 제안 |
| `button` | web | `size=small:enabled` | `label.fontSize` | — | — | — | 섹션 링크 `text-xs` 12px (`site-header.tsx:36`) | `12px` | 채택 | 제안 |

## Chip · 웹 세트 (웹)

FE에는 선택형 칩이 없어요(Q4). 표시용 지역 태그(`popup-detail.tsx:49`, `rounded-full bg-surface-muted px-2.5 py-0.5 text-sm font-semibold text-ink-muted`)와 헤더 버튼(`site-header.tsx:36,50`)의 값을 쓰고, 나머지는 앱 칩 구조를 웹 역할 색으로 옮긴 제안이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `chip` | web | `base:enabled` | `root.color` | — | — | — | 없음 | `$color.role.surface` | 채택 | 제안. 앱 칩처럼 흰 배경 |
| `chip` | web | `base:enabled` | `root.strokeColor` | — | — | — | 검색 버튼 `border-border-soft` (`site-header.tsx:50`) | `$color.role.border-soft` | 채택 | |
| `chip` | web | `base:enabled` | `root.strokeWidth` | — | — | — | `border` 1px (`site-header.tsx:50`) | `1px` | 채택 | |
| `chip` | web | `base:enabled` | `root.focusColor` | — | — | — | `focus-visible:outline-focus` (`refresh-button.tsx:1-17`) | `$color.role.focus` | 채택 | |
| `chip` | web | `base:enabled` | `root.minHeight` | — | — | — | 검색 버튼 `h-9` 36px (`site-header.tsx:50`) | `36px` | 채택 | 제안 |
| `chip` | web | `base:enabled` | `root.paddingX` | — | — | — | 없음 | `14px` | 채택 | 제안. 앱 15에 가까운 값 |
| `chip` | web | `base:enabled` | `root.cornerRadius` | — | — | — | 지역 태그 `rounded-full` (`popup-detail.tsx:49`) | `9999px` | 채택 | |
| `chip` | web | `base:enabled` | `label.color` | — | — | — | 지역 태그 `text-ink-muted` (`popup-detail.tsx:49`) | `$color.role.text-muted` | 채택 | |
| `chip` | web | `base:enabled` | `label.fontSize` | — | — | — | 지역 태그 `text-sm` 14px (`popup-detail.tsx:49`) | `14px` | 채택 | |
| `chip` | web | `base:enabled` | `label.fontWeight` | — | — | — | 지역 태그 `font-semibold` (`popup-detail.tsx:49`) | `600` | 채택 | |
| `chip` | web | `base:pressed` | `root.color` | — | — | — | 섹션 링크 `hover:bg-surface-muted` (`site-header.tsx:36`) | `$color.role.surface-muted` | 채택 | 제안 |
| `chip` | web | `base:selected` | `root.color` | — | — | — | 없음 | `$color.role.surface-muted` | 채택 | 제안 |
| `chip` | web | `base:selected` | `root.strokeColor` | — | — | — | 없음 | `$color.role.brand-strong` | 채택 | 제안. 앱 선택 테두리(brand)와 같은 역할 |
| `chip` | web | `base:selected` | `label.color` | — | — | — | 없음 | `$color.role.brand-strong` | 채택 | 제안 |
| `chip` | web | `base:selected` | `label.fontWeight` | — | — | — | 없음 | `700` | 채택 | 제안 |
