# 플랫폼 지원 상태

항목마다 iOS · Android · React Native · 웹 지원을 따로 적어요. 한 플랫폼 묶음에만 있는 항목은 다른 열이 `not-planned`예요. 상태 값은 SEED Design과 같은 5개예요: `ready` · `in-progress` · `not-ready` · `deprecated` · `not-planned`.

| 항목 | iOS | Android | React Native | 웹 | 메모 |
| --- | --- | --- | --- | --- | --- |
| 토큰 원천 | ready | ready | ready | ready | `tokens/`, 원천 버전은 `package.json` version(변경은 `CHANGELOG.md`) |
| 앱 세트 | ready | ready | ready | not-planned | `dist/ios/PPTokens.swift` · `dist/android/PPTokens.kt` · `dist/react-native/tokens.ts` |
| 웹 세트 | not-planned | not-planned | not-planned | ready | `dist/web/poppang-tokens.css` |
| iOS 패키지 | ready | not-planned | not-planned | not-planned | SPM `PopPangDesign`(git 태그 `vX.Y.Z`), product `PopPangDesign` · `PopPangDesignComponents` |
| Android 패키지 | not-planned | ready | not-planned | not-planned | `com.poppang.design:poppang-design-android` · `com.poppang.design:poppang-design-android-components`(GitHub Packages Maven) |
| React Native 패키지 | not-planned | not-planned | ready | not-planned | `@team-poppang/poppang-design-react-native` · `@team-poppang/poppang-design-react-native-components`(GitHub Packages npm) |
| npm 패키지 | not-planned | not-planned | not-planned | ready | `@team-poppang/poppang-design-web` · `@team-poppang/poppang-design-tailwind4-theme` · `@team-poppang/poppang-design-react`(GitHub Packages npm) |
| 문서 사이트 | ready | ready | ready | ready | 2차: https://team-poppang.github.io/PopPang-DesignSystem/ |
| 컴포넌트 | ready | ready | ready | ready | Button · Chip(4차 · 5차). 웹은 `@team-poppang/poppang-design-react`, 앱은 플랫폼 컴포넌트 패키지로 쓰거나 문서의 소스를 복사해 직접 코딩해요. 홈 화면 컴포넌트 10개(6차)와 공용 컴포넌트 28개(8차 · 10차 · 11차)는 네 플랫폼 구현 코드가 있고, 패키지는 0.8.0부터(10차에 더한 10개는 0.9.0부터, 11차에 더한 10개는 0.10.0부터)예요(웹은 `@team-poppang/poppang-design-react/app`) |
| MCP | ready | ready | ready | ready | `npx -y https://team-poppang.github.io/PopPang-DesignSystem/mcp.tgz`. 연결 방법은 [AI 도구에서 쓰기](https://team-poppang.github.io/PopPang-DesignSystem/get-started/mcp/) |
