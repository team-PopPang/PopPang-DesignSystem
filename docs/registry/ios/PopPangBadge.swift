import PopPangDesign
import SwiftUI

/// `brand`는 눈에 띄어야 하는 분류, `neutral`은 지역처럼 덧붙는 정보예요.
public enum PopPangBadgeTone {
    case brand
    case neutral
}

/// Poppang Design Badge(앱 세트). 값은 PopPang-DesignSystem `components/app/badge.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 보여 주기만 해요. 카드 안에서 쓰고, 한 줄에 두 개까지만 둬요.
public struct PopPangBadge: View {
    private let text: String
    private let tone: PopPangBadgeTone

    public init(_ text: String, tone: PopPangBadgeTone = .brand) {
        self.text = text
        self.tone = tone
    }

    public var body: some View {
        Text(text)
            .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.caption1))
            .foregroundStyle(tone == .brand ? PPTokens.Role.brand : PPTokens.Role.textTertiary)
            .lineLimit(1)
            .padding(.horizontal, 6)
            .frame(height: 17)
            .background(tone == .brand ? PPTokens.Role.brandSubtle : PPTokens.Palette.mainWhite, in: RoundedRectangle(cornerRadius: PPTokens.Radius.small))
            .fixedSize()
    }
}
