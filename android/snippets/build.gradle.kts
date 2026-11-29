// 문서 앱 코드(docs/registry/android · docs/examples/android) 컴파일 확인 전용 모듈이에요(D-94). 배포하지 않아요.
// 받는 앱처럼 :tokens(PPTokens.kt)와 Compose foundation만 써요(D-96).
import org.jetbrains.kotlin.gradle.dsl.JvmTarget

plugins {
    id("com.android.library")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose") version "2.3.0"
}

android {
    namespace = "com.poppang.design.snippets"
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

    sourceSets {
        getByName("main") {
            java.srcDir("../../docs/examples/android")
        }
    }
}

kotlin {
    compilerOptions {
        jvmTarget.set(JvmTarget.JVM_11)
    }
}

dependencies {
    // 예제가 패키지처럼 컴포넌트를 불러와요. registry는 :components가 컴파일해요(D-113).
    implementation(project(":components"))
    implementation(project(":tokens"))
    implementation(platform("androidx.compose:compose-bom:2025.12.01"))
    implementation("androidx.compose.foundation:foundation")
    implementation("androidx.compose.runtime:runtime")
    implementation("androidx.compose.ui:ui")
}
