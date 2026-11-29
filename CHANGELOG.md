# 변경 기록

Poppang Design의 버전별 변경이에요. 패키지 5개(iOS · Android · 웹 · Tailwind 테마 · React Native)가 원천 버전 하나를 같이 써요. 릴리스 워크플로는 이 파일에 `## X.Y.Z` 절이 있어야 그 버전을 내요.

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
