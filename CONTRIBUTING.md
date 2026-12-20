# 기여 안내

이 저장소의 토큰이나 컴포넌트를 고치는 사람을 위한 문서예요. 값을 바꾸고, 검사하고, 새 버전을 내는 방법을 다뤄요. 패키지를 설치해 쓰기만 한다면 [README](README.md)를 보세요.

## 목차

- [개발 환경 준비하기](#개발-환경-준비하기)
- [저장소가 동작하는 방식](#저장소가-동작하는-방식)
- [토큰 값 바꾸기](#토큰-값-바꾸기)
- [컴포넌트 더하기](#컴포넌트-더하기)
- [검사하기](#검사하기)
- [새 버전 내기](#새-버전-내기)
- [폴더 찾아보기](#폴더-찾아보기)
- [기획 문서와 다음 할 일](#기획-문서와-다음-할-일)

## 개발 환경 준비하기

Node 24 이상이 필요해요. iOS 코드를 검사하려면 macOS와 Xcode가, Android 코드를 검사하려면 JDK 17과 Android SDK가 더 필요해요.

```bash
npm install
npm run docs:dev
```

http://localhost:4321/poppang-design/ 에서 문서 사이트를 볼 수 있어요.

## 저장소가 동작하는 방식

값은 `tokens/`와 `components/`의 YAML 파일 한 곳에만 적어요. `npm run generate`가 이 파일을 읽어 `dist/`에 Swift, Kotlin, TypeScript, CSS, JSON을 만들어요. 패키지와 문서 사이트는 `dist/`를 가져다 써요.

```text
후보 표(analysis/) → 값(tokens/ · components/) → npm run generate → dist/ → 패키지 · 문서 사이트
```

지켜야 할 규칙은 네 가지예요.

- `dist/`는 생성 파일이에요. 생성 파일을 직접 고치지 않아요. 값을 고치고 `npm run generate`를 실행하세요.
- 값은 후보 표에 먼저 적어요. 후보 표와 값 파일이 다르면 `npm test`가 실패해요.
- 문서(`docs/content/`)에는 `#FF7A00`이나 `15px` 같은 값을 직접 쓰지 않아요. 문서 컴포넌트가 `dist/json/`에서 값을 꺼내 보여 줘요.
- 다크 모드 값은 아직 없어요. 색의 모드는 `theme-light` 하나예요.

## 토큰 값 바꾸기

1. `analysis/candidates.md`에서 토큰의 행을 찾아 제안 값과 판정(채택, 수정, 제외)을 고치세요. 새 토큰이면 행을 더하세요.
2. 앱 토큰은 `tokens/app/`, 웹 토큰은 `tokens/web/`의 YAML을 같은 값으로 고치세요.
3. 생성 파일을 다시 만드세요.

   ```bash
   npm run generate
   ```

4. `dist/`의 바뀐 내용이 맞는지 확인하고, 같은 이름의 `test/expected/` 파일에 복사하세요. 테스트가 이 파일과 비교해요.
5. [토큰 표](TOKENS.md)도 같은 값으로 고치고 `npm test`를 실행하세요.

토큰 이름은 `$<종류>.<분류>.<이름>`으로 지어요. iOS 이름 `mainOrange`는 `$color.palette.main-orange`가 돼요. 웹의 CSS 변수 이름은 `--pp-<종류>-<분류>-<이름>`이에요.

## 컴포넌트 더하기

1. `analysis/component-candidates.md`에 크기, 색, 글자 값을 행으로 적으세요.
2. 같은 값으로 `components/app/<이름>.yaml`을 만들고 `npm run generate`를 실행하세요. `dist/json/components.json`은 `test/expected/`에 복사하세요.
3. 네 플랫폼의 코드를 `docs/registry/`의 `ios`, `android`, `react-native`, `web`에 만드세요. 이 폴더가 패키지의 소스예요.
4. 같은 이름의 예제를 `docs/examples/<플랫폼>/<이름>/`에 만드세요. 웹 예제는 문서의 미리보기가 돼요.
5. 문서를 `docs/content/components/<이름>.mdx`에 쓰고, 아래 세 곳에 등록하세요.
   - `docs/content/meta.json`: 사이드바 순서
   - `docs/lib/component-kinds.ts`: 종류
   - `docs/src/components/components/overview-tiles.tsx`: 전체 보기의 카드
6. `test/helpers/home-components.mjs`의 목록과 [README의 컴포넌트 표](README.md#컴포넌트)에 이름을 더하세요.

## 검사하기

PR을 올리기 전에 아래 명령을 실행하세요. CI도 같은 검사를 해요.

| 명령 | 확인하는 것 |
| --- | --- |
| `npm test` | 값, 후보 표, 생성기, 플랫폼 코드의 규칙 |
| `npm run check` | `dist/`를 다시 만들어도 지금 파일과 같은지 |
| `npm run snippets:check` | 웹과 React Native 코드의 타입 |
| `npm run docs:build` | 문서 사이트 빌드. 결과는 `docs/out/`에 생겨요 |
| `npm run docs:check` | 빌드한 문서의 링크와 내용. `docs:build` 다음에 실행해요 |

플랫폼 코드를 고쳤다면 컴파일도 확인하세요.

| 명령 | 확인하는 것 |
| --- | --- |
| `node scripts/check-snippets.mjs --swift` | SwiftUI 코드의 타입(macOS) |
| `xcodebuild -scheme PopPangDesignComponents -destination 'generic/platform=iOS Simulator' build` | iOS 패키지 빌드. 토큰만 빌드하려면 scheme을 `PopPangDesign`으로 바꿔요 |
| `./android/gradlew -p android :components:compileReleaseKotlin :snippets:compileReleaseKotlin` | Compose 코드와 예제 컴파일 |
| `npm run packages:build` | npm 패키지 5개의 내용 만들기 |

Android 패키지를 앱에서 미리 써 보려면 아래 명령으로 `android/build/local-repo`에 만드세요. `ANDROID_HOME` 환경 변수가 필요해요.

```bash
./android/gradlew -p android :tokens:publishReleasePublicationToLocalRepository :components:publishReleasePublicationToLocalRepository
```

## 새 버전 내기

1. `CHANGELOG.md` 맨 위에 `## X.Y.Z` 절을 만들고 바뀐 점을 적어 `main`에 머지하세요. 이 절이 없으면 릴리스가 멈춰요.
2. GitHub의 Actions › release › Run workflow에서 `dry_run`을 켠 채 실행하세요. 배포하지 않고 검사만 해요.
3. 통과하면 `dry_run`을 끄고 다시 실행하세요.

릴리스 워크플로가 버전을 올리고 태그 `vX.Y.Z`를 만든 뒤, Android 패키지 2개와 npm 패키지 5개를 배포하고 문서 사이트를 다시 게시해요. iOS는 이 태그로 받아요.

한 번 배포한 버전은 다시 배포할 수 없어요. 배포하다 실패하면 다음 패치 버전으로 다시 내세요.

문서 사이트는 `main`에 머지할 때도 자동으로 게시돼요. 이 저장소는 비공개라서, CI가 빌드 결과만 공개 저장소 `team-PopPang/poppang-design`에 올려요. 이때 secret `PAGES_DEPLOY_KEY`를 써요.

## 폴더 찾아보기

| 폴더 · 파일 | 들어 있는 것 |
| --- | --- |
| `analysis/` | 토큰과 컴포넌트의 후보 표 |
| `tokens/` | 토큰 값. `app/`은 앱용, `web/`은 웹용이에요 |
| `components/` | 컴포넌트 값. `app/`은 앱과 같은 모습, `web/`은 웹의 Button과 Chip이에요 |
| `src/` | 값을 읽고 검사하는 코드와 생성기 |
| `scripts/` | 생성, 검사, 패키지 만들기, 버전 올리기 명령 |
| `dist/` | 생성 파일 8개. 직접 고치지 않아요 |
| `docs/content/` | 문서 사이트의 글 |
| `docs/registry/` | 플랫폼별 컴포넌트 코드. 패키지의 소스예요 |
| `docs/examples/` | 플랫폼별 예제 코드 |
| `docs/src/` · `docs/lib/` | 문서 사이트의 화면과 데이터 읽기 |
| `docs/checks/` | 빌드한 문서 사이트를 검사하는 코드 |
| `mcp/` | AI 도구용 MCP 서버. `npm run docs:build`가 `docs/out/mcp.tgz`로 묶고, 데이터(`mcp.json`)는 `docs/lib/mcp-data.ts`가 만들어요 |
| `Package.swift` | iOS 패키지 정의 |
| `android/` | Android 패키지 정의 |
| `packages/` | npm 패키지 5개의 정의 |
| `test/` | 테스트와 비교할 파일(`test/expected/`) |
| `planning/` | 기획 문서 |
| `.github/workflows/` | 문서 배포(`docs.yml`), 패키지 검사(`packages.yml`), 릴리스(`release.yml`) |

## 기획 문서와 다음 할 일

왜 이렇게 만들었는지는 각 폴더의 `tech-spec.md`에 있어요.

| 기획 문서 | 다룬 것 | 나온 버전 |
| --- | --- | --- |
| [planning/01_design-system-tokens](planning/01_design-system-tokens/tech-spec.md) | 토큰과 생성기 | `0.2.0` |
| [planning/02_design-docs-site](planning/02_design-docs-site/tech-spec.md) | 문서 사이트 | `0.3.0` |
| [planning/03_design-libraries](planning/03_design-libraries/tech-spec.md) | 플랫폼별 패키지 | `0.4.0` |
| [planning/04_design-components](planning/04_design-components/tech-spec.md) | Button과 Chip | `0.5.0` |
| [planning/05_design-app-components](planning/05_design-app-components/tech-spec.md) | 앱 컴포넌트 패키지 | `0.6.0` |
| [planning/06_design-home-components](planning/06_design-home-components/tech-spec.md) | 홈 화면 컴포넌트 | `0.7.0` |

그 뒤에 더한 컴포넌트는 [변경 기록](CHANGELOG.md)에서 볼 수 있어요.

다음에 할 일은 두 가지예요.

- AI 도구용 `llms.txt`와 Skill 만들기
- 다이얼로그와 소셜 로그인 버튼 더하기
