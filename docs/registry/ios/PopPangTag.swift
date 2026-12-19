import PopPangDesign
import SwiftUI

/// Poppang Design Tag(앱 세트). 값은 PopPang-DesignSystem `components/app/tag.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 보여 주기만 해요. 눌러서 고르는 것은 `PopPangChip`을 써요.
public struct PopPangTag: View {
    private let text: String

    public init(_ text: String) {
        self.text = text
    }

    public var body: some View {
        Text(text)
            .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.caption1))
            .foregroundStyle(PPTokens.Role.brand)
            .frame(minHeight: PPTokens.FontSize.caption1 * PPTokens.lineHeightRatio)
            .padding(.vertical, PPTokens.Spacing.s5)
            .padding(.horizontal, PPTokens.Spacing.s10)
            .background(PPTokens.Role.brandSubtle, in: RoundedRectangle(cornerRadius: PPTokens.Radius.medium))
    }
}
