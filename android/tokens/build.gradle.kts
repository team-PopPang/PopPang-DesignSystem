import groovy.json.JsonSlurper
import org.jetbrains.kotlin.gradle.dsl.JvmTarget

plugins {
    id("com.android.library")
    id("org.jetbrains.kotlin.android")
    `maven-publish`
}

// 버전은 저장소 루트 package.json 하나에서 읽어요(D-64). 네 패키지가 같은 버전을 써요.
val sourceVersion: String =
    (JsonSlurper().parse(rootDir.resolve("../package.json")) as Map<*, *>)["version"] as String

group = "com.poppang.design"
version = sourceVersion

android {
    namespace = "com.poppang.design.tokens"
    compileSdk = 36

    defaultConfig {
        minSdk = 28
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_11
        targetCompatibility = JavaVersion.VERSION_11
    }

    // 생성 파일을 복사하지 않고 그대로 컴파일해요.
    sourceSets {
        getByName("main") {
            java.srcDir("../../dist/android")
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
    // PPTokens.kt가 쓰는 Color(ui-graphics) · dp · sp(ui-unit). 받는 앱과 같은 BOM이에요.
    api(platform("androidx.compose:compose-bom:2025.12.01"))
    api("androidx.compose.ui:ui-graphics")
    api("androidx.compose.ui:ui-unit")
}

afterEvaluate {
    publishing {
        publications {
            create<MavenPublication>("release") {
                from(components["release"])
                groupId = "com.poppang.design"
                artifactId = "poppang-design-android"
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
