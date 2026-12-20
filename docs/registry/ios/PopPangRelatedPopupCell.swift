import PopPangDesign
import SwiftUI

/// Poppang Design RelatedPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/related-popup-cell.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 주소는 앞 두 낱말만 보여요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요. 가로로 늘어놓고 스크롤하는 일은 부르는 쪽이 해요.
public struct PopPangRelatedPopupCell<PopupImage: View>: View {
    private let name: String
    private let address: String
    private let action: () -> Void
    private let image: PopupImage

    public init(name: String, address: String, action: @escaping () -> Void, @ViewBuilder image: () -> PopupImage) {
        self.name = name
        self.address = address
        self.action = action
        self.image = image()
    }

    public var body: some View {
        Button(action: action) {
            VStack(alignment: .leading, spacing: 0) {
                PPTokens.Palette.mainGray3
                    .frame(width: 115, height: 115)
                    .overlay { image }
                    .clipped()

                Text(shortAddress)
                    .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.body4))
                    .lineLimit(1)
                    .frame(height: PPTokens.FontSize.body4 * PPTokens.lineHeightRatio)
                    .padding(.top, PPTokens.Spacing.s10)

                Text(name)
                    .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body4))
                    .lineLimit(1)
                    .frame(height: PPTokens.FontSize.body4 * PPTokens.lineHeightRatio)
                    .padding(.top, PPTokens.Spacing.s5)
            }
            .foregroundStyle(PPTokens.Role.textPrimary)
            .frame(width: 115, alignment: .leading)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }

    /// 공백으로 나눈 앞 두 낱말이에요.
    private var shortAddress: String {
        address.split(separator: " ").prefix(2).joined(separator: " ")
    }
}
