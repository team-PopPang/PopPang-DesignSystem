# 플랫폼 지원 상태

항목마다 iOS · Android · React Native · 웹 지원을 따로 적어요. 한 플랫폼 묶음에만 있는 항목은 다른 열이 `not-planned`예요. 상태 값은 SEED Design과 같은 5개예요: `ready` · `in-progress` · `not-ready` · `deprecated` · `not-planned`.

| 항목 | iOS | Android | React Native | 웹 | 메모 |
| --- | --- | --- | --- | --- | --- |
| 토큰 원천 | ready | ready | ready | ready | `tokens/`, 원천 버전 0.3.0 |
| 앱 세트 | ready | ready | ready | not-planned | `dist/ios/PPTokens.swift` · `dist/android/PPTokens.kt` · `dist/react-native/tokens.ts` |
| 웹 세트 | not-planned | not-planned | not-planned | ready | `dist/web/poppang-tokens.css` |
| iOS 패키지 | not-ready | not-planned | not-planned | not-planned | 3차: SPM |
| Android 패키지 | not-planned | not-ready | not-planned | not-planned | 3차: GitHub Packages Maven |
| React Native 패키지 | not-planned | not-planned | not-ready | not-planned | 3차: GitHub Packages npm |
| npm 패키지 | not-planned | not-planned | not-planned | not-ready | 3차: GitHub Packages npm(웹) |
| 문서 사이트 | ready | ready | ready | ready | 2차: https://team-poppang.github.io/poppang-design/ |
| MCP | not-ready | not-ready | not-ready | not-ready | 4차 |
