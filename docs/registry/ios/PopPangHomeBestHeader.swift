import PopPangDesign
import SwiftUI

/// Poppang Design HomeBestHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/home-best-header.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 추천 팝업 줄의 머리예요.
public struct PopPangHomeBestHeader: View {
    private let nickname: String

    public init(nickname: String) {
        self.nickname = nickname
    }

    public var body: some View {
        HStack(spacing: 0) {
            Text(nickname).foregroundStyle(PPTokens.Palette.mainOrange)
            Text("님을 위한 팝업").foregroundStyle(PPTokens.Palette.mainBlack)
            Spacer()
        }
        .font(.custom(PPTokens.FontWeight.bold.postScriptName, size: PPTokens.FontSize.body1))
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(.isHeader)
    }
}
