// Poppang Design Android 컴포넌트(Button · Chip · 홈과 공용 컴포넌트 18개). 문서의 직접 코딩 원문 docs/registry/android를 그대로 컴파일해 AAR로 내요(D-107 · D-108).
// 받는 앱은 com.poppang.design:poppang-design-android-components 하나로 토큰 artifact까지 받아요(api).
import groovy.json.JsonSlurper
import org.jetbrains.kotlin.gradle.dsl.JvmTarget

plugins {
    id("com.android.library")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose") version "2.3.0"
    `maven-publish`
}

// 버전은 저장소 루트 package.json 하나에서 읽어요(D-64). 토큰 artifact와 같은 버전이에요.
val sourceVersion: String =
    (JsonSlurper().parse(rootDir.resolve("../package.json")) as Map<*, *>)["version"] as String

group = "com.poppang.design"
version = sourceVersion

android {
    namespace = "com.poppang.design.components"
    compileSdk = 36

    defaultConfig {
        minSdk = 28
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_11
        targetCompatibility = JavaVersion.VERSION_11
    }

    buildFeatures {
        compose = true
    }

    // 직접 코딩 원문과 같은 파일을 복사하지 않고 그대로 컴파일해요(원본 하나).
    sourceSets {
        getByName("main") {
            java.srcDir("../../docs/registry/android")
        }
    }

    publishing {
        singleVariant("release") {
            withSourcesJar()
        }
    }
}

kotlin {
    compilerOptions {
        jvmTarget.set(JvmTarget.JVM_11)
    }
}

dependencies {
    // 공개 시그니처에 나오는 타입: Dp · TextUnit(tokens), Modifier · FontFamily(ui), @Composable(runtime). 받는 앱이 따로 선언하지 않아도 돼요(D-112).
    api(project(":tokens"))
    api(platform("androidx.compose:compose-bom:2025.12.01"))
    api("androidx.compose.ui:ui")
    api("androidx.compose.runtime:runtime")
    implementation("androidx.compose.foundation:foundation")
}

afterEvaluate {
    publishing {
        publications {
            create<MavenPublication>("release") {
                from(components["release"])
                groupId = "com.poppang.design"
                artifactId = "poppang-design-android-components"
                version = sourceVersion
            }
        }
        repositories {
            // 로컬 확인용: android/build/local-repo
            maven {
                name = "Local"
                url = uri(rootProject.layout.buildDirectory.dir("local-repo"))
            }
            // GitHub Packages. 소유자는 GitHub 문서대로 소문자로 써요(D-59).
            maven {
                name = "GitHubPackages"
                url = uri("https://maven.pkg.github.com/team-poppang/PopPang-DesignSystem")
                credentials {
                    username = providers.gradleProperty("gpr.user").orElse(providers.environmentVariable("GITHUB_ACTOR")).orNull
                    password = providers.gradleProperty("gpr.key").orElse(providers.environmentVariable("GITHUB_TOKEN")).orNull
                }
            }
        }
    }
}
