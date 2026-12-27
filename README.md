# PDS (PopPang Design System)

PDS는 팝팡의 iOS, Android, React Native, 웹 화면을 만드는 디자인 시스템이에요. 여러 사람과 AI가 함께 쓰고, 다시 쓰는 UI 레고 블록 세트예요.

이 저장소의 패키지를 설치하면 컴포넌트 40개와 디자인 토큰(색, 글자 크기, 간격에 붙인 이름)을 바로 쓸 수 있어요. 컴포넌트가 어떻게 생겼는지는 [문서 사이트](https://team-poppang.github.io/PopPang-DesignSystem/)에서 눌러 보며 확인하세요.

## 목차

- [왜 만들었나요](#왜-만들었나요)
- [라이브러리 설치하기](#라이브러리-설치하기)
  - [GitHub 권한 준비하기](#github-권한-준비하기)
  - [iOS](#ios)
  - [Android](#android)
  - [React Native](#react-native)
  - [웹](#웹)
- [AI 도구에서 쓰기 (MCP)](#ai-도구에서-쓰기-mcp)
- [쓸 수 있는 컴포넌트와 토큰](#쓸-수-있는-컴포넌트와-토큰)
- [이 저장소에서 개발하기](#이-저장소에서-개발하기)
- [더 읽을 문서](#더-읽을-문서)

## 왜 만들었나요

AI가 화면까지 만들어 주는 요즘, 디자인 시스템에는 무엇이 더 필요할까요?

코드를 AI가 쓴다면, 디자인 시스템도 사람뿐 아니라 AI가 이해하고 쓸 수 있어야 해요. 그런데 AI가 시안을 여러 개 만들어 줘도 무엇을 고를지는 여전히 사람의 몫이에요. 기준이 없으면 결정 피로는 그대로 남아요. 그래서 PDS는 선택지를 상황에 맞는 몇 가지로 줄여요.

- **사람과 AI가 같은 기준을 써요.** 사람은 문서 사이트에서, AI는 [MCP](#ai-도구에서-쓰기-mcp)로 같은 컴포넌트와 토큰을 찾아봐요.
- **선택지를 몇 가지로 줄여요.** 버튼 하나도 모양 세 가지, 크기 세 가지 안에서 골라요.
- **고른 이유를 남겨요.** 값마다 어디서 왔고 왜 바꿨는지 [후보 표](analysis/component-candidates.md)에 적어요.

같은 팝업을 보여 줘도 상황에 따라 맞는 모양이 달라요. 사진을 보고 끌리는 곳을 찾을 때는 사진이 큰 카드가, 기간과 인기를 비교할 때는 목록이, 갈 날짜부터 정할 때는 달력이 편해요. 이렇게 사용자의 목적에 맞춰 컴포넌트를 고르고 조합하는 방법을 UX 패턴이라고 해요.

앞으로 PDS에는 컴포넌트만 늘리지 않고, 언제 왜 그 방식을 골랐는지도 함께 쌓을 거예요. 그 기록이 있으면 사람도 AI도 다음 화면에서 더 좋은 결정을 내릴 수 있어요.

## 라이브러리 설치하기

쓰려는 플랫폼의 패키지를 고르세요. 색과 간격 같은 값만 필요하면 디자인 토큰 패키지만 설치해도 돼요.

| 플랫폼 | 필요한 버전 | 컴포넌트 | 디자인 토큰 |
| --- | --- | --- | --- |
| iOS | iOS 17 이상 | `PopPangDesignComponents` | `PopPangDesign` |
| Android | minSdk 28 이상 | `poppang-design-android-components` | `poppang-design-android` |
| React Native | React Native 0.86 이상, React 19 | `poppang-design-react-native-components` | `poppang-design-react-native` |
| 웹 | React 19 | `poppang-design-react` | `poppang-design-web` |

아래 예시의 버전은 `0.9.0`이에요. 최신 버전은 [변경 기록](CHANGELOG.md) 맨 위에서 확인하세요. 모든 패키지의 버전은 항상 같아요.

글꼴 파일은 패키지에 없어요. 앱은 S-CoreDream, 웹은 Pretendard를 직접 등록해야 해요.

### GitHub 권한 준비하기

- **iOS**: 준비할 것이 없어요. 바로 [설치](#ios)하세요.
- **Android, React Native, 웹**: GitHub 토큰이 필요해요. team-PopPang 조직에 속한 GitHub 계정으로, 패키지를 읽을 수 있는 토큰을 만드세요. [GitHub CLI](https://cli.github.com)를 쓰면 명령 두 줄로 끝나요.

```bash
gh auth refresh -h github.com -s read:packages
gh auth token
```

두 번째 명령이 보여 주는 값이 GitHub 토큰이에요. 비밀번호와 같으니 저장소에 커밋하지 마세요.

### iOS

1. 패키지를 추가하세요. Xcode에서는 File › Add Package Dependencies에 아래 주소를 넣으면 돼요. Tuist에서는 `Tuist/Package.swift`에 적고 `tuist install`을 실행하세요.

   ```swift
   .package(url: "https://github.com/team-PopPang/PopPang-DesignSystem", exact: "0.9.0"),
   ```

2. Tuist를 쓰면 `Project.swift`의 타깃 `dependencies`에 추가하세요.

   ```swift
   .external(name: "PopPangDesign"),
   .external(name: "PopPangDesignComponents"),
   ```

3. 화면에서 불러와 쓰세요.

   ```swift
   import PopPangDesign
   import PopPangDesignComponents
   import SwiftUI

   struct SaveView: View {
       var body: some View {
           Button("저장") {}
               .buttonStyle(PopPangButtonStyle())
               .padding(PPTokens.Spacing.screenHorizontal)
       }
   }
   ```

### Android

1. 내 컴퓨터의 `~/.gradle/gradle.properties`에 GitHub 계정과 GitHub 토큰을 적으세요.

   ```properties
   gpr.user=<GitHub 사용자 이름>
   gpr.key=<앞에서 만든 GitHub 토큰>
   ```

2. `settings.gradle.kts`의 `dependencyResolutionManagement` › `repositories`에 패키지를 받을 곳을 추가하세요.

   ```kotlin
   maven {
       name = "PoppangDesign"
       url = uri("https://maven.pkg.github.com/team-poppang/PopPang-DesignSystem")
       credentials {
           username = providers.gradleProperty("gpr.user").orElse(providers.environmentVariable("GITHUB_ACTOR")).orNull
           password = providers.gradleProperty("gpr.key").orElse(providers.environmentVariable("GITHUB_TOKEN")).orNull
       }
       content { includeGroup("com.poppang.design") }
   }
   ```

3. 앱의 `build.gradle.kts`에 추가하세요. 디자인 토큰 패키지는 자동으로 따라와요.

   ```kotlin
   implementation("com.poppang.design:poppang-design-android-components:0.9.0")
   ```

4. 화면에서 불러와 쓰세요.

   ```kotlin
   import androidx.compose.runtime.Composable
   import com.poppang.design.components.PopPangButton

   @Composable
   fun SaveButton() {
       PopPangButton(text = "저장", onClick = {})
   }
   ```

### React Native

1. 프로젝트 루트의 `.npmrc`에 패키지를 받을 곳을 적으세요. GitHub 토큰 대신 환경 변수 이름을 적어서 이 파일은 커밋해도 괜찮아요.

   ```ini
   @team-poppang:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
   ```

2. GitHub 토큰을 환경 변수에 넣고 설치하세요.

   ```bash
   export NODE_AUTH_TOKEN=$(gh auth token)
   npm install @team-poppang/poppang-design-react-native-components @team-poppang/poppang-design-react-native
   ```

3. 화면에서 불러와 쓰세요.

   ```tsx
   import {PopPangButton} from '@team-poppang/poppang-design-react-native-components';

   export function SaveButton() {
     return <PopPangButton title="저장" onPress={() => {}} />;
   }
   ```

### 웹

1. [React Native의 1번](#react-native)처럼 `.npmrc`를 만드세요.

2. GitHub 토큰을 환경 변수에 넣고 설치하세요.

   ```bash
   export NODE_AUTH_TOKEN=$(gh auth token)
   npm install @team-poppang/poppang-design-react @team-poppang/poppang-design-web
   ```

3. 앱의 진입 파일(예: `app/layout.tsx`)에서 CSS를 불러오세요. 이 CSS가 없으면 `Button`과 `Chip`에 모양이 입혀지지 않아요.

   ```tsx
   import '@team-poppang/poppang-design-web/poppang-tokens.css';
   import '@team-poppang/poppang-design-web/poppang-components.css';
   ```

4. 화면에서 불러와 쓰세요. `Button`과 `Chip`은 웹 색으로 그려요. 이름이 `PopPang`으로 시작하는 나머지 38개는 앱과 같은 모습이고 `/app`에서 불러와요.

   ```tsx
   import { Button } from '@team-poppang/poppang-design-react';
   import { PopPangTag } from '@team-poppang/poppang-design-react/app';

   export function PopupSummary() {
     return (
       <>
         <PopPangTag text="전시" />
         <Button>저장</Button>
       </>
     );
   }
   ```

Tailwind CSS 4를 쓴다면 토큰을 클래스 이름으로 쓸 수 있어요. 방법은 [설치 안내의 Tailwind CSS 4](https://team-poppang.github.io/PopPang-DesignSystem/get-started/installation/)에 있어요.

## AI 도구에서 쓰기 (MCP)

MCP(Model Context Protocol)는 Claude Code나 Cursor 같은 AI 도구에 외부 정보를 연결하는 방식이에요. 연결하면 AI가 PDS의 컴포넌트 예제와 토큰 이름을 직접 찾아보고 코드를 써요.

**서버를 따로 켜 둘 필요는 없어요.** AI 도구가 필요할 때 여러분의 컴퓨터에서 켜고, 다 쓰면 꺼요. 로그인도 필요 없어요.

1. 쓰는 AI 도구에 연결하세요. Node.js 20 이상이 필요해요.

   **Claude Code**: 앱 저장소 폴더의 터미널에서 실행하세요.

   ```bash
   claude mcp add poppang-design -- npx -y https://team-poppang.github.io/PopPang-DesignSystem/mcp.tgz
   ```

   **Codex**: 터미널에서 실행하세요.

   ```bash
   codex mcp add poppang-design -- npx -y https://team-poppang.github.io/PopPang-DesignSystem/mcp.tgz
   ```

   **Cursor**: 앱 저장소의 `.cursor/mcp.json`에 넣으세요.

   ```json
   {
     "mcpServers": {
       "poppang-design": {
         "command": "npx",
         "args": ["-y", "https://team-poppang.github.io/PopPang-DesignSystem/mcp.tgz"]
       }
     }
   }
   ```

2. AI 도구를 새로 열고, 만들 화면과 플랫폼을 말하세요.

   ```text
   PDS로 알림 설정 화면을 SwiftUI로 만들어 줘.
   ```

팀이 함께 쓰는 설정, AI가 쓸 수 있는 도구, 연결이 안 될 때 확인할 것은 [AI 도구에서 쓰기](https://team-poppang.github.io/PopPang-DesignSystem/get-started/mcp/)에 있어요.

## 쓸 수 있는 컴포넌트와 토큰

### 컴포넌트

40개 모두 네 플랫폼에서 쓸 수 있어요. 다만 FilterChip, FloatingButton, PopupPreviewCard, RelatedPopupCell, StepHeader, BottomActionBar, DropdownMenu, Dialog, Badge, InfoList는 다음 버전인 `0.10.0`부터 패키지에 들어가요. 그 전에는 코드를 복사해 쓰세요. 이름을 [전체 보기](https://team-poppang.github.io/PopPang-DesignSystem/components/overview/)에서 찾으면 미리보기, 코드, 속성이 나와요.

| 종류 | 컴포넌트 |
| --- | --- |
| 버튼 · 칩 | Button, Chip, RegionButton, SortButton, HomeTopAnchorButton, IconButton, KeywordChip, FilterChip, FloatingButton |
| 카드 | BestPopupCell, ComingPopupCell, GridPopupCell, ListPopupCell, PopupPreviewCard, RelatedPopupCell |
| 헤더 | HomeBestHeader, HomeComingHeader, HomeFilterHeader, StepHeader |
| 내비게이션 | TabBar, NavigationBar, SegmentedControl, HomeNavigationBar, PageIndicator, BottomActionBar |
| 입력 | SearchField, TextField, Switch, Calendar |
| 시트 · 창 | SelectSheet, DropdownMenu, Dialog |
| 표시 | ListItem, Tag, Badge, Skeleton, InfoList |
| 안내 | Toast, EmptyState, ProgressBar |

패키지를 설치하지 않고 코드를 복사해 쓸 수도 있어요. 컴포넌트 문서의 "직접 코딩"에서 복사하세요. 한 앱에서 두 방법을 섞지는 마세요.

### 토큰

토큰은 앱용과 웹용이 따로 있어요. 이름이 같아도 값이 다를 수 있으니 플랫폼에 맞는 것을 쓰세요.

| 종류 | 쓰는 곳 | 코드에서 쓰는 이름 |
| --- | --- | --- |
| 앱 토큰 | iOS, Android, React Native | Swift `PPTokens.Role.brand`, Kotlin `PPColor.brand`, React Native `ppTokens.color.brand` |
| 웹 토큰 | 웹 | CSS `var(--pp-color-role-brand)` |

모든 토큰의 값과 이름은 [토큰 표](TOKENS.md)에 있어요.

## 이 저장소에서 개발하기

Node 24 이상이 필요해요.

```bash
npm install
npm test
npm run docs:dev
```

마지막 명령을 실행하고 http://localhost:4321/PopPang-DesignSystem/ 을 열면 문서 사이트가 보여요.

값을 바꾸거나 컴포넌트를 더하고 릴리스하는 방법은 [기여 안내](CONTRIBUTING.md)에 있어요.

## 더 읽을 문서

| 알고 싶은 것 | 문서 |
| --- | --- |
| 컴포넌트의 모습과 속성 | [문서 사이트](https://team-poppang.github.io/PopPang-DesignSystem/) |
| 플랫폼별 자세한 설치 방법 | [설치 안내](https://team-poppang.github.io/PopPang-DesignSystem/get-started/installation/) |
| 토큰의 값과 플랫폼별 이름 | [TOKENS.md](TOKENS.md) |
| 버전마다 바뀐 점 | [CHANGELOG.md](CHANGELOG.md) |
| 플랫폼별 지원 상태 | [STATUS.md](STATUS.md) |
| 값 바꾸기, 검사, 릴리스 | [CONTRIBUTING.md](CONTRIBUTING.md) |
