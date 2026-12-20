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

## 홈 화면 컴포넌트 · 앱 세트 (iOS, 6차)

PopPang-iOS `origin/main` `36c5d09`의 홈 화면(`Projects/Features/HomeFeatureV2/Sources/Presentation/Home/UI/`)과 DSKit(`Projects/Shared/DSKit/Sources/`)을 읽었어요. 홈 화면 코드는 원색 이름(`Color.mainOrange` 등)을 직접 써서 색은 팔레트 토큰을 가리켜요(6차 D-8). 값은 iOS 코드에서만 왔고 AOS · RN · FE 열은 비워요. 9차부터 네 플랫폼이 이 값을 같이 써서 스펙은 `platforms: [ios, android, react-native, web]`이에요. 판정은 사용자 승인(2026-12-01, 6차 Q3)이에요.

줄 높이는 SwiftUI가 실제로 그리는 값이에요. `ppStyleFont` 계열은 1.551배, 줄 높이를 지정하지 않은 `.font(.scdream)`는 글꼴 기본 1.151배예요(6차 D-9). 그래서 판정이 `수정`이에요.

### HomeNavigationBar (`home-navigation-bar`)

iOS `HomeNavigationBar`(`HomeFeatureV2/.../UI/NavigationBar/HomeNavigationBar.swift`)와 `CustomNavigationBar`(`DSKit/Component/Navigation/CustomNavigationBar.swift`), 버튼은 `IconButton`(`DSKit/Component/Button/IconButton.swift`)이에요. 관리자면 제보 관리(`tray.full`) 버튼이 하나 더 있어요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `home-navigation-bar` | app | `base:enabled` | `root.height` | 55 (`CustomNavigationBar.swift:18`) | — | — | — | `55px` | 채택 |  |
| `home-navigation-bar` | app | `base:enabled` | `root.paddingTop` | 10 (`CustomNavigationBar.swift:17`) | — | — | — | `$dimension.s10` | 채택 |  |
| `home-navigation-bar` | app | `base:enabled` | `root.paddingX` | `contentPadding` 15 (`CustomNavigationBar.swift:16, UIConstants.swift:4`) | — | — | — | `$dimension.s15` | 채택 |  |
| `home-navigation-bar` | app | `base:enabled` | `title.color` | `mainOrange` #FF7A00 (`HomeNavigationBar.swift:24`) | — | — | — | `$color.palette.main-orange` | 채택 | 팔레트 참조(D-8) |
| `home-navigation-bar` | app | `base:enabled` | `title.fontSize` | 20 (`HomeNavigationBar.swift:23`) | — | — | — | `$font-size.title1` | 채택 |  |
| `home-navigation-bar` | app | `base:enabled` | `title.fontWeight` | `.black`(SCDream9) (`HomeNavigationBar.swift:23`) | — | — | — | `9` | 채택 | 굵기 토큰은 3~7이라 숫자 9(D-15) |
| `home-navigation-bar` | app | `base:enabled` | `title.lineHeight` | ppStyleFont 기본 1.4 (`HomeNavigationBar.swift:23`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(Spec `tokens/README.md:67`) |
| `home-navigation-bar` | app | `base:enabled` | `title.letterSpacing` | ppStyleFont 기본 0.02em (`HomeNavigationBar.swift:23`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `home-navigation-bar` | app | `base:enabled` | `button.padding` | 10 (`IconButton.swift:36, HomeNavigationBar.swift:61`) | — | — | — | `$dimension.s10` | 채택 |  |
| `home-navigation-bar` | app | `base:enabled` | `button.cornerRadius` | 6 (`IconButton.swift:37, HomeNavigationBar.swift:62`) | — | — | — | `6px` | 채택 | 반경 토큰에 6이 없어요 |
| `home-navigation-bar` | app | `base:enabled` | `searchIcon.size` | `SearchDark` 25 (`HomeNavigationBar.swift:28`) | — | — | — | `25px` | 채택 |  |
| `home-navigation-bar` | app | `base:enabled` | `alertIcon.size` | `Bell` 기본 20 (`IconButton.swift:12, HomeNavigationBar.swift:33`) | — | — | — | `$dimension.s20` | 채택 |  |
| `home-navigation-bar` | app | `base:enabled` | `reportIcon.size` | SF `square.and.pencil` 21×21 (`HomeNavigationBar.swift:60`) | — | — | — | `21px` | 채택 | SF Symbol은 문서에서 자리표시(Q4) |
| `home-navigation-bar` | app | `base:enabled` | `reportIcon.color` | `subBlack` #000000 (`HomeNavigationBar.swift:59`) | — | — | — | `$color.palette.sub-black` | 채택 |  |
| `home-navigation-bar` | app | `base:enabled` | `reportIcon.offsetY` | −1.5 (`HomeNavigationBar.swift:65`) | — | — | — | `-1.5px` | 채택 |  |
| `home-navigation-bar` | app | `base:pressed` | `button.scale` | 0.95 (`PressableButtonStyle.swift:16`) | — | — | — | `0.95` | 채택 | Button과 같은 눌림 |
| `home-navigation-bar` | app | `base:pressed` | `button.opacity` | 0.85 (`PressableButtonStyle.swift:17`) | — | — | — | `0.85` | 채택 |  |
| `home-navigation-bar` | app | `base:pressed` | `button.duration` | easeInOut 0.1초 (`PressableButtonStyle.swift:18`) | — | — | — | `100ms` | 채택 |  |

### HomeBestHeader (`home-best-header`)

iOS `HomeBestHeader`(`HomeFeatureV2/.../UI/Header/HomeBestHeader.swift`)예요. 코드 이름은 best, 서버 API는 random이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `home-best-header` | app | `base:enabled` | `nickname.color` | `mainOrange` #FF7A00 (`HomeBestHeader.swift:16`) | — | — | — | `$color.palette.main-orange` | 채택 |  |
| `home-best-header` | app | `base:enabled` | `nickname.fontSize` | 15 (`HomeBestHeader.swift:17`) | — | — | — | `$font-size.body1` | 채택 |  |
| `home-best-header` | app | `base:enabled` | `nickname.fontWeight` | `.bold` (`HomeBestHeader.swift:17`) | — | — | — | `$font-weight.bold` | 채택 |  |
| `home-best-header` | app | `base:enabled` | `nickname.lineHeight` | 지정 없음 (`HomeBestHeader.swift:17`) | — | — | — | `1.151` | 수정 | `.font(.scdream)` 줄 높이 지정 없음 → 글꼴 기본 1.151배(Spec `tokens/README.md:67`) |
| `home-best-header` | app | `base:enabled` | `title.color` | `mainBlack` #333333 (`HomeBestHeader.swift:21`) | — | — | — | `$color.palette.main-black` | 채택 |  |
| `home-best-header` | app | `base:enabled` | `title.fontSize` | 15 (`HomeBestHeader.swift:20`) | — | — | — | `$font-size.body1` | 채택 |  |
| `home-best-header` | app | `base:enabled` | `title.fontWeight` | `.bold` (`HomeBestHeader.swift:20`) | — | — | — | `$font-weight.bold` | 채택 |  |
| `home-best-header` | app | `base:enabled` | `title.lineHeight` | 지정 없음 (`HomeBestHeader.swift:20`) | — | — | — | `1.151` | 수정 | `.font(.scdream)` 줄 높이 지정 없음 → 글꼴 기본 1.151배(Spec `tokens/README.md:67`) |

### HomeComingHeader (`home-coming-header`)

iOS `HomeComingHeader`(`HomeFeatureV2/.../UI/Header/HomeComingHeader.swift`)예요. 섹션 id는 `comming`(철자 그대로), 서버 API는 upcoming이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `home-coming-header` | app | `base:enabled` | `root.gap` | VStack spacing 3 (`HomeComingHeader.swift:19`) | — | — | — | `3px` | 채택 | 간격 토큰에 3이 없어요 |
| `home-coming-header` | app | `base:enabled` | `eyebrow.color` | `mainOrange` #FF7A00 (`HomeComingHeader.swift:22`) | — | — | — | `$color.palette.main-orange` | 채택 |  |
| `home-coming-header` | app | `base:enabled` | `eyebrow.fontSize` | 11 (`HomeComingHeader.swift:21`) | — | — | — | `$font-size.caption1` | 채택 |  |
| `home-coming-header` | app | `base:enabled` | `eyebrow.fontWeight` | `.medium` (`HomeComingHeader.swift:21`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `home-coming-header` | app | `base:enabled` | `eyebrow.lineHeight` | 지정 없음 (`HomeComingHeader.swift:21`) | — | — | — | `1.151` | 수정 | `.font(.scdream)` 줄 높이 지정 없음 → 글꼴 기본 1.151배(Spec `tokens/README.md:67`) |
| `home-coming-header` | app | `base:enabled` | `title.color` | `mainBlack` #333333 (`HomeComingHeader.swift:26`) | — | — | — | `$color.palette.main-black` | 채택 |  |
| `home-coming-header` | app | `base:enabled` | `title.fontSize` | 15 (`HomeComingHeader.swift:25`) | — | — | — | `$font-size.body1` | 채택 |  |
| `home-coming-header` | app | `base:enabled` | `title.fontWeight` | `.bold` (`HomeComingHeader.swift:25`) | — | — | — | `$font-weight.bold` | 채택 |  |
| `home-coming-header` | app | `base:enabled` | `title.lineHeight` | 지정 없음 (`HomeComingHeader.swift:25`) | — | — | — | `1.151` | 수정 | `.font(.scdream)` 줄 높이 지정 없음 → 글꼴 기본 1.151배(Spec `tokens/README.md:67`) |
| `home-coming-header` | app | `base:enabled` | `arrow.size` | `navigationButton` 16×16 (`HomeComingHeader.swift:37`) | — | — | — | `16px` | 채택 | SDUI v0는 `chevron.right` 14(근거 5) |

### HomeFilterHeader (`home-filter-header`)

iOS `HomeFilterHeader`(`HomeFeatureV2/.../UI/Header/HomeFilterHeader.swift`)예요. 지역이 없으면 "전체", 구는 "전체"가 아닐 때만 보여요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `home-filter-header` | app | `base:enabled` | `region.color` | `mainBlack` #333333 (`HomeFilterHeader.swift:20`) | — | — | — | `$color.palette.main-black` | 채택 | 구 글자도 같은 값(:25-26) |
| `home-filter-header` | app | `base:enabled` | `region.fontSize` | 17 (`HomeFilterHeader.swift:21`) | — | — | — | `$font-size.title3` | 채택 |  |
| `home-filter-header` | app | `base:enabled` | `region.fontWeight` | `.medium` (`HomeFilterHeader.swift:21`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `home-filter-header` | app | `base:enabled` | `region.lineHeight` | ppStyleFont 기본 1.4 (`HomeFilterHeader.swift:21`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(Spec `tokens/README.md:67`) |
| `home-filter-header` | app | `base:enabled` | `region.letterSpacing` | ppStyleFont 기본 0.02em (`HomeFilterHeader.swift:21`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `home-filter-header` | app | `base:enabled` | `regionButton.marginStart` | leading −10 (`HomeFilterHeader.swift:32`) | — | — | — | `-10px` | 채택 | 지역 버튼을 왼쪽으로 10 당겨요 |

### RegionButton (`region-button`)

iOS `RegionButton`(`DSKit/Component/Button/RegionButton.swift`)이에요. 글자 예는 "지역"이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `region-button` | app | `base:enabled` | `root.color` | `subWhite` #FFFFFF (`RegionButton.swift:28`) | — | — | — | `$color.palette.sub-white` | 채택 |  |
| `region-button` | app | `base:enabled` | `root.strokeColor` | `mainGray5` #EEEEEE (`RegionButton.swift:33`) | — | — | — | `$color.palette.main-gray5` | 채택 |  |
| `region-button` | app | `base:enabled` | `root.strokeWidth` | 1 (`RegionButton.swift:32`) | — | — | — | `1px` | 채택 |  |
| `region-button` | app | `base:enabled` | `root.cornerRadius` | 17 (`RegionButton.swift:29`) | — | — | — | `17px` | 채택 | 반경 토큰에 17이 없어요 |
| `region-button` | app | `base:enabled` | `root.paddingY` | 8 (`RegionButton.swift:25`) | — | — | — | `$dimension.s8` | 채택 |  |
| `region-button` | app | `base:enabled` | `root.paddingX` | 10 (`RegionButton.swift:26`) | — | — | — | `$dimension.s10` | 채택 |  |
| `region-button` | app | `base:enabled` | `root.minWidth` | 60 (`RegionButton.swift:27`) | — | — | — | `60px` | 채택 |  |
| `region-button` | app | `base:enabled` | `label.color` | `mainGray` #777777 (`RegionButton.swift:17`) | — | — | — | `$color.palette.main-gray` | 채택 |  |
| `region-button` | app | `base:enabled` | `label.fontSize` | 10 (`RegionButton.swift:16`) | — | — | — | `$font-size.caption2` | 채택 |  |
| `region-button` | app | `base:enabled` | `label.fontWeight` | `.light` (`RegionButton.swift:16`) | — | — | — | `$font-weight.light` | 채택 |  |
| `region-button` | app | `base:enabled` | `label.lineHeight` | ppStyleFont 기본 1.4 (`RegionButton.swift:16`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(Spec `tokens/README.md:67`) |
| `region-button` | app | `base:enabled` | `label.letterSpacing` | ppStyleFont 기본 0.02em (`RegionButton.swift:16`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `region-button` | app | `base:enabled` | `icon.size` | SF `chevron.down` 10×10 (`RegionButton.swift:22`) | — | — | — | `10px` | 채택 | SF Symbol은 문서에서 자리표시(Q4) |
| `region-button` | app | `base:enabled` | `icon.color` | `mainGray` #777777 (`RegionButton.swift:23`) | — | — | — | `$color.palette.main-gray` | 채택 |  |

### SortButton (`sort-button`)

iOS `SortButton`(`DSKit/Component/Button/SortButton.swift`)이에요. 기본 정렬은 최신순이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `sort-button` | app | `base:enabled` | `root.color` | `subWhite` #FFFFFF (`SortButton.swift:6, :35`) | — | — | — | `$color.palette.sub-white` | 채택 |  |
| `sort-button` | app | `base:enabled` | `root.strokeColor` | `mainGray5` #EEEEEE (`SortButton.swift:5, :40`) | — | — | — | `$color.palette.main-gray5` | 채택 |  |
| `sort-button` | app | `base:enabled` | `root.strokeWidth` | 1 (`SortButton.swift:39`) | — | — | — | `1px` | 채택 |  |
| `sort-button` | app | `base:enabled` | `root.cornerRadius` | 17 (`SortButton.swift:36`) | — | — | — | `17px` | 채택 | 반경 토큰에 17이 없어요 |
| `sort-button` | app | `base:enabled` | `root.paddingY` | 8 (`SortButton.swift:32`) | — | — | — | `$dimension.s8` | 채택 |  |
| `sort-button` | app | `base:enabled` | `root.paddingX` | 10 (`SortButton.swift:33`) | — | — | — | `$dimension.s10` | 채택 |  |
| `sort-button` | app | `base:enabled` | `root.minWidth` | 80 (`SortButton.swift:34`) | — | — | — | `80px` | 채택 |  |
| `sort-button` | app | `base:enabled` | `label.color` | `mainGray` #777777 (`SortButton.swift:24`) | — | — | — | `$color.palette.main-gray` | 채택 |  |
| `sort-button` | app | `base:enabled` | `label.fontSize` | 10 (`SortButton.swift:23`) | — | — | — | `$font-size.caption2` | 채택 |  |
| `sort-button` | app | `base:enabled` | `label.fontWeight` | `.light` (`SortButton.swift:23`) | — | — | — | `$font-weight.light` | 채택 |  |
| `sort-button` | app | `base:enabled` | `label.lineHeight` | ppStyleFont 기본 1.4 (`SortButton.swift:23`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(Spec `tokens/README.md:67`) |
| `sort-button` | app | `base:enabled` | `label.letterSpacing` | ppStyleFont 기본 0.02em (`SortButton.swift:23`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `sort-button` | app | `base:enabled` | `icon.size` | SF `chevron.down` 10×10 (`SortButton.swift:29`) | — | — | — | `10px` | 채택 | SF Symbol은 문서에서 자리표시(Q4) |
| `sort-button` | app | `base:enabled` | `icon.color` | `mainGray` #777777 (`SortButton.swift:30`) | — | — | — | `$color.palette.main-gray` | 채택 |  |

### HomeTopAnchorButton (`home-top-anchor-button`)

iOS `HomeTopAnchorButton`(`HomeFeatureV2/.../UI/Button/HomeTopAnchorButton.swift`)이에요. 누르면 필터 결과 섹션 시작으로 가요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `home-top-anchor-button` | app | `base:enabled` | `root.size` | 52×52 (`HomeTopAnchorButton.swift:22`) | — | — | — | `52px` | 채택 |  |
| `home-top-anchor-button` | app | `base:enabled` | `root.color` | `subWhite` #FFFFFF (`HomeTopAnchorButton.swift:25`) | — | — | — | `$color.palette.sub-white` | 채택 |  |
| `home-top-anchor-button` | app | `base:enabled` | `root.shadowColor` | `subBlack` #000000 (`HomeTopAnchorButton.swift:27`) | — | — | — | `$color.palette.sub-black` | 채택 |  |
| `home-top-anchor-button` | app | `base:enabled` | `root.shadowOpacity` | 0.05 (`HomeTopAnchorButton.swift:28`) | — | — | — | `0.05` | 채택 |  |
| `home-top-anchor-button` | app | `base:enabled` | `root.shadowX` | 0 (`HomeTopAnchorButton.swift:29`) | — | — | — | `0px` | 채택 |  |
| `home-top-anchor-button` | app | `base:enabled` | `root.shadowY` | 4 (`HomeTopAnchorButton.swift:30`) | — | — | — | `4px` | 채택 |  |
| `home-top-anchor-button` | app | `base:enabled` | `root.shadowBlur` | blur 4(SwiftUI radius 2) (`HomeTopAnchorButton.swift:31, View+DSKit.swift:34-39`) | — | — | — | `4px` | 채택 | CSS blur는 `applyShadow` blur 그대로(D-10) |
| `home-top-anchor-button` | app | `base:enabled` | `root.marginEnd` | trailing 20 (`HomeTopAnchorButton.swift:35`) | — | — | — | `$dimension.s20` | 채택 |  |
| `home-top-anchor-button` | app | `base:enabled` | `root.marginBottom` | bottom 20 (`HomeTopAnchorButton.swift:36`) | — | — | — | `$dimension.s20` | 채택 |  |
| `home-top-anchor-button` | app | `base:enabled` | `icon.size` | `TopAnchor` 20×20 (`HomeTopAnchorButton.swift:20`) | — | — | — | `$dimension.s20` | 채택 |  |
| `home-top-anchor-button` | app | `base:enabled` | `icon.color` | `mainBlack` #333333 (`HomeTopAnchorButton.swift:21`) | — | — | — | `$color.palette.main-black` | 채택 |  |

### BestPopupCell (`best-popup-cell`)

iOS `BestPopupCell`(`HomeFeatureV2/.../UI/Cell/BestPopupCell.swift`)이에요. 모서리가 직각이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `best-popup-cell` | app | `base:enabled` | `root.width` | 194 (`BestPopupCell.swift:14`) | — | — | — | `194px` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `root.height` | 271 (`BestPopupCell.swift:14`) | — | — | — | `271px` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `image.placeholderColor` | 없음(KFImage 로딩 전 빈칸) (`BestPopupCell.swift:19`) | — | — | — | `$color.palette.main-gray4` | 수정 | 문서 미리보기 자리표시(Q5) |
| `best-popup-cell` | app | `base:enabled` | `overlay.height` | 100 (`BestPopupCell.swift:37`) | — | — | — | `100px` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `overlay.color` | `mainBlack` #333333 (`BestPopupCell.swift:30-32`) | — | — | — | `$color.palette.main-black` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `overlay.startOpacity` | 0.0 (위치 0.00) (`BestPopupCell.swift:30`) | — | — | — | `0` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `overlay.midPosition` | 0.52 (`BestPopupCell.swift:31`) | — | — | — | `0.52` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `overlay.midOpacity` | 0.50 (`BestPopupCell.swift:31`) | — | — | — | `0.5` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `overlay.endPosition` | 0.83 (`BestPopupCell.swift:32`) | — | — | — | `0.83` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `overlay.endOpacity` | 1.00 (`BestPopupCell.swift:32`) | — | — | — | `1` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `content.padding` | 11 (`BestPopupCell.swift:60`) | — | — | — | `11px` | 채택 | 간격 토큰에 11이 없어요 |
| `best-popup-cell` | app | `base:enabled` | `title.color` | `bestPostTitle` = `subWhite` #FFFFFF (`BestPopupCell.swift:43, UIConstants.swift:28`) | — | — | — | `$color.palette.sub-white` | 채택 | 역할 `text-on-brand`는 #F1F1F1이라 팔레트(D-8) |
| `best-popup-cell` | app | `base:enabled` | `title.fontSize` | 15 (`BestPopupCell.swift:42`) | — | — | — | `$font-size.body1` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `title.fontWeight` | `.bold` (`BestPopupCell.swift:42`) | — | — | — | `$font-weight.bold` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `title.lineHeight` | 지정 없음 (`BestPopupCell.swift:42`) | — | — | — | `1.151` | 수정 | `.font(.scdream)` 줄 높이 지정 없음 → 글꼴 기본 1.151배(Spec `tokens/README.md:67`) |
| `best-popup-cell` | app | `base:enabled` | `title.maxLines` | `lineLimit(1)` · 끝 말줄임 (`BestPopupCell.swift:44-45`) | — | — | — | `1` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `address.gap` | HStack spacing 2 (`BestPopupCell.swift:47`) | — | — | — | `2px` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `address.color` | `bestPostAddress` = `mainGray5` #EEEEEE (`BestPopupCell.swift:57, UIConstants.swift:30`) | — | — | — | `$color.palette.main-gray5` | 채택 | SDUI v0는 #FFFFFF(근거 5) |
| `best-popup-cell` | app | `base:enabled` | `address.fontSize` | 12 (`BestPopupCell.swift:56`) | — | — | — | `$font-size.body4` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `address.fontWeight` | `.medium` (`BestPopupCell.swift:56`) | — | — | — | `$font-weight.medium` | 채택 | SDUI v0는 Regular(근거 5) |
| `best-popup-cell` | app | `base:enabled` | `address.lineHeight` | 지정 없음 (`BestPopupCell.swift:56`) | — | — | — | `1.151` | 수정 | `.font(.scdream)` 줄 높이 지정 없음 → 글꼴 기본 1.151배(Spec `tokens/README.md:67`) |
| `best-popup-cell` | app | `base:enabled` | `addressIcon.size` | `Address` 15×15 (`BestPopupCell.swift:53`) | — | — | — | `15px` | 채택 |  |
| `best-popup-cell` | app | `base:enabled` | `addressIcon.color` | `bestPostAddress` #EEEEEE(template) (`BestPopupCell.swift:50-52`) | — | — | — | `$color.palette.main-gray5` | 채택 |  |

### ComingPopupCell (`coming-popup-cell`)

iOS `ComingPopupCell`(`HomeFeatureV2/.../UI/Cell/ComingPopupCell.swift`)이에요. D-day는 남은 일수가 1 이상이면 "오픈 D-N", 아니면 "오늘 오픈"이에요(`:68-81`).

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `coming-popup-cell` | app | `base:enabled` | `root.width` | 283 (`ComingPopupCell.swift:15`) | — | — | — | `283px` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `root.height` | 138 (`ComingPopupCell.swift:15`) | — | — | — | `138px` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `root.color` | `subWhite` #FFFFFF (`ComingPopupCell.swift:21`) | — | — | — | `$color.palette.sub-white` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `root.cornerRadius` | 5 (`ComingPopupCell.swift:20`) | — | — | — | `$radius.small` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `root.strokeColor` | `mainGray3` #CCCCCC (`ComingPopupCell.swift:28`) | — | — | — | `$color.palette.main-gray3` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `root.strokeWidth` | 0.05 (`ComingPopupCell.swift:28`) | — | — | — | `0.05px` | 채택 | 브라우저에서 보이는지 확인 필요 |
| `coming-popup-cell` | app | `base:enabled` | `root.shadowColor` | `subWhite2` = `mainGray3` #CCCCCC (`ComingPopupCell.swift:30, UIConstants.swift:21`) | — | — | — | `$color.palette.main-gray3` | 채택 | SDUI v0는 검정 0.08(근거 5) |
| `coming-popup-cell` | app | `base:enabled` | `root.shadowOpacity` | 0.2 (`ComingPopupCell.swift:30`) | — | — | — | `0.2` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `root.shadowX` | 0 (`ComingPopupCell.swift:30`) | — | — | — | `0px` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `root.shadowY` | 0 (`ComingPopupCell.swift:30`) | — | — | — | `0px` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `root.shadowBlur` | blur 13(SwiftUI radius 6.5) (`ComingPopupCell.swift:30, View+DSKit.swift:34-39`) | — | — | — | `13px` | 채택 | CSS blur는 `applyShadow` blur 그대로(D-10) |
| `coming-popup-cell` | app | `base:enabled` | `image.width` | 94.4 (`ComingPopupCell.swift:36`) | — | — | — | `94.4px` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `image.height` | 118 (`ComingPopupCell.swift:36`) | — | — | — | `118px` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `image.cornerRadius` | 5 (`ComingPopupCell.swift:37`) | — | — | — | `$radius.small` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `image.margin` | 10 (`ComingPopupCell.swift:39`) | — | — | — | `$dimension.s10` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `image.placeholderColor` | 없음(KFImage 로딩 전 빈칸) (`ComingPopupCell.swift:33`) | — | — | — | `$color.palette.main-gray4` | 수정 | 문서 미리보기 자리표시(Q5) |
| `coming-popup-cell` | app | `base:enabled` | `content.gap` | VStack spacing 5 (`ComingPopupCell.swift:41`) | — | — | — | `$dimension.s5` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `content.paddingY` | vertical 15 (`ComingPopupCell.swift:56`) | — | — | — | `$dimension.s15` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `dday.color` | `mainOrange` #FF7A00 (`ComingPopupCell.swift:44`) | — | — | — | `$color.palette.main-orange` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `dday.fontSize` | 11 (`ComingPopupCell.swift:43`) | — | — | — | `$font-size.caption1` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `dday.fontWeight` | `.bold` (`ComingPopupCell.swift:43`) | — | — | — | `$font-weight.bold` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `dday.lineHeight` | 지정 없음 (`ComingPopupCell.swift:43`) | — | — | — | `1.151` | 수정 | `.font(.scdream)` 줄 높이 지정 없음 → 글꼴 기본 1.151배(Spec `tokens/README.md:67`) |
| `coming-popup-cell` | app | `base:enabled` | `name.color` | `mainBlack` #333333 (`ComingPopupCell.swift:48`) | — | — | — | `$color.palette.main-black` | 채택 | 줄 수 제한 없음(SDUI v0는 2줄) |
| `coming-popup-cell` | app | `base:enabled` | `name.fontSize` | 13 (`ComingPopupCell.swift:47`) | — | — | — | `$font-size.body3` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `name.fontWeight` | `.medium` (`ComingPopupCell.swift:47`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `name.lineHeight` | 지정 없음 (`ComingPopupCell.swift:47`) | — | — | — | `1.151` | 수정 | `.font(.scdream)` 줄 높이 지정 없음 → 글꼴 기본 1.151배(Spec `tokens/README.md:67`) |
| `coming-popup-cell` | app | `base:enabled` | `address.color` | `mainGray` #777777 (`ComingPopupCell.swift:54`) | — | — | — | `$color.palette.main-gray` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `address.fontSize` | 11 (`ComingPopupCell.swift:53`) | — | — | — | `$font-size.caption1` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `address.fontWeight` | `.regular` (`ComingPopupCell.swift:53`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `coming-popup-cell` | app | `base:enabled` | `address.lineHeight` | 지정 없음 (`ComingPopupCell.swift:53`) | — | — | — | `1.151` | 수정 | `.font(.scdream)` 줄 높이 지정 없음 → 글꼴 기본 1.151배(Spec `tokens/README.md:67`) |

### GridPopupCell (`grid-popup-cell`)

iOS `GridPopupCell`(`HomeFeatureV2/.../UI/Cell/GridPopupCell.swift`)이에요. 폭은 (화면 폭 − 15×2 − 15) ÷ 2이고, 문서는 화면 폭 390으로 그려요(Q8).

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `grid-popup-cell` | app | `base:enabled` | `root.width` | (화면 폭 − 15×2 − 15) / 2 (`GridPopupCell.swift:74-76`) | — | — | — | `172.5px` | 수정 | 화면 폭 390 기준(Q8) |
| `grid-popup-cell` | app | `base:enabled` | `image.height` | 217 (`GridPopupCell.swift:93`) | — | — | — | `217px` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `image.placeholderColor` | `subWhite` #FFFFFF (`GridPopupCell.swift:85-89`) | — | — | — | `$color.palette.main-gray4` | 수정 | 흰 배경에서 이미지 자리가 안 보여 문서는 main-gray4(Q5) |
| `grid-popup-cell` | app | `base:enabled` | `favorite.size` | 25×25 (`GridPopupCell.swift:103`) | — | — | — | `25px` | 채택 | SDUI v0는 20(근거 5) |
| `grid-popup-cell` | app | `base:enabled` | `favorite.margin` | 10 (`GridPopupCell.swift:106`) | — | — | — | `$dimension.s10` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `favorite.color` | 끔 `subWhite` #FFFFFF(`favorite`) (`GridPopupCell.swift:99-104`) | — | — | — | `$color.palette.sub-white` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `favorite.shadowColor` | `mainBlack` #333333 (`GridPopupCell.swift:107`) | — | — | — | `$color.palette.main-black` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `favorite.shadowOpacity` | 0.25 (`GridPopupCell.swift:107`) | — | — | — | `0.25` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `favorite.shadowX` | 0 (`GridPopupCell.swift:107`) | — | — | — | `0px` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `favorite.shadowY` | 1 (`GridPopupCell.swift:107`) | — | — | — | `1px` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `favorite.shadowBlur` | blur 3 (`GridPopupCell.swift:107, View+DSKit.swift:34-39`) | — | — | — | `3px` | 채택 | CSS blur는 `applyShadow` blur 그대로(D-10) |
| `grid-popup-cell` | app | `base:selected` | `favorite.color` | 켬 `mainOrange` #FF7A00(`favorite_fill`) (`GridPopupCell.swift:99-104`) | — | — | — | `$color.palette.main-orange` | 채택 | 찜 켬이 selected예요 |
| `grid-popup-cell` | app | `base:enabled` | `address.color` | `mainBlack` #333333 (`GridPopupCell.swift:113`) | — | — | — | `$color.palette.main-black` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `address.fontSize` | 12 (`GridPopupCell.swift:112`) | — | — | — | `$font-size.body4` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `address.fontWeight` | `.regular` (`GridPopupCell.swift:112`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `address.lineHeight` | 지정 없음 (`GridPopupCell.swift:112`) | — | — | — | `1.151` | 수정 | `.font(.scdream)` 줄 높이 지정 없음 → 글꼴 기본 1.151배(Spec `tokens/README.md:67`) |
| `grid-popup-cell` | app | `base:enabled` | `address.marginTop` | top 10 (`GridPopupCell.swift:114`) | — | — | — | `$dimension.s10` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `name.color` | `mainBlack` #333333 (`GridPopupCell.swift:118`) | — | — | — | `$color.palette.main-black` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `name.fontSize` | 14 (`GridPopupCell.swift:117`) | — | — | — | `$font-size.body2` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `name.fontWeight` | `.medium` (`GridPopupCell.swift:117`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `name.lineHeight` | 지정 없음 (`GridPopupCell.swift:117`) | — | — | — | `1.151` | 수정 | `.font(.scdream)` 줄 높이 지정 없음 → 글꼴 기본 1.151배(Spec `tokens/README.md:67`) |
| `grid-popup-cell` | app | `base:enabled` | `name.maxLines` | `lineLimit(1)` · 끝 말줄임 (`GridPopupCell.swift:119-120`) | — | — | — | `1` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `name.marginTop` | top 5 (`GridPopupCell.swift:121`) | — | — | — | `$dimension.s5` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `period.color` | `mainGray` #777777 (`GridPopupCell.swift:125`) | — | — | — | `$color.palette.main-gray` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `period.fontSize` | 12 (`GridPopupCell.swift:124`) | — | — | — | `$font-size.body4` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `period.fontWeight` | `.regular` (`GridPopupCell.swift:124`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `grid-popup-cell` | app | `base:enabled` | `period.lineHeight` | ppStyleFontFixedSpacing 1.4 (`GridPopupCell.swift:124`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(Spec `tokens/README.md:67`) |
| `grid-popup-cell` | app | `base:enabled` | `period.letterSpacing` | −1pt 고정 (`GridPopupCell.swift:124`) | — | — | — | `-1px` | 채택 | SDUI v0는 자간 없음(근거 5) |
| `grid-popup-cell` | app | `base:enabled` | `period.marginTop` | top 5 (`GridPopupCell.swift:126`) | — | — | — | `$dimension.s5` | 채택 |  |

## 공용 컴포넌트 · 앱 세트 (iOS · AOS, 8차)

PopPang-iOS `origin/main` `36c5d09`의 공용 UI(`Projects/Shared/DSKit/Sources/Component/`) 중 실제 화면이 쓰는 8개예요. 값은 iOS 기준이고(1차 D-14), 화면이 바뀌어도 쓸 수 있게 색은 역할 토큰을 가리켜요. AOS 코드의 지금 값은 비교하지 않아서 AOS · RN · FE 열은 비워요. 판정은 AI 제안이고 사용자 확인 전이에요(2026-12-19).

### TabBar (`tab-bar`)

iOS `PopPangTabBar`(`DSKit/Component/TabBar/PopPangTabBar.swift`)의 `classic` 모양이에요. 탭은 홈 · 캘린더 · 팝팡지도 · 팝팡 · 마이(`MainTabFeature`의 `MainTab`)예요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `tab-bar` | app | `base:enabled` | `root.height` | 49 (`PopPangTabBar.swift:13`) | — | — | — | `49px` | 채택 | 하단 안전 영역은 빼고 |
| `tab-bar` | app | `base:enabled` | `root.color` | `subWhite` #FFFFFF (`PopPangTabBar.swift:124`) | — | — | — | `$color.role.background` | 채택 |  |
| `tab-bar` | app | `base:enabled` | `root.shadowHeight` | 8 (`PopPangTabBar.swift:20`) | — | — | — | `$dimension.s8` | 채택 | 윗변 바로 위에 그리는 그림자 띠 |
| `tab-bar` | app | `base:enabled` | `root.shadowColor` | 검정 (`PopPangTabBar.swift:129`) | — | — | — | `$color.role.text-strong` | 채택 |  |
| `tab-bar` | app | `base:enabled` | `root.shadowOpacity` | 0.07 (`PopPangTabBar.swift:129`) | — | — | — | `0.07` | 채택 | 위 0에서 아래 0.07로 |
| `tab-bar` | app | `base:enabled` | `icon.size` | 에셋 72px @3x = 24 (`tab_home.imageset`) | — | — | — | `24px` | 채택 | 에셋 원래 크기로 그려요 |
| `tab-bar` | app | `base:enabled` | `icon.centerY` | 18.84 (`PopPangTabBar.swift:17`) | — | — | — | `18.84px` | 채택 | 탭바 윗변 기준 |
| `tab-bar` | app | `base:enabled` | `icon.offsetX` | -0.5 (`PopPangTabBar.swift:18`) | — | — | — | `-0.5px` | 채택 |  |
| `tab-bar` | app | `base:enabled` | `icon.color` | 에셋 색 #9A9A9A (`PopPangTabBar.swift:149`) | — | — | — | `$color.role.text-tertiary` | 수정 | #9A9A9A는 토큰에 없어 가장 가까운 #AAAAAA |
| `tab-bar` | app | `base:enabled` | `label.centerY` | 41.84 (`PopPangTabBar.swift:19`) | — | — | — | `41.84px` | 채택 | 탭바 윗변 기준 |
| `tab-bar` | app | `base:enabled` | `label.color` | 시스템 회색 #808080 (`PopPangTabBar.swift:160`) | — | — | — | `$color.role.text-secondary` | 수정 | #808080은 토큰에 없어 가장 가까운 #777777 |
| `tab-bar` | app | `base:enabled` | `label.fontSize` | 10 (`PopPangTabBar.swift:159`) | — | — | — | `$font-size.caption2` | 채택 |  |
| `tab-bar` | app | `base:enabled` | `label.fontWeight` | `.light` (`PopPangTabBar.swift:159`) | — | — | — | `$font-weight.light` | 채택 |  |
| `tab-bar` | app | `base:selected` | `icon.color` | `PPColor.tabSelected` #A3172B (`PopPangTabBar.swift:154`) | — | — | — | `$color.role.tab-selected` | 채택 |  |
| `tab-bar` | app | `base:selected` | `label.color` | `PPColor.tabSelected` #A3172B (`PopPangTabBar.swift:160`) | — | — | — | `$color.role.tab-selected` | 채택 |  |
| `tab-bar` | app | `base:selected` | `label.fontWeight` | `.bold` (`PopPangTabBar.swift:159`) | — | — | — | `$font-weight.bold` | 채택 |  |

### NavigationBar (`navigation-bar`)

iOS `ppBackNavigationBar`와 `BackNavigationButton`(`DSKit/Component/Navigation/CustomNavigationBar.swift`)이에요. 제목 글꼴은 `UINavigationBar+DSKit.swift`가 정해요. 탭 첫 화면의 머리(`CustomNavigationBar`)는 다른 것이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `navigation-bar` | app | `base:enabled` | `root.height` | 44 (`CustomNavigationBar.swift:63, :175`) | — | — | — | `44px` | 채택 | 시스템 내비게이션 바 높이와 같아요 |
| `navigation-bar` | app | `base:enabled` | `root.paddingX` | `.contentPadding` 15 (`CustomNavigationBar.swift:16`) | — | — | — | `$dimension.screen-horizontal` | 채택 |  |
| `navigation-bar` | app | `base:enabled` | `root.color` | `subWhite` #FFFFFF (`CustomNavigationBar.swift:84, :189`) | — | — | — | `$color.role.background` | 채택 |  |
| `navigation-bar` | app | `base:enabled` | `title.color` | `mainBlack` #333333 (`UINavigationBar+DSKit.swift:24`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `navigation-bar` | app | `base:enabled` | `title.fontSize` | 17 (`UINavigationBar+DSKit.swift:23`) | — | — | — | `$font-size.title3` | 채택 |  |
| `navigation-bar` | app | `base:enabled` | `title.fontWeight` | `.medium` (`UINavigationBar+DSKit.swift:23`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `navigation-bar` | app | `base:enabled` | `backButton.width` | 32 (`CustomNavigationBar.swift:175`) | — | — | — | `32px` | 채택 | 누르는 영역. 그림은 왼쪽에 붙어요 |
| `navigation-bar` | app | `base:enabled` | `backButton.height` | 44 (`CustomNavigationBar.swift:175`) | — | — | — | `44px` | 채택 |  |
| `navigation-bar` | app | `base:enabled` | `backIcon.size` | 18 (`CustomNavigationBar.swift:173`) | — | — | — | `18px` | 채택 |  |
| `navigation-bar` | app | `base:enabled` | `backIcon.color` | `subBlack` #000000 (`CustomNavigationBar.swift:174`) | — | — | — | `$color.role.text-strong` | 채택 |  |
| `navigation-bar` | app | `base:enabled` | `separator.height` | `Divider()` (`CustomNavigationBar.swift:81, :201`) | — | — | — | `1px` | 수정 | 시스템 구분선이라 코드에 값이 없어요. 1로 둬요 |
| `navigation-bar` | app | `base:enabled` | `separator.color` | `Divider()` (`CustomNavigationBar.swift:81, :201`) | — | — | — | `$color.role.divider` | 수정 | 시스템 구분선 색이라 코드에 값이 없어요. 구분선 역할 색으로 둬요 |

### SegmentedControl (`segmented-control`)

iOS `SegmentedControlView`(`DSKit/Component/View/SegmentedControlView.swift`)예요. 색은 쓰는 곳인 찜 화면(`FavoritesFeatureView.swift`)이 넘기는 값이에요. 내용을 옆으로 넘기는 동작은 넣지 않았어요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `segmented-control` | app | `base:enabled` | `item.paddingY` | 10 (`SegmentedControlView.swift:42`) | — | — | — | `$dimension.s10` | 채택 |  |
| `segmented-control` | app | `base:enabled` | `label.color` | `mainGray3` #CCCCCC (`FavoritesFeatureView.swift:68`) | — | — | — | `$color.palette.main-gray3` | 채택 |  |
| `segmented-control` | app | `base:enabled` | `label.fontSize` | 12 (`SegmentedControlView.swift:19`) | — | — | — | `$font-size.body4` | 채택 |  |
| `segmented-control` | app | `base:enabled` | `label.fontWeight` | `.medium` (`SegmentedControlView.swift:19`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `segmented-control` | app | `base:enabled` | `label.lineHeight` | ppStyleFont 기본 1.4 (`SegmentedControlView.swift:39`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(6차 D-9) |
| `segmented-control` | app | `base:enabled` | `label.letterSpacing` | ppStyleFont 기본 0.02em (`SegmentedControlView.swift:39`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `segmented-control` | app | `base:enabled` | `track.height` | 2 (`SegmentedControlView.swift:50`) | — | — | — | `2px` | 채택 |  |
| `segmented-control` | app | `base:enabled` | `track.color` | `mainGray5` #EEEEEE (`SegmentedControlView.swift:50`) | — | — | — | `$color.role.divider` | 채택 |  |
| `segmented-control` | app | `base:enabled` | `indicator.height` | 4 (`SegmentedControlView.swift:18`) | — | — | — | `$dimension.s4` | 채택 | 양 끝이 둥근 막대 |
| `segmented-control` | app | `base:enabled` | `indicator.color` | `mainOrange` #FF7A00 (`FavoritesFeatureView.swift:69`) | — | — | — | `$color.role.brand` | 채택 |  |
| `segmented-control` | app | `base:enabled` | `indicator.duration` | easeInOut 0.25초 (`SegmentedControlView.swift:34, :55`) | — | — | — | `250ms` | 채택 |  |
| `segmented-control` | app | `base:selected` | `label.color` | `mainOrange` #FF7A00 (`FavoritesFeatureView.swift:69`) | — | — | — | `$color.role.brand` | 채택 |  |

### SearchField (`search-field`)

iOS `SearchTextField`(`DSKit/Component/TextField/SearchTextField.swift`)예요. 검색 화면이 써요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `search-field` | app | `base:enabled` | `root.height` | 45 (`SearchTextField.swift:17`) | — | — | — | `45px` | 채택 |  |
| `search-field` | app | `base:enabled` | `root.paddingX` | 16 (`SearchTextField.swift:19, :33`) | — | — | — | `16px` | 채택 | 간격 토큰에 16이 없어요 |
| `search-field` | app | `base:enabled` | `root.cornerRadius` | 5 (`SearchTextField.swift:22`) | — | — | — | `$radius.small` | 채택 |  |
| `search-field` | app | `base:enabled` | `root.color` | `mainGray4` #F8F8F8 (`SearchTextField.swift:21`) | — | — | — | `$color.role.background-secondary` | 채택 |  |
| `search-field` | app | `base:enabled` | `text.color` | 지정 없음 = 시스템 글자색 (`SearchTextField.swift:15`) | — | — | — | `$color.role.text-strong` | 수정 | 코드에 값이 없어요. 라이트 시스템 글자색인 검정으로 둬요 |
| `search-field` | app | `base:enabled` | `text.fontSize` | 11 (`SearchTextField.swift:16`) | — | — | — | `$font-size.caption1` | 채택 |  |
| `search-field` | app | `base:enabled` | `text.fontWeight` | `.medium` (`SearchTextField.swift:16`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `search-field` | app | `base:enabled` | `placeholder.color` | `mainGray` #777777 (`SearchTextField.swift:42`) | — | — | — | `$color.role.text-secondary` | 채택 |  |
| `search-field` | app | `base:enabled` | `placeholder.fontWeight` | `.regular` (`SearchTextField.swift:41`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `search-field` | app | `base:enabled` | `cursor.color` | `mainBlack` #333333 (`SearchTextField.swift:20`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `search-field` | app | `base:enabled` | `icon.size` | 17 (`SearchTextField.swift:32`) | — | — | — | `17px` | 채택 |  |
| `search-field` | app | `base:enabled` | `icon.color` | `mainGray` #777777 (`SearchTextField.swift:31`) | — | — | — | `$color.role.text-secondary` | 채택 |  |

### TextField (`text-field`)

iOS `RoundedTextField`(`DSKit/Component/TextField/RoundedTextField.swift`)예요. 회원가입과 프로필 설정의 닉네임 입력이 써요. `status`의 `error`는 iOS의 `duplicate` · `invalidSpace` · `tooShort`예요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `text-field` | app | `base:enabled` | `root.height` | 48 (`RoundedTextField.swift:70`) | — | — | — | `48px` | 채택 |  |
| `text-field` | app | `base:enabled` | `root.paddingX` | 16 (`RoundedTextField.swift:49, :58, :66`) | — | — | — | `16px` | 채택 | 간격 토큰에 16이 없어요 |
| `text-field` | app | `base:enabled` | `root.cornerRadius` | 테두리 8 (`RoundedTextField.swift:73`) | — | — | — | `8px` | 채택 | 내용은 5로 자르지만(:71) 보이는 테두리는 8이에요 |
| `text-field` | app | `base:enabled` | `root.strokeWidth` | 0.8 (`RoundedTextField.swift:74`) | — | — | — | `0.8px` | 채택 |  |
| `text-field` | app | `base:enabled` | `root.duration` | easeInOut 0.15초 (`RoundedTextField.swift:76`) | — | — | — | `150ms` | 채택 | 테두리 색이 바뀌는 시간 |
| `text-field` | app | `base:enabled` | `text.color` | `mainBlack` #333333 (`RoundedTextField.swift:56`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `text-field` | app | `base:enabled` | `text.fontSize` | 12 (`RoundedTextField.swift:55`) | — | — | — | `$font-size.body4` | 채택 |  |
| `text-field` | app | `base:enabled` | `text.fontWeight` | `.medium` (`RoundedTextField.swift:55`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `text-field` | app | `base:enabled` | `placeholder.color` | `mainGray2` #AAAAAA (`RoundedTextField.swift:48`) | — | — | — | `$color.role.text-tertiary` | 채택 |  |
| `text-field` | app | `base:enabled` | `statusIcon.size` | 15 (`RoundedTextField.swift:65`) | — | — | — | `15px` | 채택 |  |
| `text-field` | app | `status=none:enabled` | `root.strokeColor` | `mainGray3` #CCCCCC (`RoundedTextField.swift:12`) | — | — | — | `$color.role.border` | 채택 |  |
| `text-field` | app | `status=success:enabled` | `root.strokeColor` | `mainGreen` #006813 (`RoundedTextField.swift:14`) | — | — | — | `$color.role.success` | 채택 |  |
| `text-field` | app | `status=success:enabled` | `statusIcon.color` | 에셋 `Success` #006813 (`Success.imageset`) | — | — | — | `$color.role.success` | 채택 |  |
| `text-field` | app | `status=error:enabled` | `root.strokeColor` | `mainRed` #DD0000 (`RoundedTextField.swift:16`) | — | — | — | `$color.role.error` | 채택 |  |
| `text-field` | app | `status=error:enabled` | `statusIcon.color` | 에셋 `Fail` #DD0000 (`Fail.imageset`) | — | — | — | `$color.role.error` | 채택 |  |

### Tag (`tag`)

iOS `PopupCategoryTag`(`DSKit/Component/Tag/PopupCategoryTag.swift`)예요. 팝업 상세 화면이 써요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `tag` | app | `base:enabled` | `root.paddingY` | 5 (`PopupCategoryTag.swift:17`) | — | — | — | `$dimension.s5` | 채택 |  |
| `tag` | app | `base:enabled` | `root.paddingX` | 10 (`PopupCategoryTag.swift:18`) | — | — | — | `$dimension.s10` | 채택 |  |
| `tag` | app | `base:enabled` | `root.cornerRadius` | 10 (`PopupCategoryTag.swift:20`) | — | — | — | `$radius.medium` | 채택 |  |
| `tag` | app | `base:enabled` | `root.color` | `subOrange2` #FFF6ED (`PopupCategoryTag.swift:19`) | — | — | — | `$color.role.brand-subtle` | 채택 |  |
| `tag` | app | `base:enabled` | `label.color` | `subOrange` #DE5C00 (`PopupCategoryTag.swift:16`) | — | — | — | `$color.role.brand` | 수정 | #DE5C00은 토큰에 없어 가장 가까운 #FF7A00. 옅은 배경에서 글자가 더 흐려져요. 진한 주황 토큰을 더할지 정해야 해요 |
| `tag` | app | `base:enabled` | `label.fontSize` | 11 (`PopupCategoryTag.swift:13`) | — | — | — | `$font-size.caption1` | 채택 |  |
| `tag` | app | `base:enabled` | `label.fontWeight` | `.regular` (`PopupCategoryTag.swift:13`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `tag` | app | `base:enabled` | `label.lineHeight` | 15.4pt (`PopupCategoryTag.swift:14`) | — | — | — | `$line-height.ratio` | 채택 | 15.4 ÷ 11 = 1.4 |

### Skeleton (`skeleton`)

iOS `PPSkeletonBlock`과 `ppSkeletonShimmer()`(`DSKit/Component/Skeleton/PPSkeleton.swift`)예요. 팝업 상세 화면이 써요. "동작 줄이기"를 켜면 빛이 멈춰요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `skeleton` | app | `base:enabled` | `block.color` | `PPColor.divider` #EEEEEE (`PPSkeleton.swift:20`) | — | — | — | `$color.role.divider` | 채택 |  |
| `skeleton` | app | `base:enabled` | `block.cornerRadius` | `PPRadius.small` 5 (`PPSkeleton.swift:12`) | — | — | — | `$radius.small` | 채택 | 기본값. 블록마다 바꿀 수 있어요 |
| `skeleton` | app | `base:enabled` | `shimmer.color` | `PPColor.background` #FFFFFF (`PPSkeleton.swift:56`) | — | — | — | `$color.role.background` | 채택 |  |
| `skeleton` | app | `base:enabled` | `shimmer.opacity` | 0.7 (`PPSkeleton.swift:56`) | — | — | — | `0.7` | 채택 | 띠 가운데. 양 끝은 0 |
| `skeleton` | app | `base:enabled` | `shimmer.widthRatio` | 0.6 (`PPSkeleton.swift:40`) | — | — | — | `0.6` | 채택 | 묶음 폭에 대한 띠의 폭 |
| `skeleton` | app | `base:enabled` | `shimmer.duration` | 1.3초 (`PPSkeleton.swift:42`) | — | — | — | `1300ms` | 채택 | 한 번 지나가는 시간 |

### SelectSheet (`select-sheet`)

iOS `SortButtonSheet`(`DSKit/Component/Button/SortButton.swift:66-122`)예요. 홈과 캘린더의 정렬 시트예요. 시트를 올리고 내리는 일은 부르는 쪽이 하고, 이 컴포넌트는 시트 안의 내용이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `select-sheet` | app | `base:enabled` | `root.paddingTop` | 28 (`SortButton.swift:118`) | — | — | — | `28px` | 채택 | 간격 토큰에 28이 없어요 |
| `select-sheet` | app | `base:enabled` | `root.paddingX` | 28 (`SortButton.swift:119`) | — | — | — | `28px` | 채택 | 간격 토큰에 28이 없어요 |
| `select-sheet` | app | `base:enabled` | `root.color` | `PPColor.background` #FFFFFF (`PPSystemSheetStyle.swift:9`) | — | — | — | `$color.role.background` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `root.cornerRadius` | 시스템 시트 = 지정 없음, 지도 시트 30 (`PPBottomSheetStyle.swift:16`) | — | — | — | `30px` | 수정 | 정렬 시트는 시스템 모서리를 써요. 코드에 값이 있는 지도 시트의 30을 Android · TypeScript에 써요 |
| `select-sheet` | app | `base:enabled` | `title.color` | `mainBlack` #333333 (`SortButton.swift:80`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `title.fontSize` | 17 (`SortButton.swift:81`) | — | — | — | `$font-size.title3` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `title.fontWeight` | `.bold` (`SortButton.swift:81`) | — | — | — | `$font-weight.bold` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `closeIcon.size` | 시스템 글꼴 17 bold (`SortButton.swift:70`) | — | — | — | `17px` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `closeIcon.color` | `.black` #000000 (`SortButton.swift:87`) | — | — | — | `$color.role.text-strong` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `list.marginTop` | 28 (`SortButton.swift:114`) | — | — | — | `28px` | 채택 | 간격 토큰에 28이 없어요 |
| `select-sheet` | app | `base:enabled` | `list.gap` | 10 (`SortButton.swift:93`) | — | — | — | `$dimension.s10` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `option.height` | 40 (`SortButton.swift:109`) | — | — | — | `40px` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `option.gap` | 15 (`SortButton.swift:99`) | — | — | — | `$dimension.s15` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `optionLabel.color` | `mainBlack` #333333 (`SortButton.swift:105`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `optionLabel.fontSize` | 15 (`SortButton.swift:106`) | — | — | — | `$font-size.body1` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `optionLabel.fontWeight` | `.regular` (`SortButton.swift:106`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `radio.size` | 15 (`SortButton.swift:102`) | — | — | — | `15px` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `radio.strokeColor` | 에셋 `circle` 테두리 (`circle.imageset`) | — | — | — | `$color.role.border` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `radio.strokeWidth` | 에셋 `circle` 테두리 두께 (`circle.imageset`) | — | — | — | `0.75px` | 수정 | 에셋 그림에서 잰 비율(폭의 5%) |
| `select-sheet` | app | `base:enabled` | `radio.dotColor` | 에셋 `circle` 가운데 점 (`circle.imageset`) | — | — | — | `$color.role.divider` | 채택 |  |
| `select-sheet` | app | `base:enabled` | `radio.dotSize` | 에셋 `circle` 가운데 점 (`circle.imageset`) | — | — | — | `6.75px` | 수정 | 에셋 그림에서 잰 비율(폭의 45%) |
| `select-sheet` | app | `base:selected` | `radio.strokeColor` | 에셋 `circle_filled` (`circle_filled.imageset`) | — | — | — | `$color.role.brand` | 채택 | 고르면 원 전체를 채우고 가운데만 비워요 |
| `select-sheet` | app | `base:selected` | `radio.color` | 에셋 `circle_filled` (`circle_filled.imageset`) | — | — | — | `$color.role.brand` | 채택 |  |
| `select-sheet` | app | `base:selected` | `radio.dotColor` | 에셋 `circle_filled` 가운데 (`circle_filled.imageset`) | — | — | — | `$color.role.background` | 채택 |  |

## 화면에서 뽑은 공용 컴포넌트 · 앱 세트 (iOS, 10차)

PopPang-iOS `origin/main` `36c5d09`에서 두 화면 이상이 쓰거나 Seed Design에도 있는 화면 부품 10개예요. DSKit에 따로 있는 것(IconButton · Calendar · KeywordChip)과 화면 파일 안에 있는 것을 함께 뽑았어요. 값은 iOS 기준이고(1차 D-14), 색은 역할 토큰을 가리켜요. AOS · RN · FE의 지금 값은 비교하지 않아서 그 열은 비워요. 판정은 AI 제안이고 사용자 확인 전이에요(2026-12-20).

### IconButton (`icon-button`)

iOS `IconButton`(`DSKit/Component/Button/IconButton.swift`)이에요. 캘린더 · 찜 · 홈 · 마이페이지의 위쪽 바가 써요. 누를 때 모습은 `PressableButtonStyle`이 정해요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `icon-button` | app | `base:enabled` | `root.padding` | 10 (`IconButton.swift:28, :36`) | — | — | — | `$dimension.s10` | 채택 | 그림 바깥까지 누르는 영역이에요 |
| `icon-button` | app | `base:enabled` | `root.cornerRadius` | 6 (`IconButton.swift:29, :37`) | — | — | — | `6px` | 채택 | 반경 토큰에 6이 없어요 |
| `icon-button` | app | `base:enabled` | `icon.size` | 20 (`IconButton.swift:12`) | — | — | — | `$dimension.s20` | 채택 | 기본값. 검색 그림은 25로 넘겨요 |
| `icon-button` | app | `base:enabled` | `icon.color` | 에셋 `Bell` 색 (`Bell.imageset`) | — | — | — | `$color.role.text-primary` | 채택 | 에셋 그림의 색은 #333333이에요 |
| `icon-button` | app | `base:pressed` | `root.scale` | 0.95 (`PressableButtonStyle.swift:16`) | — | — | — | `0.95` | 채택 |  |
| `icon-button` | app | `base:pressed` | `root.opacity` | 0.85 (`PressableButtonStyle.swift:17`) | — | — | — | `0.85` | 채택 |  |
| `icon-button` | app | `base:pressed` | `root.duration` | easeInOut 0.1초 (`PressableButtonStyle.swift:18`) | — | — | — | `100ms` | 채택 |  |

### ListItem (`list-item`)

iOS 마이페이지의 `NavigationButton`(`ProfileFeatureView.swift:315-409`)과 키워드 알림 줄(`:55-76`)이에요. `size`의 `large`는 맨 위 닉네임 줄이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `list-item` | app | `base:enabled` | `root.paddingX` | 24 (`ProfileFeatureView.swift:49, :76, :81`) | — | — | — | `$dimension.s24` | 채택 |  |
| `list-item` | app | `base:enabled` | `root.paddingY` | 줄 사이 20 (`ProfileFeatureView.swift:40`) | — | — | — | `$dimension.s10` | 수정 | 줄 사이 20을 위아래 10씩 나눠 누르는 영역에 넣었어요 |
| `list-item` | app | `base:enabled` | `root.gap` | `HStack` 기본 간격 (`ProfileFeatureView.swift:370`) | — | — | — | `$dimension.s8` | 수정 | 코드에 값이 없어요. 글자가 길 때 오른쪽과 떨어지는 폭이에요 |
| `list-item` | app | `base:enabled` | `title.color` | `subBlack` #000000 (`ProfileFeatureView.swift:336`) | — | — | — | `$color.role.text-strong` | 채택 |  |
| `list-item` | app | `base:enabled` | `title.fontSize` | 12 (`ProfileFeatureView.swift:335`) | — | — | — | `$font-size.body4` | 채택 |  |
| `list-item` | app | `base:enabled` | `title.fontWeight` | `.regular` (`ProfileFeatureView.swift:334`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `list-item` | app | `base:enabled` | `title.lineHeight` | ppStyleFont 기본 1.4 (`ProfileFeatureView.swift:373`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(6차 D-9) |
| `list-item` | app | `base:enabled` | `title.letterSpacing` | ppStyleFont 기본 0.02em (`ProfileFeatureView.swift:373`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `list-item` | app | `base:enabled` | `description.color` | `subBlack` #000000 (`ProfileFeatureView.swift:380`) | — | — | — | `$color.role.text-strong` | 채택 |  |
| `list-item` | app | `base:enabled` | `description.fontSize` | 10 (`ProfileFeatureView.swift:60, :377`) | — | — | — | `$font-size.caption2` | 채택 |  |
| `list-item` | app | `base:enabled` | `description.fontWeight` | `.light` (`ProfileFeatureView.swift:60, :377`) | — | — | — | `$font-weight.light` | 채택 |  |
| `list-item` | app | `base:enabled` | `description.lineHeight` | ppStyleFont 기본 1.4 (`ProfileFeatureView.swift:60`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(6차 D-9) |
| `list-item` | app | `base:enabled` | `description.letterSpacing` | ppStyleFont 기본 0.02em (`ProfileFeatureView.swift:60`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `list-item` | app | `base:enabled` | `arrowIcon.size` | 16 (`ProfileFeatureView.swift:388`) | — | — | — | `16px` | 채택 | 간격 토큰에 16이 없어요 |
| `list-item` | app | `base:enabled` | `arrowIcon.color` | 에셋 `navigationButton` #AAAAAA (`navigationButton.imageset`) | — | — | — | `$color.role.text-tertiary` | 채택 |  |
| `list-item` | app | `size=large:enabled` | `title.fontSize` | 15 (`ProfileFeatureView.swift:45`) | — | — | — | `$font-size.body1` | 채택 |  |
| `list-item` | app | `size=large:enabled` | `title.fontWeight` | `.bold` (`ProfileFeatureView.swift:44`) | — | — | — | `$font-weight.bold` | 채택 |  |

### Switch (`switch`)

iOS 마이페이지 키워드 알림 줄의 시스템 `Toggle`(`ProfileFeatureView.swift:65-74`)이에요. 앱 코드에 있는 값은 켠 색뿐이라, 나머지는 iOS 18 시스템 스위치 크기를 옮긴 제안이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `switch` | app | `base:enabled` | `root.width` | 시스템 `Toggle` (`ProfileFeatureView.swift:65`) | — | — | — | `51px` | 수정 | 코드에 값이 없어요. iOS 18 시스템 스위치 크기예요 |
| `switch` | app | `base:enabled` | `root.height` | 시스템 `Toggle` (`ProfileFeatureView.swift:65`) | — | — | — | `31px` | 수정 | 코드에 값이 없어요. iOS 18 시스템 스위치 크기예요 |
| `switch` | app | `base:enabled` | `root.padding` | 시스템 `Toggle` (`ProfileFeatureView.swift:65`) | — | — | — | `2px` | 수정 | 손잡이와 가장자리 사이예요 |
| `switch` | app | `base:enabled` | `root.color` | 시스템 `Toggle` (`ProfileFeatureView.swift:65`) | — | — | — | `$color.role.divider` | 수정 | 시스템 회색은 토큰에 없어 가장 가까운 #EEEEEE |
| `switch` | app | `base:enabled` | `root.duration` | 시스템 `Toggle` (`ProfileFeatureView.swift:65`) | — | — | — | `200ms` | 수정 | 코드에 값이 없어요 |
| `switch` | app | `base:enabled` | `thumb.size` | 시스템 `Toggle` (`ProfileFeatureView.swift:65`) | — | — | — | `27px` | 수정 | 높이 31에서 양쪽 2를 뺀 크기예요 |
| `switch` | app | `base:enabled` | `thumb.color` | 시스템 `Toggle` (`ProfileFeatureView.swift:65`) | — | — | — | `$color.role.background` | 수정 | 시스템 흰색이에요 |
| `switch` | app | `base:enabled` | `thumb.shadowColor` | 시스템 `Toggle` (`ProfileFeatureView.swift:65`) | — | — | — | `$color.role.text-strong` | 수정 |  |
| `switch` | app | `base:enabled` | `thumb.shadowOpacity` | 시스템 `Toggle` (`ProfileFeatureView.swift:65`) | — | — | — | `0.15` | 수정 | 옅은 회색 위 흰 손잡이가 보이게 해요 |
| `switch` | app | `base:enabled` | `thumb.shadowY` | 시스템 `Toggle` (`ProfileFeatureView.swift:65`) | — | — | — | `3px` | 수정 |  |
| `switch` | app | `base:enabled` | `thumb.shadowBlur` | 시스템 `Toggle` (`ProfileFeatureView.swift:65`) | — | — | — | `$dimension.s8` | 수정 |  |
| `switch` | app | `base:selected` | `root.color` | `mainOrange` #FF7A00 (`ProfileFeatureView.swift:73`) | — | — | — | `$color.role.brand` | 채택 |  |
| `switch` | app | `base:disabled` | `root.opacity` | 시스템 `Toggle` (`ProfileFeatureView.swift:74`) | — | — | — | `0.5` | 수정 | 코드에 값이 없어요 |

### Calendar (`calendar`)

iOS `CustomCalendar`(`DSKit/Component/Calendar/CustomCalendar.swift`)예요. 캘린더 화면과 찜 화면이 써요. 달을 넘기면 그 달에서 오늘과 같은 날을 골라요(그날이 없으면 마지막 날).

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `calendar` | app | `base:enabled` | `root.paddingX` | `.contentPadding` 15 (`CustomCalendar.swift:42`) | — | — | — | `$dimension.screen-horizontal` | 채택 |  |
| `calendar` | app | `base:enabled` | `header.paddingX` | 10 (`CustomCalendar.swift:32`) | — | — | — | `$dimension.s10` | 채택 |  |
| `calendar` | app | `base:enabled` | `title.color` | `mainBlack` #333333 (`CustomCalendar.swift:83`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `calendar` | app | `base:enabled` | `title.fontSize` | 17 (`CustomCalendar.swift:82`) | — | — | — | `$font-size.title3` | 채택 |  |
| `calendar` | app | `base:enabled` | `title.fontWeight` | `.medium` (`CustomCalendar.swift:82`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `calendar` | app | `base:enabled` | `title.lineHeight` | ppStyleFont 기본 1.4 (`CustomCalendar.swift:82`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(6차 D-9) |
| `calendar` | app | `base:enabled` | `title.letterSpacing` | ppStyleFont 기본 0.02em (`CustomCalendar.swift:82`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `calendar` | app | `base:enabled` | `arrowIcon.size` | 시스템 글꼴 20 (`CustomCalendar.swift:75, :91`) | — | — | — | `$dimension.s20` | 채택 |  |
| `calendar` | app | `base:enabled` | `arrowIcon.color` | `mainBlack` #333333 (`CustomCalendar.swift:76, :92`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `calendar` | app | `base:enabled` | `weekday.marginTop` | 20 + `VStack` 기본 간격 8 (`CustomCalendar.swift:22, :34`) | — | — | — | `28px` | 수정 | 두 간격을 더했어요 |
| `calendar` | app | `base:enabled` | `weekday.color` | `mainGray2` #AAAAAA (`CustomCalendar.swift:120`) | — | — | — | `$color.role.text-tertiary` | 채택 |  |
| `calendar` | app | `base:enabled` | `weekday.fontSize` | 12 (`CustomCalendar.swift:119`) | — | — | — | `$font-size.body4` | 채택 |  |
| `calendar` | app | `base:enabled` | `weekday.fontWeight` | `.regular` (`CustomCalendar.swift:119`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `calendar` | app | `base:enabled` | `weekday.lineHeight` | ppStyleFont 기본 1.4 (`CustomCalendar.swift:119`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(6차 D-9) |
| `calendar` | app | `base:enabled` | `weekday.letterSpacing` | ppStyleFont 기본 0.02em (`CustomCalendar.swift:119`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `calendar` | app | `base:enabled` | `grid.columns` | 7 (`CustomCalendar.swift:133`) | — | — | — | `7` | 채택 |  |
| `calendar` | app | `base:enabled` | `grid.marginTop` | `VStack` 기본 간격 8 (`CustomCalendar.swift:22`) | — | — | — | `$dimension.s8` | 수정 | 코드에 값이 없어 SwiftUI 기본 간격을 적었어요 |
| `calendar` | app | `base:enabled` | `grid.gap` | 15 (`CustomCalendar.swift:136`) | — | — | — | `$dimension.s15` | 채택 | 줄 사이 간격 |
| `calendar` | app | `base:enabled` | `cell.height` | 43 (`CustomCalendar.swift:216`) | — | — | — | `43px` | 수정 | 원 28 · 간격 5 · 건수 10을 더한 높이예요. 43을 넘겨 위로 밀리던 아래 빈칸 10(:212)은 뺐어요 |
| `calendar` | app | `base:enabled` | `cell.gap` | 5 (`CustomCalendar.swift:190`) | — | — | — | `$dimension.s5` | 채택 | 원과 건수 사이 |
| `calendar` | app | `base:enabled` | `day.size` | 28 (`CustomCalendar.swift:195`) | — | — | — | `28px` | 채택 | 고른 날 원의 크기 |
| `calendar` | app | `base:enabled` | `dayLabel.color` | `mainBlack` #333333 (`CustomCalendar.swift:199`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `calendar` | app | `base:enabled` | `dayLabel.fontSize` | 12 (`CustomCalendar.swift:198`) | — | — | — | `$font-size.body4` | 채택 |  |
| `calendar` | app | `base:enabled` | `dayLabel.fontWeight` | `.bold` (`CustomCalendar.swift:198`) | — | — | — | `$font-weight.bold` | 채택 |  |
| `calendar` | app | `base:enabled` | `dayLabel.letterSpacing` | ppStyleFont 기본 0.02em (`CustomCalendar.swift:198`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `calendar` | app | `base:enabled` | `countLabel.color` | `mainOrange` #FF7A00 (`CustomCalendar.swift:205`) | — | — | — | `$color.role.brand` | 채택 |  |
| `calendar` | app | `base:enabled` | `countLabel.fontSize` | 8 (`CustomCalendar.swift:204`) | — | — | — | `8px` | 채택 | 글자 크기 토큰에 8이 없어요 |
| `calendar` | app | `base:enabled` | `countLabel.fontWeight` | `.medium` (`CustomCalendar.swift:204`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `calendar` | app | `base:enabled` | `countLabel.letterSpacing` | ppStyleFont 기본 0.02em (`CustomCalendar.swift:204`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `calendar` | app | `base:enabled` | `countLabel.height` | 10 (`CustomCalendar.swift:206`) | — | — | — | `$dimension.s10` | 채택 | 건수가 없는 날도 자리를 비워 둬요 |
| `calendar` | app | `base:selected` | `day.color` | `mainOrange` #FF7A00 (`CustomCalendar.swift:194`) | — | — | — | `$color.role.brand` | 채택 |  |
| `calendar` | app | `base:selected` | `dayLabel.color` | `mainWhite` #F1F1F1 (`CustomCalendar.swift:199`) | — | — | — | `$color.role.text-on-brand` | 채택 |  |

### ListPopupCell (`list-popup-cell`)

iOS `CalendarPopupCell`(`CalendarFeatureV2/Sources/Presentation/CalendarFeatureView.swift:233-306`)이에요. 찜 화면의 `FavoriteCalendarPopupCell`과 알림 화면의 `AlertPopupCell`이 같은 모습이에요(알림은 주소 위 여백이 10 더 있어요).

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `list-popup-cell` | app | `base:enabled` | `image.width` | 106 (`CalendarFeatureView.swift:249`) | — | — | — | `106px` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `image.height` | 133 (`CalendarFeatureView.swift:249`) | — | — | — | `133px` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `image.placeholderColor` | `mainGray3` #CCCCCC (`CalendarFeatureView.swift:244`) | — | — | — | `$color.palette.main-gray3` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `content.marginLeft` | 18 (`CalendarFeatureView.swift:299`) | — | — | — | `18px` | 채택 | 간격 토큰에 18이 없어요 |
| `list-popup-cell` | app | `base:enabled` | `content.paddingY` | 10 (`CalendarFeatureView.swift:300`) | — | — | — | `$dimension.s10` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `address.color` | `mainBlack` #333333 (`CalendarFeatureView.swift:255`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `address.fontSize` | 12 (`CalendarFeatureView.swift:254`) | — | — | — | `$font-size.body4` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `address.fontWeight` | `.regular` (`CalendarFeatureView.swift:254`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `address.lineHeight` | 지정 없음 = 글꼴 기본 (`CalendarFeatureView.swift:254`) | — | — | — | `1.151` | 수정 | S-CoreDream 기본 줄 높이 1.151배(6차 D-9) |
| `list-popup-cell` | app | `base:enabled` | `name.color` | `mainBlack` #333333 (`CalendarFeatureView.swift:259`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `name.fontSize` | 14 (`CalendarFeatureView.swift:258`) | — | — | — | `$font-size.body2` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `name.fontWeight` | `.medium` (`CalendarFeatureView.swift:258`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `name.lineHeight` | 지정 없음 = 글꼴 기본 (`CalendarFeatureView.swift:258`) | — | — | — | `1.151` | 수정 | S-CoreDream 기본 줄 높이 1.151배(6차 D-9) |
| `list-popup-cell` | app | `base:enabled` | `name.maxLines` | 1 (`CalendarFeatureView.swift:260`) | — | — | — | `1` | 채택 | 넘치면 끝을 …로 줄여요 |
| `list-popup-cell` | app | `base:enabled` | `name.marginTop` | 5 (`CalendarFeatureView.swift:262`) | — | — | — | `$dimension.s5` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `period.color` | `mainGray` #777777 (`CalendarFeatureView.swift:266`) | — | — | — | `$color.role.text-secondary` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `period.fontSize` | 12 (`CalendarFeatureView.swift:265`) | — | — | — | `$font-size.body4` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `period.fontWeight` | `.regular` (`CalendarFeatureView.swift:265`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `period.lineHeight` | ppStyleFont 기본 1.4 (`CalendarFeatureView.swift:265`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(6차 D-9) |
| `list-popup-cell` | app | `base:enabled` | `period.letterSpacing` | −1pt 고정 (`CalendarFeatureView.swift:265`) | — | — | — | `-1px` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `period.marginTop` | 5 (`CalendarFeatureView.swift:267`) | — | — | — | `$dimension.s5` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `stats.gap` | 5 (`CalendarFeatureView.swift:271, :285`) | — | — | — | `$dimension.s5` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `viewCount.iconSize` | 12 (`CalendarFeatureView.swift:277`) | — | — | — | `$dimension.s12` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `viewCount.iconColor` | 에셋 `viewCount` #666666 (`viewCount.imageset`) | — | — | — | `$color.role.text-secondary` | 수정 | #666666은 토큰에 없어 가장 가까운 #777777 |
| `list-popup-cell` | app | `base:enabled` | `viewCount.color` | 지정 없음 = 시스템 글자색 (`CalendarFeatureView.swift:279`) | — | — | — | `$color.role.text-strong` | 수정 | 코드에 값이 없어요. 라이트 시스템 글자색인 검정으로 둬요 |
| `list-popup-cell` | app | `base:enabled` | `viewCount.fontSize` | 9 (`CalendarFeatureView.swift:280`) | — | — | — | `$font-size.caption3` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `viewCount.fontWeight` | `.regular` (`CalendarFeatureView.swift:280`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `viewCount.lineHeight` | ppStyleFont 기본 1.4 (`CalendarFeatureView.swift:280`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(6차 D-9) |
| `list-popup-cell` | app | `base:enabled` | `viewCount.letterSpacing` | ppStyleFont 기본 0.02em (`CalendarFeatureView.swift:280`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `favoriteCount.iconSize` | 12 (`CalendarFeatureView.swift:290`) | — | — | — | `$dimension.s12` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `favoriteCount.color` | `mainGray` #777777 (`CalendarFeatureView.swift:296`) | — | — | — | `$color.role.text-secondary` | 채택 | 그림과 숫자에 같은 색을 칠해요 |
| `list-popup-cell` | app | `base:enabled` | `favoriteCount.fontSize` | 9 (`CalendarFeatureView.swift:293`) | — | — | — | `$font-size.caption3` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `favoriteCount.fontWeight` | `.regular` (`CalendarFeatureView.swift:293`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `list-popup-cell` | app | `base:enabled` | `favoriteCount.lineHeight` | ppStyleFont 기본 1.4 (`CalendarFeatureView.swift:293`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(6차 D-9) |
| `list-popup-cell` | app | `base:enabled` | `favoriteCount.letterSpacing` | ppStyleFont 기본 0.02em (`CalendarFeatureView.swift:293`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `list-popup-cell` | app | `base:selected` | `favoriteCount.color` | `mainOrange` #FF7A00 (`CalendarFeatureView.swift:296`) | — | — | — | `$color.role.brand` | 채택 | 찜한 팝업 |

### KeywordChip (`keyword-chip`)

iOS `SearchFlowButton`(`DSKit/Component/Layout/SearchFlowLayout.swift:3-41`)이에요. 검색 화면과 알림 키워드 화면이 써요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `keyword-chip` | app | `base:enabled` | `root.paddingLeft` | 14 (`SearchFlowLayout.swift:33`) | — | — | — | `14px` | 채택 | 간격 토큰에 14가 없어요 |
| `keyword-chip` | app | `base:enabled` | `root.gap` | 20 (`SearchFlowLayout.swift:20`) | — | — | — | `$dimension.s20` | 채택 | 글자와 지우기 버튼 사이 |
| `keyword-chip` | app | `base:enabled` | `root.cornerRadius` | 20 (`SearchFlowLayout.swift:35`) | — | — | — | `20px` | 채택 | 반경 토큰에 20이 없어요 |
| `keyword-chip` | app | `base:enabled` | `root.strokeWidth` | 1.5 (`SearchFlowLayout.swift:36`) | — | — | — | `1.5px` | 채택 |  |
| `keyword-chip` | app | `base:enabled` | `root.strokeColor` | `mainGray5` #EEEEEE (`SearchFlowLayout.swift:37`) | — | — | — | `$color.role.divider` | 채택 |  |
| `keyword-chip` | app | `base:enabled` | `label.color` | `mainBlack` #333333 (`SearchFlowLayout.swift:23`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `keyword-chip` | app | `base:enabled` | `label.fontSize` | 9 (`SearchFlowLayout.swift:22`) | — | — | — | `$font-size.caption3` | 채택 |  |
| `keyword-chip` | app | `base:enabled` | `label.fontWeight` | `.regular` (`SearchFlowLayout.swift:22`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `keyword-chip` | app | `base:enabled` | `label.lineHeight` | 지정 없음 = 글꼴 기본 (`SearchFlowLayout.swift:22`) | — | — | — | `1.151` | 수정 | S-CoreDream 기본 줄 높이 1.151배(6차 D-9) |
| `keyword-chip` | app | `base:enabled` | `removeButton.padding` | 5 (`SearchFlowLayout.swift:30`) | — | — | — | `$dimension.s5` | 채택 |  |
| `keyword-chip` | app | `base:enabled` | `removeIcon.size` | 25 (`SearchFlowLayout.swift:28`) | — | — | — | `25px` | 채택 | 그림 파일에 여백이 있어 엑스는 7쯤으로 보여요 |
| `keyword-chip` | app | `base:enabled` | `removeIcon.color` | `mainBlack` #333333 (`SearchFlowLayout.swift:29`) | — | — | — | `$color.role.text-primary` | 채택 |  |

### PageIndicator (`page-indicator`)

iOS 온보딩의 `pageIndicator()`(`OnboardingFeatureV2/Sources/Presentation/OnboardingFeatureView.swift:62-71`)예요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `page-indicator` | app | `base:enabled` | `root.gap` | 10 (`OnboardingFeatureView.swift:63`) | — | — | — | `$dimension.s10` | 채택 |  |
| `page-indicator` | app | `base:enabled` | `dot.width` | 8 (`OnboardingFeatureView.swift:67`) | — | — | — | `$dimension.s8` | 채택 |  |
| `page-indicator` | app | `base:enabled` | `dot.height` | 8 (`OnboardingFeatureView.swift:67`) | — | — | — | `$dimension.s8` | 채택 | 양 끝이 둥글어요 |
| `page-indicator` | app | `base:enabled` | `dot.color` | `onboardingDot` #D9D9D9 (`OnboardingFeatureView.swift:66`) | — | — | — | `$color.role.border` | 수정 | #D9D9D9는 토큰에 없어 가장 가까운 #CCCCCC |
| `page-indicator` | app | `base:enabled` | `dot.duration` | easeInOut 0.5초 (`OnboardingFeatureView.swift:70`) | — | — | — | `500ms` | 채택 |  |
| `page-indicator` | app | `base:selected` | `dot.width` | 17 (`OnboardingFeatureView.swift:67`) | — | — | — | `17px` | 채택 |  |
| `page-indicator` | app | `base:selected` | `dot.color` | `mainBlack` #333333 (`OnboardingFeatureView.swift:66`) | — | — | — | `$color.role.text-primary` | 채택 |  |

### ProgressBar (`progress-bar`)

iOS 회원가입 머리의 `progressBar`(`AuthFeatureV2/Sources/Presentation/RegisterComponents.swift:176-187`)예요. 앱은 폭을 270으로 고정하지만, 여기서는 놓인 자리의 폭을 채워요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `progress-bar` | app | `base:enabled` | `track.height` | 4 (`RegisterComponents.swift:9`) | — | — | — | `$dimension.s4` | 채택 | 양 끝이 둥글어요 |
| `progress-bar` | app | `base:enabled` | `track.color` | `registerTrack` #EDEDED (`RegisterComponents.swift:180`) | — | — | — | `$color.role.divider` | 수정 | #EDEDED는 토큰에 없어 가장 가까운 #EEEEEE |
| `progress-bar` | app | `base:enabled` | `indicator.color` | `mainOrange` #FF7A00 (`RegisterComponents.swift:182`) | — | — | — | `$color.role.brand` | 채택 |  |
| `progress-bar` | app | `base:enabled` | `indicator.duration` | easeInOut 0.3초 (`RegisterComponents.swift:186`) | — | — | — | `300ms` | 채택 |  |

### EmptyState (`empty-state`)

iOS 검색 화면의 "검색결과가 없습니다."(`SearchFeatureView.swift:72-85`)예요. 버튼은 팝업 상세의 "팝업을 찾을 수 없어요"(`PopupDetailFeatureView.swift:186-212`)에서 왔어요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `empty-state` | app | `base:enabled` | `icon.size` | 50 (`SearchFeatureView.swift:77`) | — | — | — | `50px` | 채택 |  |
| `empty-state` | app | `base:enabled` | `icon.color` | 에셋 `noResult` #AAAAAA (`noResult.imageset`) | — | — | — | `$color.role.text-tertiary` | 채택 |  |
| `empty-state` | app | `base:enabled` | `title.color` | `mainBlack` #333333 (`SearchFeatureView.swift:81`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `empty-state` | app | `base:enabled` | `title.fontSize` | 14 (`SearchFeatureView.swift:80`) | — | — | — | `$font-size.body2` | 채택 |  |
| `empty-state` | app | `base:enabled` | `title.fontWeight` | `.medium` (`SearchFeatureView.swift:80`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `empty-state` | app | `base:enabled` | `title.lineHeight` | ppStyleFont 기본 1.4 (`SearchFeatureView.swift:80`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(6차 D-9) |
| `empty-state` | app | `base:enabled` | `title.letterSpacing` | ppStyleFont 기본 0.02em (`SearchFeatureView.swift:80`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `empty-state` | app | `base:enabled` | `title.marginTop` | 10 (`SearchFeatureView.swift:82`) | — | — | — | `$dimension.s10` | 채택 |  |
| `empty-state` | app | `base:enabled` | `action.marginTop` | 16 (`PopupDetailFeatureView.swift:187`) | — | — | — | `16px` | 채택 | 간격 토큰에 16이 없어요 |
| `empty-state` | app | `base:enabled` | `action.height` | 40 (`PopupDetailFeatureView.swift:204`) | — | — | — | `40px` | 채택 | 양 끝이 둥글어요 |
| `empty-state` | app | `base:enabled` | `action.paddingX` | 20 (`PopupDetailFeatureView.swift:203`) | — | — | — | `$dimension.s20` | 채택 |  |
| `empty-state` | app | `base:enabled` | `action.color` | `mainOrange` #FF7A00 (`PopupDetailFeatureView.swift:205`) | — | — | — | `$color.role.brand` | 채택 |  |
| `empty-state` | app | `base:enabled` | `actionLabel.color` | `subWhite` #FFFFFF (`PopupDetailFeatureView.swift:202`) | — | — | — | `$color.role.background` | 채택 |  |
| `empty-state` | app | `base:enabled` | `actionLabel.fontSize` | 14 (`PopupDetailFeatureView.swift:201`) | — | — | — | `$font-size.body2` | 채택 |  |
| `empty-state` | app | `base:enabled` | `actionLabel.fontWeight` | `.medium` (`PopupDetailFeatureView.swift:201`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `empty-state` | app | `base:pressed` | `action.scale` | 0.95 (`PressableButtonStyle.swift:16`) | — | — | — | `0.95` | 채택 |  |
| `empty-state` | app | `base:pressed` | `action.opacity` | 0.85 (`PressableButtonStyle.swift:17`) | — | — | — | `0.85` | 채택 |  |
| `empty-state` | app | `base:pressed` | `action.duration` | easeInOut 0.1초 (`PressableButtonStyle.swift:18`) | — | — | — | `100ms` | 채택 |  |

### Toast (`toast`)

iOS 팝업 상세에서 주소를 복사하면 나오는 "복사되었습니다."(`PopupDetailFeatureView.swift:82-99`)예요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `toast` | app | `base:enabled` | `root.minWidth` | 폭 200 고정 (`PopupDetailFeatureView.swift:85`) | — | — | — | `200px` | 수정 | 고정하면 긴 글이 잘려서 가장 좁은 폭으로 바꿨어요 |
| `toast` | app | `base:enabled` | `root.height` | 30 (`PopupDetailFeatureView.swift:85`) | — | — | — | `30px` | 채택 |  |
| `toast` | app | `base:enabled` | `root.paddingX` | 없음 (`PopupDetailFeatureView.swift:85`) | — | — | — | `$dimension.s15` | 수정 | 긴 글일 때 양옆 여백이에요 |
| `toast` | app | `base:enabled` | `root.cornerRadius` | 10 (`PopupDetailFeatureView.swift:87`) | — | — | — | `$radius.medium` | 채택 |  |
| `toast` | app | `base:enabled` | `root.color` | `mainWhite` #F1F1F1 (`PopupDetailFeatureView.swift:86`) | — | — | — | `$color.palette.main-white` | 채택 |  |
| `toast` | app | `base:enabled` | `root.marginTop` | 16 (`PopupDetailFeatureView.swift:88`) | — | — | — | `16px` | 채택 | 화면 윗변에서 떨어지는 간격 |
| `toast` | app | `base:enabled` | `root.duration` | `withAnimation` 기본 (`PopupDetailFeatureView.swift:95`) | — | — | — | `350ms` | 수정 | SwiftUI 기본 움직임 길이예요 |
| `toast` | app | `base:enabled` | `root.visibleDuration` | 1.5초 (`PopupDetailFeatureView.swift:94`) | — | — | — | `1500ms` | 채택 | 보이는 시간 |
| `toast` | app | `base:enabled` | `label.color` | 지정 없음 = 시스템 글자색 (`PopupDetailFeatureView.swift:84`) | — | — | — | `$color.role.text-primary` | 수정 | 코드에 값이 없어요. 본문 글자색으로 둬요 |
| `toast` | app | `base:enabled` | `label.fontSize` | 지정 없음 = 시스템 17 (`PopupDetailFeatureView.swift:84`) | — | — | — | `$font-size.body3` | 수정 | 앱 글꼴이 아닌 시스템 글꼴이에요. 높이 30에 맞춰 13으로 둬요 |
| `toast` | app | `base:enabled` | `label.fontWeight` | 지정 없음 (`PopupDetailFeatureView.swift:84`) | — | — | — | `$font-weight.regular` | 수정 | body3의 기본 굵기예요 |

## 지도 · 상세 · 가입 화면의 공용 컴포넌트 · 앱 세트 (iOS, 11차)

PopPang-iOS `origin/main` `36c5d09`의 지도, 팝업 상세, 회원가입 화면과 DSKit에서 뽑은 부품 10개예요. 값은 iOS 기준이고(1차 D-14), 색은 토큰을 가리켜요. 그림자의 흐림은 SwiftUI 반지름의 두 배로 적어요. AOS · RN · FE의 지금 값은 비교하지 않아서 그 열은 비워요. 판정은 AI 제안이고 사용자 확인 전이에요(2026-12-20).

### FilterChip (`filter-chip`)

iOS 지도 화면 검색창 아래의 `MapFilterChipRow`(`MapFeatureV2/Sources/Presentation/MapFeatureComponents.swift:100-153`)예요. `type`의 `menu`는 글자와 화살표, `icon`은 필터 그림만 있는 칩이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `filter-chip` | app | `base:enabled` | `root.height` | 30 (`MapFeatureComponents.swift:113, :140`) | — | — | — | `30px` | 채택 |  |
| `filter-chip` | app | `base:enabled` | `root.cornerRadius` | `Capsule` (`MapFeatureComponents.swift:148`) | — | — | — | `9999px` | 채택 |  |
| `filter-chip` | app | `base:enabled` | `root.color` | `.white` (`MapFeatureComponents.swift:149`) | — | — | — | `$color.role.background` | 채택 |  |
| `filter-chip` | app | `base:enabled` | `root.shadowColor` | 검정 (`MapFeatureComponents.swift:151`) | — | — | — | `$color.role.text-strong` | 채택 |  |
| `filter-chip` | app | `base:enabled` | `root.shadowOpacity` | 0.06 (`MapFeatureComponents.swift:151`) | — | — | — | `0.06` | 채택 |  |
| `filter-chip` | app | `base:enabled` | `root.shadowY` | 1 (`MapFeatureComponents.swift:151`) | — | — | — | `1px` | 채택 |  |
| `filter-chip` | app | `base:enabled` | `root.shadowBlur` | 반지름 4 (`MapFeatureComponents.swift:151`) | — | — | — | `$dimension.s8` | 채택 | 흐림 반지름 4의 두 배예요 |
| `filter-chip` | app | `base:enabled` | `label.color` | `chipText` #333333 (`MapFeatureComponents.swift:16, :138`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `filter-chip` | app | `base:enabled` | `label.fontSize` | 13 (`MapFeatureComponents.swift:133`) | — | — | — | `$font-size.body3` | 채택 |  |
| `filter-chip` | app | `base:enabled` | `label.fontWeight` | `.medium` (`MapFeatureComponents.swift:133`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `filter-chip` | app | `base:enabled` | `label.maxLines` | 1 (`MapFeatureComponents.swift:134`) | — | — | — | `1` | 채택 |  |
| `filter-chip` | app | `base:enabled` | `chevronIcon.size` | SF 기호 `chevron.down` 10pt (`MapFeatureComponents.swift:136`) | — | — | — | `$dimension.s10` | 채택 | 열려 있으면 위를 봐요 |
| `filter-chip` | app | `base:enabled` | `chevronIcon.color` | `chipText` #333333 (`MapFeatureComponents.swift:138`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `filter-chip` | app | `base:enabled` | `filterIcon.size` | SF 기호 `slider.horizontal.3` 14pt (`MapFeatureComponents.swift:111`) | — | — | — | `16px` | 채택 | 기호 14pt를 재면 그림이 14.2 × 13이에요. 16 칸에 그려요 |
| `filter-chip` | app | `base:enabled` | `filterIcon.color` | `chipText` #333333 (`MapFeatureComponents.swift:112`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `filter-chip` | app | `type=menu:enabled` | `root.paddingX` | 12 (`MapFeatureComponents.swift:139`) | — | — | — | `$dimension.s12` | 채택 |  |
| `filter-chip` | app | `type=menu:enabled` | `root.gap` | 4 (`MapFeatureComponents.swift:131`) | — | — | — | `$dimension.s4` | 채택 |  |
| `filter-chip` | app | `type=icon:enabled` | `root.width` | 35 (`MapFeatureComponents.swift:113`) | — | — | — | `35px` | 채택 |  |
| `filter-chip` | app | `base:selected` | `root.color` | `brandSubtle` #FFF6ED (`MapFeatureComponents.swift:149`) | — | — | — | `$color.role.brand-subtle` | 채택 |  |
| `filter-chip` | app | `base:selected` | `root.strokeColor` | `brand` #FF7A00 (`MapFeatureComponents.swift:150`) | — | — | — | `$color.role.brand` | 채택 |  |
| `filter-chip` | app | `base:selected` | `root.strokeWidth` | 1 (`MapFeatureComponents.swift:150`) | — | — | — | `1px` | 채택 | 안쪽으로 그려요 |
| `filter-chip` | app | `base:selected` | `label.color` | `brand` #FF7A00 (`MapFeatureComponents.swift:138`) | — | — | — | `$color.role.brand` | 채택 |  |
| `filter-chip` | app | `base:selected` | `chevronIcon.color` | `brand` #FF7A00 (`MapFeatureComponents.swift:138`) | — | — | — | `$color.role.brand` | 채택 |  |
| `filter-chip` | app | `base:selected` | `filterIcon.color` | `brand` #FF7A00 (`MapFeatureComponents.swift:112`) | — | — | — | `$color.role.brand` | 채택 |  |

### DropdownMenu (`dropdown-menu`)

iOS 지도 화면의 `MapDropdownMenu`(`MapFeatureComponents.swift:166-263`)예요. 카테고리 칩을 누르면 칩 아래 6 떨어져서 떠요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `dropdown-menu` | app | `base:enabled` | `root.width` | 220 (`MapFeatureComponents.swift:183`) | — | — | — | `220px` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `root.padding` | 8 (`MapFeatureComponents.swift:182`) | — | — | — | `$dimension.s8` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `root.cornerRadius` | 14 (`MapFeatureComponents.swift:184`) | — | — | — | `14px` | 채택 | 반경 토큰에 14가 없어요 |
| `dropdown-menu` | app | `base:enabled` | `root.color` | `.white` (`MapFeatureComponents.swift:184`) | — | — | — | `$color.role.background` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `root.strokeColor` | `divider` #F0F0F0 (`MapFeatureComponents.swift:19, :185`) | — | — | — | `$color.role.divider` | 수정 | #F0F0F0은 토큰에 없어 가장 가까운 #EEEEEE |
| `dropdown-menu` | app | `base:enabled` | `root.strokeWidth` | `strokeBorder` 기본 1 (`MapFeatureComponents.swift:185`) | — | — | — | `1px` | 채택 | 안쪽으로 그려요 |
| `dropdown-menu` | app | `base:enabled` | `root.shadowColor` | 검정 (`MapFeatureComponents.swift:186`) | — | — | — | `$color.role.text-strong` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `root.shadowOpacity` | 0.12 (`MapFeatureComponents.swift:186`) | — | — | — | `0.12` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `root.shadowY` | 4 (`MapFeatureComponents.swift:186`) | — | — | — | `$dimension.s4` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `root.shadowBlur` | 반지름 12 (`MapFeatureComponents.swift:186`) | — | — | — | `$dimension.s24` | 채택 | 흐림 반지름 12의 두 배예요 |
| `dropdown-menu` | app | `base:enabled` | `list.maxHeight` | 252 (`MapFeatureComponents.swift:207`) | — | — | — | `252px` | 채택 | 여섯 줄이에요. 더 많으면 안에서 스크롤해요 |
| `dropdown-menu` | app | `base:enabled` | `option.height` | 42 (`MapFeatureComponents.swift:253`) | — | — | — | `42px` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `option.paddingX` | 12 (`MapFeatureComponents.swift:252`) | — | — | — | `$dimension.s12` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `optionLabel.color` | `MapColor.text` #191919 (`MapFeatureComponents.swift:244`) | — | — | — | `$color.role.text-primary` | 수정 | #191919는 토큰에 없어요. #333333과 #000000의 가운데라 역할이 같은 본문 글자색으로 둬요 |
| `dropdown-menu` | app | `base:enabled` | `optionLabel.fontSize` | 15 (`MapFeatureComponents.swift:243`) | — | — | — | `$font-size.body1` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `optionLabel.fontWeight` | `.regular` (`MapFeatureComponents.swift:243`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `footer.marginTop` | 6 (`MapFeatureComponents.swift:235`) | — | — | — | `6px` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `footer.gap` | 6 (`MapFeatureComponents.swift:209`) | — | — | — | `6px` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `reset.width` | 70 (`MapFeatureComponents.swift:216`) | — | — | — | `70px` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `reset.height` | 40 (`MapFeatureComponents.swift:216`) | — | — | — | `40px` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `reset.cornerRadius` | 10 (`MapFeatureComponents.swift:217`) | — | — | — | `$radius.medium` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `reset.color` | `segment` #F4F4F4 (`MapFeatureComponents.swift:20, :217`) | — | — | — | `$color.palette.main-white` | 수정 | #F4F4F4는 토큰에 없어 가장 가까운 #F1F1F1 |
| `dropdown-menu` | app | `base:enabled` | `resetLabel.color` | `chipText` #333333 (`MapFeatureComponents.swift:215`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `resetLabel.fontSize` | 14 (`MapFeatureComponents.swift:214`) | — | — | — | `$font-size.body2` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `resetLabel.fontWeight` | `.medium` (`MapFeatureComponents.swift:214`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `apply.height` | 40 (`MapFeatureComponents.swift:230`) | — | — | — | `40px` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `apply.cornerRadius` | 10 (`MapFeatureComponents.swift:231`) | — | — | — | `$radius.medium` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `apply.color` | `brand` #FF7A00 (`MapFeatureComponents.swift:231`) | — | — | — | `$color.role.brand` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `applyLabel.color` | `.white` (`MapFeatureComponents.swift:228`) | — | — | — | `$color.role.background` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `applyLabel.fontSize` | 14 (`MapFeatureComponents.swift:227`) | — | — | — | `$font-size.body2` | 채택 |  |
| `dropdown-menu` | app | `base:enabled` | `applyLabel.fontWeight` | `.bold` (`MapFeatureComponents.swift:227`) | — | — | — | `$font-weight.bold` | 채택 |  |
| `dropdown-menu` | app | `base:selected` | `optionLabel.color` | `brand` #FF7A00 (`MapFeatureComponents.swift:244`) | — | — | — | `$color.role.brand` | 채택 |  |
| `dropdown-menu` | app | `base:selected` | `optionLabel.fontWeight` | `.medium` (`MapFeatureComponents.swift:243`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `dropdown-menu` | app | `base:selected` | `checkIcon.size` | SF 기호 `checkmark` 13pt (`MapFeatureComponents.swift:248`) | — | — | — | `$dimension.s12` | 채택 | 기호 13pt를 재면 그림이 11.2 × 12예요 |
| `dropdown-menu` | app | `base:selected` | `checkIcon.color` | `brand` #FF7A00 (`MapFeatureComponents.swift:249`) | — | — | — | `$color.role.brand` | 채택 |  |

### FloatingButton (`floating-button`)

iOS 지도 화면의 `MapFloatingPill`(`MapFeatureComponents.swift:663-692`)과 `MapCircleButton`(`:694-714`)이에요. `layout`의 `label`이 앞의 것, `icon`이 뒤의 것이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `floating-button` | app | `base:enabled` | `root.shadowColor` | 검정 (`MapFeatureComponents.swift:688, :708`) | — | — | — | `$color.role.text-strong` | 채택 |  |
| `floating-button` | app | `base:enabled` | `root.shadowOpacity` | 0.15 (`MapFeatureComponents.swift:688, :708`) | — | — | — | `0.15` | 채택 |  |
| `floating-button` | app | `base:enabled` | `root.shadowY` | 2 (`MapFeatureComponents.swift:688, :708`) | — | — | — | `2px` | 채택 |  |
| `floating-button` | app | `layout=label:enabled` | `root.height` | 38 (`MapFeatureComponents.swift:664`) | — | — | — | `38px` | 채택 |  |
| `floating-button` | app | `layout=label:enabled` | `root.paddingX` | 18 (`MapFeatureComponents.swift:685`) | — | — | — | `18px` | 채택 |  |
| `floating-button` | app | `layout=label:enabled` | `root.gap` | 6 (`MapFeatureComponents.swift:678`) | — | — | — | `6px` | 채택 |  |
| `floating-button` | app | `layout=label:enabled` | `root.cornerRadius` | `Capsule` (`MapFeatureComponents.swift:687`) | — | — | — | `9999px` | 채택 |  |
| `floating-button` | app | `layout=label:enabled` | `root.shadowBlur` | 반지름 8 (`MapFeatureComponents.swift:688`) | — | — | — | `16px` | 채택 | 흐림 반지름 8의 두 배예요 |
| `floating-button` | app | `layout=label:enabled` | `label.fontSize` | 14 (`MapFeatureComponents.swift:682`) | — | — | — | `$font-size.body2` | 채택 |  |
| `floating-button` | app | `layout=label:enabled` | `label.fontWeight` | `.bold` (`MapFeatureComponents.swift:682`) | — | — | — | `$font-weight.bold` | 채택 |  |
| `floating-button` | app | `layout=label:enabled` | `icon.size` | SF 기호 `map` 13pt (`MapFeatureComponents.swift:680`) | — | — | — | `16px` | 채택 | 기호 13pt를 재면 그림이 13.2예요. 여백이 있는 24 격자 아이콘으로는 16이에요 |
| `floating-button` | app | `layout=icon:enabled` | `root.size` | 42 (`MapFeatureComponents.swift:695`) | — | — | — | `42px` | 채택 |  |
| `floating-button` | app | `layout=icon:enabled` | `root.shadowBlur` | 반지름 6 (`MapFeatureComponents.swift:708`) | — | — | — | `$dimension.s12` | 채택 | 흐림 반지름 6의 두 배예요 |
| `floating-button` | app | `layout=icon:enabled` | `icon.size` | SF 기호 `scope` 17pt (`MapFeatureComponents.swift:704`) | — | — | — | `$dimension.s24` | 채택 | 기호 17pt를 재면 그림이 21.9예요. 여백이 있는 24 격자 아이콘으로는 24예요 |
| `floating-button` | app | `tone=light:enabled` | `root.color` | `.white` (`MapFeatureComponents.swift:687, :707`) | — | — | — | `$color.role.background` | 채택 |  |
| `floating-button` | app | `tone=light:enabled` | `label.color` | `MapColor.text` #191919 (`MapFeatureComponents.swift:684`) | — | — | — | `$color.role.text-primary` | 수정 | #191919는 토큰에 없어요. #333333과 #000000의 가운데라 역할이 같은 본문 글자색으로 둬요 |
| `floating-button` | app | `tone=light:enabled` | `icon.color` | `MapColor.text` #191919 (`MapFeatureComponents.swift:684, :705`) | — | — | — | `$color.role.text-primary` | 수정 | #191919는 토큰에 없어요. #333333과 #000000의 가운데라 역할이 같은 본문 글자색으로 둬요 |
| `floating-button` | app | `tone=dark:enabled` | `root.color` | `dark` #191919 (`MapFeatureComponents.swift:21, :687`) | — | — | — | `$color.palette.main-black` | 수정 | #191919는 토큰에 없어요. 본문 글자와 같은 #333333으로 맞춰요 |
| `floating-button` | app | `tone=dark:enabled` | `label.color` | `.white` (`MapFeatureComponents.swift:684`) | — | — | — | `$color.role.background` | 채택 |  |
| `floating-button` | app | `tone=dark:enabled` | `icon.color` | `.white` (`MapFeatureComponents.swift:684`) | — | — | — | `$color.role.background` | 채택 |  |

### PopupPreviewCard (`popup-preview-card`)

iOS 지도 화면의 `MapPreviewCard`(`MapFeatureComponents.swift:494-564`)예요. 분류 · 지역은 [Badge](#badge-badge)로 그려요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `popup-preview-card` | app | `base:enabled` | `root.padding` | 16 (`MapFeatureComponents.swift:560`) | — | — | — | `16px` | 채택 | 간격 토큰에 16이 없어요 |
| `popup-preview-card` | app | `base:enabled` | `root.gap` | 14 (`MapFeatureComponents.swift:502`) | — | — | — | `14px` | 채택 | 내용과 아래 버튼 사이예요 |
| `popup-preview-card` | app | `base:enabled` | `root.cornerRadius` | 18 (`MapFeatureComponents.swift:561`) | — | — | — | `18px` | 채택 | 반경 토큰에 18이 없어요 |
| `popup-preview-card` | app | `base:enabled` | `root.color` | `.white` (`MapFeatureComponents.swift:561`) | — | — | — | `$color.role.background` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `root.shadowColor` | 검정 (`MapFeatureComponents.swift:562`) | — | — | — | `$color.role.text-strong` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `root.shadowOpacity` | 0.12 (`MapFeatureComponents.swift:562`) | — | — | — | `0.12` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `root.shadowY` | 4 (`MapFeatureComponents.swift:562`) | — | — | — | `$dimension.s4` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `root.shadowBlur` | 반지름 14 (`MapFeatureComponents.swift:562`) | — | — | — | `28px` | 채택 | 흐림 반지름 14의 두 배예요 |
| `popup-preview-card` | app | `base:enabled` | `image.width` | 72 (`MapFeatureComponents.swift:504`) | — | — | — | `72px` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `image.height` | 92 (`MapFeatureComponents.swift:504`) | — | — | — | `92px` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `image.cornerRadius` | 8 (`MapFeatureComponents.swift:504`) | — | — | — | `$dimension.s8` | 채택 | 반경 토큰에 8이 없어 간격 토큰을 써요 |
| `popup-preview-card` | app | `base:enabled` | `image.placeholderColor` | `mainGray3` #CCCCCC (`MapFeatureComponents.swift:482`) | — | — | — | `$color.palette.main-gray3` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `content.marginX` | 14 (`MapFeatureComponents.swift:503`) | — | — | — | `14px` | 채택 | 사진 · 닫기 버튼과의 사이예요 |
| `popup-preview-card` | app | `base:enabled` | `content.gap` | 8 (`MapFeatureComponents.swift:506`) | — | — | — | `$dimension.s8` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `badges.gap` | 4 (`MapFeatureComponents.swift:571`) | — | — | — | `$dimension.s4` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `name.color` | `MapColor.text` #191919 (`MapFeatureComponents.swift:511`) | — | — | — | `$color.role.text-primary` | 수정 | #191919는 토큰에 없어요. #333333과 #000000의 가운데라 역할이 같은 본문 글자색으로 둬요 |
| `popup-preview-card` | app | `base:enabled` | `name.fontSize` | 16 (`MapFeatureComponents.swift:510`) | — | — | — | `16px` | 채택 | 글자 크기 토큰에 16이 없어요 |
| `popup-preview-card` | app | `base:enabled` | `name.fontWeight` | `.extraBold` (`MapFeatureComponents.swift:510`) | — | — | — | `$font-weight.extra-bold` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `name.lineHeight` | 지정 없음 = 글꼴 기본 (`MapFeatureComponents.swift:510`) | — | — | — | `1.151` | 수정 | S-CoreDream 기본 줄 높이 1.151배(6차 D-9) |
| `popup-preview-card` | app | `base:enabled` | `name.maxLines` | 2 (`MapFeatureComponents.swift:512`) | — | — | — | `2` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `period.color` | `secondaryText` #8A8A8A (`MapFeatureComponents.swift:17, :518`) | — | — | — | `$color.role.text-secondary` | 수정 | #8A8A8A는 토큰에 없어 가장 가까운 #777777 |
| `popup-preview-card` | app | `base:enabled` | `period.fontSize` | 13 (`MapFeatureComponents.swift:517`) | — | — | — | `$font-size.body3` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `period.fontWeight` | `.regular` (`MapFeatureComponents.swift:517`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `period.lineHeight` | 지정 없음 = 글꼴 기본 (`MapFeatureComponents.swift:517`) | — | — | — | `1.151` | 수정 | S-CoreDream 기본 줄 높이 1.151배(6차 D-9) |
| `popup-preview-card` | app | `base:enabled` | `close.size` | 24 (`MapFeatureComponents.swift:527`) | — | — | — | `$dimension.s24` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `closeIcon.size` | SF 기호 `xmark` 15pt (`MapFeatureComponents.swift:525`) | — | — | — | `$dimension.s12` | 채택 | 기호 15pt를 재면 그림이 11.8이에요 |
| `popup-preview-card` | app | `base:enabled` | `closeIcon.color` | `secondaryText` #8A8A8A (`MapFeatureComponents.swift:526`) | — | — | — | `$color.role.text-secondary` | 수정 | #8A8A8A는 토큰에 없어 가장 가까운 #777777 |
| `popup-preview-card` | app | `base:enabled` | `footer.gap` | 8 (`MapFeatureComponents.swift:533`) | — | — | — | `$dimension.s8` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `favorite.size` | 43 (`MapFeatureComponents.swift:538`) | — | — | — | `43px` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `favorite.cornerRadius` | 10 (`MapFeatureComponents.swift:540`) | — | — | — | `$radius.medium` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `favorite.strokeColor` | `border` #E3E3E3 (`MapFeatureComponents.swift:18, :541`) | — | — | — | `$color.role.divider` | 수정 | #E3E3E3은 토큰에 없어 가장 가까운 #EEEEEE |
| `popup-preview-card` | app | `base:enabled` | `favorite.strokeWidth` | 1 (`MapFeatureComponents.swift:541`) | — | — | — | `1px` | 채택 | 안쪽으로 그려요 |
| `popup-preview-card` | app | `base:enabled` | `favorite.iconSize` | SF 기호 `heart` 18pt (`MapFeatureComponents.swift:536`) | — | — | — | `$dimension.s20` | 채택 | 기호 18pt를 재면 그림이 18이에요. 앱 하트 그림은 여백이 있어 20이에요 |
| `popup-preview-card` | app | `base:enabled` | `favorite.color` | `MapColor.text` #191919 (`MapFeatureComponents.swift:537`) | — | — | — | `$color.role.text-primary` | 수정 | #191919는 토큰에 없어요. #333333과 #000000의 가운데라 역할이 같은 본문 글자색으로 둬요 |
| `popup-preview-card` | app | `base:enabled` | `action.height` | 43 (`MapFeatureComponents.swift:554`) | — | — | — | `43px` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `action.cornerRadius` | 10 (`MapFeatureComponents.swift:555`) | — | — | — | `$radius.medium` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `action.color` | `brand` #FF7A00 (`MapFeatureComponents.swift:555`) | — | — | — | `$color.role.brand` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `actionLabel.color` | `.white` (`MapFeatureComponents.swift:552`) | — | — | — | `$color.role.background` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `actionLabel.fontSize` | 15 (`MapFeatureComponents.swift:551`) | — | — | — | `$font-size.body1` | 채택 |  |
| `popup-preview-card` | app | `base:enabled` | `actionLabel.fontWeight` | `.bold` (`MapFeatureComponents.swift:551`) | — | — | — | `$font-weight.bold` | 채택 |  |
| `popup-preview-card` | app | `base:selected` | `favorite.strokeColor` | `brand` #FF7A00 (`MapFeatureComponents.swift:541`) | — | — | — | `$color.role.brand` | 채택 |  |
| `popup-preview-card` | app | `base:selected` | `favorite.color` | `brand` #FF7A00 (`MapFeatureComponents.swift:537`) | — | — | — | `$color.role.brand` | 채택 |  |

### Badge (`badge`)

iOS 지도 화면 카드의 `MapBadge`(`MapFeatureComponents.swift:422-454`)예요. `tone`의 `brand`가 카테고리, `neutral`이 지역이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `badge` | app | `base:enabled` | `root.height` | 17 (`MapFeatureComponents.swift:437`) | — | — | — | `17px` | 채택 |  |
| `badge` | app | `base:enabled` | `root.paddingX` | 6 (`MapFeatureComponents.swift:436`) | — | — | — | `6px` | 채택 |  |
| `badge` | app | `base:enabled` | `root.cornerRadius` | 5 (`MapFeatureComponents.swift:438`) | — | — | — | `$radius.small` | 채택 |  |
| `badge` | app | `base:enabled` | `label.fontSize` | 11 (`MapFeatureComponents.swift:433`) | — | — | — | `$font-size.caption1` | 채택 |  |
| `badge` | app | `base:enabled` | `label.fontWeight` | `.medium` (`MapFeatureComponents.swift:433`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `badge` | app | `base:enabled` | `label.maxLines` | 1 (`MapFeatureComponents.swift:435`) | — | — | — | `1` | 채택 |  |
| `badge` | app | `tone=brand:enabled` | `root.color` | `categoryBackground` #FDEFE6 (`MapFeatureComponents.swift:23`) | — | — | — | `$color.role.brand-subtle` | 수정 | #FDEFE6은 토큰에 없어 가장 가까운 #FFF6ED |
| `badge` | app | `tone=brand:enabled` | `label.color` | `categoryText` #D9530B (`MapFeatureComponents.swift:22`) | — | — | — | `$color.role.brand` | 수정 | #D9530B는 토큰에 없어 가장 가까운 #FF7A00 |
| `badge` | app | `tone=neutral:enabled` | `root.color` | `regionBackground` #F4F4F4 (`MapFeatureComponents.swift:25`) | — | — | — | `$color.palette.main-white` | 수정 | #F4F4F4는 토큰에 없어 가장 가까운 #F1F1F1 |
| `badge` | app | `tone=neutral:enabled` | `label.color` | `regionText` #AAAAAA (`MapFeatureComponents.swift:24`) | — | — | — | `$color.role.text-tertiary` | 채택 | 앱 값 그대로예요. 바탕과의 명암비가 약 2:1로 낮아요 |

### InfoList (`info-list`)

iOS 팝업 상세의 `InfoView`(`PopupDetailFeatureView.swift:293-370`)예요. 날짜 줄만 자간이 -1인데(`:343`), 여기서는 줄마다 같게 0으로 둬요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `info-list` | app | `base:enabled` | `list.gap` | 8 (`PopupDetailFeatureView.swift:298`) | — | — | — | `$dimension.s8` | 채택 |  |
| `info-list` | app | `base:enabled` | `label.color` | `mainGray` #777777 (`PopupDetailFeatureView.swift:305`) | — | — | — | `$color.role.text-secondary` | 채택 |  |
| `info-list` | app | `base:enabled` | `label.fontSize` | 15 (`PopupDetailFeatureView.swift:302`) | — | — | — | `$font-size.body1` | 채택 |  |
| `info-list` | app | `base:enabled` | `label.fontWeight` | `.regular` (`PopupDetailFeatureView.swift:302`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `info-list` | app | `base:enabled` | `label.lineHeight` | 21pt (`PopupDetailFeatureView.swift:303`) | — | — | — | `$line-height.ratio` | 채택 | 15 × 1.4 = 21이에요 |
| `info-list` | app | `base:enabled` | `value.color` | `mainBlack` #333333 (`PopupDetailFeatureView.swift:314`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `info-list` | app | `base:enabled` | `value.fontSize` | 15 (`PopupDetailFeatureView.swift:311`) | — | — | — | `$font-size.body1` | 채택 |  |
| `info-list` | app | `base:enabled` | `value.fontWeight` | `.regular` (`PopupDetailFeatureView.swift:311`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `info-list` | app | `base:enabled` | `value.lineHeight` | 21pt (`PopupDetailFeatureView.swift:312`) | — | — | — | `$line-height.ratio` | 채택 | 15 × 1.4 = 21이에요 |
| `info-list` | app | `base:enabled` | `value.marginLeft` | 20 (`PopupDetailFeatureView.swift:299`) | — | — | — | `$dimension.s20` | 채택 |  |
| `info-list` | app | `base:enabled` | `copyButton.size` | 20 (`PopupDetailFeatureView.swift:324`) | — | — | — | `$dimension.s20` | 채택 |  |
| `info-list` | app | `base:enabled` | `copyButton.marginLeft` | 20에서 -15 (`PopupDetailFeatureView.swift:299, :327`) | — | — | — | `$dimension.s5` | 채택 |  |
| `info-list` | app | `base:enabled` | `copyButton.color` | 에셋 `copy` #AAAAAA (`copy.imageset`) | — | — | — | `$color.role.text-tertiary` | 채택 |  |

### RelatedPopupCell (`related-popup-cell`)

iOS 팝업 상세 "이런 팝업은 어때?"의 `RecommendPopupCell`(`PopupDetailFeatureView.swift:584-619`)이에요. 앱은 높이를 182로 고정하지만, 여기서는 내용 높이만큼이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `related-popup-cell` | app | `base:enabled` | `root.width` | 115 (`PopupDetailFeatureView.swift:587`) | — | — | — | `115px` | 채택 |  |
| `related-popup-cell` | app | `base:enabled` | `image.height` | 115 (`PopupDetailFeatureView.swift:594`) | — | — | — | `115px` | 채택 | 정사각형이에요 |
| `related-popup-cell` | app | `base:enabled` | `image.placeholderColor` | 없음 (`PopupDetailFeatureView.swift:591`) | — | — | — | `$color.palette.main-gray3` | 수정 | 다른 카드와 같은 회색 자리로 둬요 |
| `related-popup-cell` | app | `base:enabled` | `address.color` | `mainBlack` #333333 (`PopupDetailFeatureView.swift:602`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `related-popup-cell` | app | `base:enabled` | `address.fontSize` | 12 (`PopupDetailFeatureView.swift:599`) | — | — | — | `$font-size.body4` | 채택 |  |
| `related-popup-cell` | app | `base:enabled` | `address.fontWeight` | `.regular` (`PopupDetailFeatureView.swift:599`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `related-popup-cell` | app | `base:enabled` | `address.lineHeight` | 16.8pt (`PopupDetailFeatureView.swift:600`) | — | — | — | `$line-height.ratio` | 채택 | 12 × 1.4 = 16.8이에요 |
| `related-popup-cell` | app | `base:enabled` | `address.maxLines` | 1 (`PopupDetailFeatureView.swift:603`) | — | — | — | `1` | 채택 |  |
| `related-popup-cell` | app | `base:enabled` | `address.marginTop` | 10 (`PopupDetailFeatureView.swift:605`) | — | — | — | `$dimension.s10` | 채택 |  |
| `related-popup-cell` | app | `base:enabled` | `name.color` | `mainBlack` #333333 (`PopupDetailFeatureView.swift:612`) | — | — | — | `$color.role.text-primary` | 채택 |  |
| `related-popup-cell` | app | `base:enabled` | `name.fontSize` | 12 (`PopupDetailFeatureView.swift:609`) | — | — | — | `$font-size.body4` | 채택 |  |
| `related-popup-cell` | app | `base:enabled` | `name.fontWeight` | `.medium` (`PopupDetailFeatureView.swift:609`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `related-popup-cell` | app | `base:enabled` | `name.lineHeight` | 16.8pt (`PopupDetailFeatureView.swift:610`) | — | — | — | `$line-height.ratio` | 채택 | 12 × 1.4 = 16.8이에요 |
| `related-popup-cell` | app | `base:enabled` | `name.maxLines` | 1 (`PopupDetailFeatureView.swift:613`) | — | — | — | `1` | 채택 |  |
| `related-popup-cell` | app | `base:enabled` | `name.marginTop` | 5 (`PopupDetailFeatureView.swift:615`) | — | — | — | `$dimension.s5` | 채택 |  |

### BottomActionBar (`bottom-action-bar`)

iOS 팝업 상세의 `BottomTabBarView`(`PopupDetailFeatureView.swift:445-479`)와 그 여백(`:169-172`)이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `bottom-action-bar` | app | `base:enabled` | `root.paddingY` | 10 (`PopupDetailFeatureView.swift:169`) | — | — | — | `$dimension.s10` | 채택 | 아래 안전 영역은 부르는 쪽이 더해요 |
| `bottom-action-bar` | app | `base:enabled` | `root.paddingLeft` | `contentPadding` 15 (`PopupDetailFeatureView.swift:170`) | — | — | — | `$dimension.screen-horizontal` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `root.paddingRight` | 15 + 10 (`PopupDetailFeatureView.swift:170-171`) | — | — | — | `25px` | 채택 | 찜 수가 길어질 자리예요 |
| `bottom-action-bar` | app | `base:enabled` | `root.gap` | 20 (`PopupDetailFeatureView.swift:451`) | — | — | — | `$dimension.s20` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `root.color` | `mainGray4` #F8F8F8 (`PopupDetailFeatureView.swift:172`) | — | — | — | `$color.role.background-secondary` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `action.height` | 40 (`PopupDetailFeatureView.swift:457`) | — | — | — | `40px` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `action.cornerRadius` | 5 (`MainOrangeButton.swift:51`) | — | — | — | `$radius.small` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `action.color` | `mainOrange` #FF7A00 (`MainOrangeButton.swift:21`) | — | — | — | `$color.role.brand` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `actionLabel.color` | `mainWhite` #F1F1F1 (`MainOrangeButton.swift:20`) | — | — | — | `$color.role.text-on-brand` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `actionLabel.fontSize` | 12 (`PopupDetailFeatureView.swift:454`) | — | — | — | `$font-size.body4` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `actionLabel.fontWeight` | `.medium` (`PopupDetailFeatureView.swift:454`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `favorite.gap` | 2 (`PopupDetailFeatureView.swift:461`) | — | — | — | `2px` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `favorite.iconSize` | 25 (`PopupDetailFeatureView.swift:638`) | — | — | — | `25px` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `favorite.color` | `.black` (`PopupDetailFeatureView.swift:639`) | — | — | — | `$color.role.text-strong` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `favoriteCount.color` | 지정 없음 = 시스템 글자색 (`PopupDetailFeatureView.swift:470`) | — | — | — | `$color.role.text-primary` | 수정 | 코드에 값이 없어요. 본문 글자색으로 둬요 |
| `bottom-action-bar` | app | `base:enabled` | `favoriteCount.fontSize` | 12 (`PopupDetailFeatureView.swift:472`) | — | — | — | `$font-size.body4` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `favoriteCount.fontWeight` | `.medium` (`PopupDetailFeatureView.swift:472`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `bottom-action-bar` | app | `base:enabled` | `favoriteCount.lineHeight` | 15pt (`PopupDetailFeatureView.swift:473`) | — | — | — | `1.25` | 채택 | 12 × 1.25 = 15예요 |
| `bottom-action-bar` | app | `base:pressed` | `action.scale` | 0.95 (`PressableButtonStyle.swift:16`) | — | — | — | `0.95` | 채택 |  |
| `bottom-action-bar` | app | `base:pressed` | `action.opacity` | 0.85 (`PressableButtonStyle.swift:17`) | — | — | — | `0.85` | 채택 |  |
| `bottom-action-bar` | app | `base:pressed` | `action.duration` | easeInOut 0.1초 (`PressableButtonStyle.swift:18`) | — | — | — | `100ms` | 채택 |  |
| `bottom-action-bar` | app | `base:selected` | `favorite.color` | `mainOrange` #FF7A00 (`PopupDetailFeatureView.swift:639`) | — | — | — | `$color.role.brand` | 채택 |  |

### StepHeader (`step-header`)

iOS 회원가입의 `RegisterHeader`(`AuthFeatureV2/Sources/Presentation/RegisterComponents.swift:144-187`)예요. 가운데 막대는 [ProgressBar](#progressbar-progress-bar)예요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `step-header` | app | `base:enabled` | `root.height` | 37 (`RegisterComponents.swift:8, :173`) | — | — | — | `37px` | 채택 |  |
| `step-header` | app | `base:enabled` | `root.paddingX` | 20 (`RegisterComponents.swift:6, :171`) | — | — | — | `$dimension.s20` | 채택 |  |
| `step-header` | app | `base:enabled` | `back.width` | 29 (`RegisterComponents.swift:159`) | — | — | — | `29px` | 채택 |  |
| `step-header` | app | `base:enabled` | `back.iconSize` | SF 기호 `chevron.left` 20pt (`RegisterComponents.swift:157`) | — | — | — | `$dimension.s20` | 채택 |  |
| `step-header` | app | `base:enabled` | `back.color` | `registerText` #1A1A1A (`RegisterComponents.swift:158`) | — | — | — | `$color.role.text-primary` | 수정 | #1A1A1A는 토큰에 없어요. 가장 가까운 #333333 |
| `step-header` | app | `base:enabled` | `progress.maxWidth` | 폭 270 고정 (`RegisterComponents.swift:9, :185`) | — | — | — | `270px` | 수정 | 좁은 화면에서 양옆과 겹치지 않게 줄어들어요 |
| `step-header` | app | `base:enabled` | `step.color` | `onboardingGray` #8B8B8B (`RegisterComponents.swift:169`) | — | — | — | `$color.role.text-secondary` | 수정 | #8B8B8B는 토큰에 없어 가장 가까운 #777777 |
| `step-header` | app | `base:enabled` | `step.fontSize` | 14 (`RegisterComponents.swift:168`) | — | — | — | `$font-size.body2` | 채택 |  |
| `step-header` | app | `base:enabled` | `step.fontWeight` | `.medium` (`RegisterComponents.swift:168`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `step-header` | app | `base:enabled` | `step.minWidth` | 없음 (`RegisterComponents.swift:167`) | — | — | — | `29px` | 수정 | 뒤로 가기와 같은 폭을 잡아 막대가 가운데에 와요 |

### Dialog (`dialog`)

iOS `CustomPopupView`(`DSKit/Component/View/Popup/CustomPopupView.swift`)예요. DSKit에 있지만 지금 화면은 시스템 알림창(`.alert`)을 써요. 그래서 버튼이 둘일 때의 모습과 `tone`의 `danger`(회원 탈퇴 · 비활성화)는 시스템 알림창의 쓰임을 보고 정한 제안이에요.

| 컴포넌트 | 세트 | 정의 키 | 슬롯.속성 | iOS 지금 값 | AOS 지금 값 | RN 지금 값 | FE 지금 값 | 제안 값 | 판정 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `dialog` | app | `base:enabled` | `overlay.color` | 검정 (`CustomPopupView.swift:23`) | — | — | — | `$color.role.text-strong` | 채택 |  |
| `dialog` | app | `base:enabled` | `overlay.opacity` | 0.4 (`CustomPopupView.swift:23`) | — | — | — | `0.4` | 채택 |  |
| `dialog` | app | `base:enabled` | `root.marginX` | 30 (`CustomPopupView.swift:57`) | — | — | — | `30px` | 채택 |  |
| `dialog` | app | `base:enabled` | `root.maxWidth` | 없음 | — | — | — | `330px` | 수정 | 넓은 화면에서 퍼지지 않게 막아요. 폭 390 화면에서 양옆 30을 뺀 값이에요 |
| `dialog` | app | `base:enabled` | `root.paddingTop` | 30 (`CustomPopupView.swift:52`) | — | — | — | `30px` | 채택 |  |
| `dialog` | app | `base:enabled` | `root.paddingX` | 20 (`CustomPopupView.swift:52`) | — | — | — | `$dimension.s20` | 채택 |  |
| `dialog` | app | `base:enabled` | `root.paddingBottom` | 20 (`CustomPopupView.swift:52`) | — | — | — | `$dimension.s20` | 채택 |  |
| `dialog` | app | `base:enabled` | `root.cornerRadius` | 16 (`CustomPopupView.swift:54`) | — | — | — | `$radius.large` | 채택 |  |
| `dialog` | app | `base:enabled` | `root.color` | `mainWhite` #F1F1F1 (`CustomPopupView.swift:55`) | — | — | — | `$color.role.background` | 수정 | 시트 · 메뉴와 같은 흰 바탕으로 맞춰요. 회색 취소 버튼이 바탕과 나뉘어 보여요 |
| `dialog` | app | `base:enabled` | `title.color` | 지정 없음 = 시스템 글자색 (`CustomPopupView.swift:27`) | — | — | — | `$color.role.text-primary` | 수정 | 코드에 값이 없어요. 본문 글자색으로 둬요 |
| `dialog` | app | `base:enabled` | `title.fontSize` | 17 (`CustomPopupView.swift:28`) | — | — | — | `$font-size.title3` | 채택 |  |
| `dialog` | app | `base:enabled` | `title.fontWeight` | `.bold` (`CustomPopupView.swift:28`) | — | — | — | `$font-weight.bold` | 채택 |  |
| `dialog` | app | `base:enabled` | `title.lineHeight` | ppStyleFont 기본 1.4 (`CustomPopupView.swift:28`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(6차 D-9) |
| `dialog` | app | `base:enabled` | `title.letterSpacing` | ppStyleFont 기본 0.02em (`CustomPopupView.swift:28`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `dialog` | app | `base:enabled` | `description.color` | 지정 없음 = 시스템 글자색 (`CustomPopupView.swift:31`) | — | — | — | `$color.role.text-primary` | 수정 | 코드에 값이 없어요. 본문 글자색으로 둬요 |
| `dialog` | app | `base:enabled` | `description.fontSize` | 14 (`CustomPopupView.swift:32`) | — | — | — | `$font-size.body2` | 채택 |  |
| `dialog` | app | `base:enabled` | `description.fontWeight` | `.regular` (`CustomPopupView.swift:32`) | — | — | — | `$font-weight.regular` | 채택 |  |
| `dialog` | app | `base:enabled` | `description.lineHeight` | ppStyleFont 기본 1.4 (`CustomPopupView.swift:32`) | — | — | — | `1.551` | 수정 | ppStyleFont 1.4 → 그려지는 줄 높이 1.551배(6차 D-9) |
| `dialog` | app | `base:enabled` | `description.letterSpacing` | ppStyleFont 기본 0.02em (`CustomPopupView.swift:32`) | — | — | — | `$letter-spacing.ratio` | 채택 |  |
| `dialog` | app | `base:enabled` | `description.marginTop` | 20 (`CustomPopupView.swift:35`) | — | — | — | `$dimension.s20` | 채택 |  |
| `dialog` | app | `base:enabled` | `description.paddingX` | 10, 가운데 정렬이면 30 (`CustomPopupView.swift:36`) | — | — | — | `$dimension.s10` | 수정 | 가운데 정렬 하나만 둬요. 긴 글도 들어가게 10이에요 |
| `dialog` | app | `base:enabled` | `actions.marginTop` | 20 (`CustomPopupView.swift:50`) | — | — | — | `$dimension.s20` | 채택 |  |
| `dialog` | app | `base:enabled` | `actions.gap` | 없음 | — | — | — | `$dimension.s8` | 수정 | 버튼이 둘일 때 사이예요. PopupPreviewCard의 아래 버튼과 같아요 |
| `dialog` | app | `base:enabled` | `confirm.height` | 글자 줄 높이 23.3 + 위아래 16 (`CustomPopupView.swift:42, :44`) | — | — | — | `55px` | 수정 | 그려지는 높이 55.3을 반올림했어요 |
| `dialog` | app | `base:enabled` | `confirm.cornerRadius` | 10 (`CustomPopupView.swift:47`) | — | — | — | `$radius.medium` | 채택 |  |
| `dialog` | app | `base:enabled` | `confirm.color` | `mainBlack` #333333 (`CustomPopupView.swift:46`) | — | — | — | `$color.palette.main-black` | 채택 |  |
| `dialog` | app | `base:enabled` | `confirmLabel.color` | `mainWhite` #F1F1F1 (`CustomPopupView.swift:45`) | — | — | — | `$color.palette.main-white` | 채택 |  |
| `dialog` | app | `base:enabled` | `confirmLabel.fontSize` | 15 (`CustomPopupView.swift:42`) | — | — | — | `$font-size.body1` | 채택 |  |
| `dialog` | app | `base:enabled` | `confirmLabel.fontWeight` | `.medium` (`CustomPopupView.swift:42`) | — | — | — | `$font-weight.medium` | 채택 |  |
| `dialog` | app | `base:enabled` | `cancel.color` | 없음 | — | — | — | `$color.palette.main-white` | 수정 | 앱에 없는 버튼이에요. DropdownMenu의 초기화 버튼과 같은 바탕이에요 |
| `dialog` | app | `base:enabled` | `cancelLabel.color` | 없음 | — | — | — | `$color.role.text-primary` | 수정 | 앱에 없는 버튼이에요 |
| `dialog` | app | `tone=danger:enabled` | `confirm.color` | 시스템 알림창의 `.destructive` 빨강 (`ProfileFeatureView.swift:244`) | — | — | — | `$color.role.error` | 수정 | 시스템 빨강 대신 오류 역할 색을 써요 |
