// Poppang Design Android 라이브러리. dist/android/PPTokens.kt(생성 파일)를 AAR로 묶어요.
pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "poppang-design-android"
include(":tokens")
// 컴포넌트 artifact poppang-design-android-components(D-107).
include(":components")
// 문서 앱 코드 컴파일 확인용. 배포하지 않아요(D-94).
include(":snippets")
