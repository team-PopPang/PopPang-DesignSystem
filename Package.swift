// swift-tools-version: 6.0
// Poppang Design SPM 패키지. 소스는 생성 파일 dist/ios/PPTokens.swift를 그대로 가리켜요(복사하지 않음).
// 버전은 git 태그 vX.Y.Z예요. 이 파일은 손으로 관리하고 생성기가 만들지 않아요.
import PackageDescription

let package = Package(
    name: "PopPangDesign",
    platforms: [.iOS(.v17)],
    products: [
        .library(name: "PopPangDesign", targets: ["PopPangDesign"]),
    ],
    targets: [
        .target(name: "PopPangDesign", path: "dist/ios"),
    ],
    swiftLanguageModes: [.v5]
)
