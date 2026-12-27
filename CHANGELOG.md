# 변경 기록

Poppang Design의 버전별 변경이에요. 패키지 8개(iOS SPM · Android 토큰 · Android 컴포넌트 · 웹 · Tailwind 테마 · React · React Native 토큰 · React Native 컴포넌트)가 원천 버전 하나를 같이 써요. iOS SPM은 product 두 개(`PopPangDesign` · `PopPangDesignComponents`)를 내요. 릴리스 워크플로는 이 파일에 `## X.Y.Z` 절이 있어야 그 버전을 내요.

## 0.10.0

- 공용 컴포넌트 10개(FilterChip · DropdownMenu · FloatingButton · Badge · PopupPreviewCard · InfoList · RelatedPopupCell · BottomActionBar · StepHeader · Dialog)를 앱 세트 스펙과 iOS · Android · React Native · 웹 구현 코드로 더했어요. 값은 PopPang-iOS의 지도 · 팝업 상세 · 회원가입 화면에서 가져왔고, 앱 코드에 없거나 바꾼 값은 후보 표에 이유를 적었어요.
- 패키지에 10개가 더 들어가요: iOS `PopPangDesignComponents`, Android `poppang-design-android-components`, React Native `poppang-design-react-native-components`, 웹 `poppang-design-react/app`. 토큰과 기존 컴포넌트의 값은 0.9.0과 같아요.
- 문서 사이드바의 종류 "시트"를 "시트 · 창"으로 바꿨어요. SelectSheet · DropdownMenu · Dialog가 들어 있어요.
- 디자인 시스템을 PDS(PopPang Design System)라고 불러요. 문서 홈과 README에 만든 이유를 적었어요. 패키지 이름은 그대로예요.
- 문서와 MCP에서 아직 배포하지 않은 컴포넌트에 "다음 버전" 표시를 붙여요. 배포하면 저절로 사라져요.
- Button · Chip · Dialog · Toast 문서에 좋은 예와 나쁜 예를 그림으로 더했어요. MCP의 설명에도 같은 글이 들어가요.
- 문서에 접근성 쪽을 더했어요. 글자 색 대비와 누르는 영역을 토큰과 스펙에서 계산해 보여 줘요. 색 값은 그대로예요.
- 문서 검색에서 "토스트"처럼 한글 이름으로도 컴포넌트를 찾아요. `/`나 ⌘K로 열고 화살표와 Enter로 골라요.
- 문서 홈에 토큰 · 컴포넌트 · 패턴 · 화면으로 이어지는 단위를 그림으로 더했어요. 플랫폼마다 쓰는 크기 단위(pt · dp · sp · px · rem)도 홈과 사양 표에 적었어요.
- 문서 사이트에 링크 미리보기 그림, 파비콘, 404 쪽, 사이트맵, AI가 읽는 `llms.txt`를 더했어요.

## 0.9.0

- 공용 컴포넌트 10개(IconButton · KeywordChip · ListPopupCell · PageIndicator · Switch · Calendar · ListItem · Toast · EmptyState · ProgressBar)를 앱 세트 스펙과 iOS · Android · React Native · 웹 구현 코드로 더했어요. 값은 PopPang-iOS 화면에서 가져왔고, 앱 코드에 없거나 바꾼 값은 후보 표에 이유를 적었어요.
- 패키지에 10개가 더 들어가요: iOS `PopPangDesignComponents`, Android `poppang-design-android-components`, React Native `poppang-design-react-native-components`, 웹 `poppang-design-react/app`. 토큰과 기존 컴포넌트의 값은 0.8.0과 같아요.
- 문서 사이드바에 종류 "안내"(Toast · EmptyState · ProgressBar)를 더했어요.

## 0.8.0

- 공용 컴포넌트 8개(TabBar · NavigationBar · SegmentedControl · SearchField · TextField · SelectSheet · Tag · Skeleton)를 앱 세트 스펙으로 더했어요. 값은 PopPang-iOS 공용 UI(DSKit)에서 가져왔고, 토큰에 없는 색은 가장 가까운 토큰으로 바꿔 후보 표에 적었어요.
- 홈 화면 컴포넌트 10개와 공용 컴포넌트 8개에 iOS · Android · React Native · 웹 구현 코드를 모두 더했어요. 네 플랫폼이 같은 값을 써요. 스펙의 `platforms`도 네 가지예요.
- 패키지에 18개가 들어가요: iOS `PopPangDesignComponents`, Android `poppang-design-android-components`, React Native `poppang-design-react-native-components`, 웹 `poppang-design-react/app`. Button · Chip과 토큰 값은 0.7.0과 같아요.
- 웹 패키지 `poppang-design-web`에 앱 세트 값 객체 `app-tokens.mjs`를 더했어요.
- 문서의 컴포넌트 미리보기를 모두 웹 구현 코드로 그려요. 정렬 · 찜처럼 누르는 것은 문서에서 바로 눌러 볼 수 있어요.
- 문서 미리보기의 간격을 앱에 맞췄어요: RegionButton · SortButton의 글자와 화살표 사이, BestPopupCell의 이름과 주소 사이가 8이에요(SwiftUI 기본 간격을 잰 값).
- 문서 사이트에 구현 현황 쪽을 더했어요. 컴포넌트마다 어느 플랫폼까지 코드가 있는지 한 표로 봐요.

## 0.7.0

- 홈 화면 컴포넌트 10개(HomeNavigationBar · HomeBestHeader · HomeComingHeader · HomeFilterHeader · RegionButton · SortButton · HomeTopAnchorButton · BestPopupCell · ComingPopupCell · GridPopupCell)를 앱 세트 스펙(`platforms: [ios]`)으로 더했어요. 값은 PopPang-iOS 홈 화면 그대로이고 후보 표에서 골랐어요.
- `dist/json/components.json`에 컴포넌트가 12개예요. 웹 CSS와 패키지 8개의 내용은 0.6.0과 같아요.
- 문서 사이트에 컴포넌트 쪽 10개(정적 미리보기 · 앱 세트 사양)를 더했어요. 사이드바 컴포넌트는 종류별(버튼 · 칩, 카드, 헤더, 내비게이션)로 묶어요.
- 전체 보기 쪽을 더했어요. SEED Design 컴포넌트 목록처럼 모든 컴포넌트를 미리보기와 이름의 카드 격자(이름순)로 한눈에 봐요.

## 0.6.0

- 앱 컴포넌트 패키지: iOS SPM product `PopPangDesignComponents`, Android `com.poppang.design:poppang-design-android-components`, npm `@team-poppang/poppang-design-react-native-components`로 Button · Chip을 받아요. 소스는 문서의 직접 코딩 원문(`docs/registry`)과 같아요.
- 문서 컴포넌트 쪽 설치 절이 "패키지로 쓰기"와 "직접 코딩" 두 카드가 됐어요. 앱 예제는 패키지 이름으로 불러와요.
- 설치 안내 쪽 iOS · Android · React Native 절에 "4. 컴포넌트"를 더했어요. 토큰 값과 컴포넌트 값은 0.5.0과 같아요.

## 0.5.0

- 컴포넌트: Button · Chip. 값은 컴포넌트 후보 표(`analysis/component-candidates.md`)에서 사람이 고르고, seed 형식 스펙 `components/{app,web}/*.yaml`에 둬요.
- 생성 파일 2개를 더했어요: `dist/json/components.json`(사양 데이터), `dist/web/poppang-components.css`(`.pp-button` · `.pp-chip`).
- npm `@team-poppang/poppang-design-react`(Button · Chip)를 더했어요. 웹 패키지에 `poppang-components.css`가 들어가요.
- 문서 사이트에 컴포넌트 쪽을 더했어요: 웹 라이브 미리보기와 SwiftUI · Compose · React Native · 웹 코드 탭, 복사 버튼, 앱 세트 · 웹 세트 사양 표.
- 앱(iOS · Android · React Native)은 패키지 대신 문서의 구현 코드를 복사해 써요. 이 코드는 CI에서 컴파일로 확인해요. 토큰 값은 0.4.0과 같아요.

## 0.4.0

- 라이브러리: iOS SPM `PopPangDesign`, Android `com.poppang.design:poppang-design-android`, npm `@team-poppang/poppang-design-web` · `@team-poppang/poppang-design-tailwind4-theme` · `@team-poppang/poppang-design-react-native`를 조직 안(GitHub Packages · git 태그)에 배포해요.
- 생성 파일에 Tailwind CSS v4 테마 `dist/web/poppang-tailwind4-theme.css`를 더했어요(seed `tailwind4-theme` 형식).
- 릴리스는 Actions의 Run workflow(`release.yml`)로 해요. 토큰 값은 0.3.0과 같아요.
- 문서 사이트에 설치 안내와 변경 기록 쪽을 채웠어요.

## 0.3.0

- 문서 사이트(Astro + Fumadocs)를 공개 주소에 게시했어요: 색 · 타이포 · 간격 · 반경 · 토큰 레퍼런스 · 통일 규칙 · 플랫폼 지원.
- `/tokens/tokens.json`을 게시하고, 쪽과 토큰을 정적 검색으로 찾을 수 있어요.
- 토큰 값은 0.2.0과 같아요.

## 0.2.0

- React Native 출력 `dist/react-native/tokens.ts`(`ppTokens`)와 지원 플랫폼 `react-native`를 더했어요.

## 0.1.0

- 토큰 원천(앱 세트 · 웹 세트, Rootage 형식 YAML)과 생성기를 만들었어요: Swift `PPTokens.swift`, Kotlin `PPTokens.kt`, 웹 CSS `poppang-tokens.css`, `tokens.json`.
- 앱 세트는 iOS 기준으로 iOS · Android 값을 통일하고, 웹 세트는 따로 정해요.
