// swift-tools-version: 6.0
// Poppang Design SPM 패키지. product 두 개를 내요.
//   PopPangDesign            토큰. 소스는 생성 파일 dist/ios/PPTokens.swift를 그대로 가리켜요(복사하지 않음).
//   PopPangDesignComponents  Button · Chip · 홈과 공용 컴포넌트 18개. 소스는 문서의 직접 코딩 원문 docs/registry/ios를 그대로 가리켜요(D-107 · D-108).
// 버전은 git 태그 vX.Y.Z예요. 이 파일은 손으로 관리하고 생성기가 만들지 않아요.
import PackageDescription

let package = Package(
    name: "PopPangDesign",
    platforms: [.iOS(.v17)],
    products: [
        .library(name: "PopPangDesign", targets: ["PopPangDesign"]),
        .library(name: "PopPangDesignComponents", targets: ["PopPangDesignComponents"]),
    ],
    targets: [
        .target(name: "PopPangDesign", path: "dist/ios"),
        .target(name: "PopPangDesignComponents", dependencies: ["PopPangDesign"], path: "docs/registry/ios"),
    ],
    swiftLanguageModes: [.v5]
)
