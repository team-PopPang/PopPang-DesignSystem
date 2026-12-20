// 설치 안내 코드 조각(D-68). 설치 안내 쪽(InstallSnippet.astro)과 MCP 데이터(mcp-data.ts)가 같이 써요.
// 버전은 tokens.json의 sourceVersion에서 넣어서 MDX에 버전을 쓰지 않아요.
import { sourceVersion } from './tokens';

export type SnippetKind = 'ios-tuist' | 'ios-target' | 'ios-use' | 'gradle-repo' | 'gradle-dep' | 'gradle-props' | 'npmrc' | 'npm-auth' | 'web-install' | 'web-use' | 'tailwind-install' | 'tailwind-css' | 'react-install' | 'react-use' | 'rn-install' | 'rn-use' | 'ios-components' | 'gradle-components' | 'rn-components';

const v = sourceVersion();
export const SNIPPETS: Record<SnippetKind, { title: string; code: string }> = {
  'ios-tuist': {
    title: 'Tuist/Package.swift',
    code: `.package(url: "https://github.com/team-PopPang/PopPang-DesignSystem", exact: "${v}"),`,
  },
  'ios-target': { title: 'Project.swift (타깃 dependencies)', code: '.external(name: "PopPangDesign"),' },
  'ios-use': {
    title: 'Swift',
    code: 'import PopPangDesign\nimport SwiftUI\n\nText("팝업")\n    .foregroundStyle(PPTokens.Role.brand)\n    .padding(PPTokens.Spacing.screenHorizontal)',
  },
  'gradle-repo': {
    title: 'settings.gradle.kts (dependencyResolutionManagement.repositories)',
    code: `maven {
    name = "PoppangDesign"
    url = uri("https://maven.pkg.github.com/team-poppang/PopPang-DesignSystem")
    credentials {
        username = providers.gradleProperty("gpr.user").orElse(providers.environmentVariable("GITHUB_ACTOR")).orNull
        password = providers.gradleProperty("gpr.key").orElse(providers.environmentVariable("GITHUB_TOKEN")).orNull
    }
    content { includeGroup("com.poppang.design") }
}`,
  },
  'gradle-dep': { title: 'build.gradle.kts', code: `implementation("com.poppang.design:poppang-design-android:${v}")` },
  'gradle-props': { title: '~/.gradle/gradle.properties', code: 'gpr.user=<GitHub 사용자 이름>\ngpr.key=<read:packages 권한이 있는 토큰>' },
  npmrc: { title: '.npmrc', code: '@team-poppang:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}' },
  'npm-auth': { title: '터미널', code: 'gh auth refresh -h github.com -s read:packages\nexport NODE_AUTH_TOKEN=$(gh auth token)' },
  'web-install': { title: '터미널', code: `npm install @team-poppang/poppang-design-web@${v}` },
  'web-use': { title: 'app/layout.tsx 등 진입점', code: "import '@team-poppang/poppang-design-web/poppang-tokens.css';\n\n// CSS에서: color: var(--pp-color-role-brand);" },
  'tailwind-install': { title: '터미널', code: `npm install @team-poppang/poppang-design-tailwind4-theme@${v} tailwindcss@4` },
  'tailwind-css': {
    title: 'globals.css',
    code: '@import "tailwindcss";\n@import "@team-poppang/poppang-design-tailwind4-theme";\n\n/* <div class="bg-role-brand text-role-surface rounded-card"> */',
  },
  'react-install': { title: '터미널', code: `npm install @team-poppang/poppang-design-react@${v} @team-poppang/poppang-design-web@${v}` },
  'react-use': {
    title: 'app/layout.tsx 등 진입점 · 화면',
    code: "import '@team-poppang/poppang-design-web/poppang-tokens.css';\nimport '@team-poppang/poppang-design-web/poppang-components.css';\n\nimport { Button } from '@team-poppang/poppang-design-react';\n\n<Button variant=\"primary\" size=\"large\">저장</Button>",
  },
  'ios-components': {
    title: 'Project.swift (타깃 dependencies) · Swift',
    code: '.external(name: "PopPangDesignComponents"),\n\nimport PopPangDesignComponents\n\nButton("저장") {}.buttonStyle(PopPangButtonStyle())',
  },
  'gradle-components': {
    title: 'build.gradle.kts',
    code: `implementation("com.poppang.design:poppang-design-android-components:${v}")\n\n// import com.poppang.design.components.PopPangButton`,
  },
  'rn-components': {
    title: '터미널 · TypeScript',
    code: `npm install @team-poppang/poppang-design-react-native-components@${v} @team-poppang/poppang-design-react-native@${v}\n\nimport {PopPangButton} from '@team-poppang/poppang-design-react-native-components';`,
  },
  'rn-install': { title: '터미널', code: `npm install @team-poppang/poppang-design-react-native@${v}` },
  'rn-use': {
    title: 'TypeScript',
    code: "import { ppTokens } from '@team-poppang/poppang-design-react-native';\n\nconst styles = { title: { color: ppTokens.color.brand, padding: ppTokens.spacing.screenHorizontal } };",
  },
};
