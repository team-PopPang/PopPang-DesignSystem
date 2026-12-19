import PopPangDesign
import SwiftUI

/// Poppang Design ComingPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/coming-popup-cell.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 오픈 예정 팝업 카드예요. 남은 날이 1 이상이면 "오픈 D-N", 아니면 "오늘 오픈"이에요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요.
public struct PopPangComingPopupCell<PopupImage: View>: View {
    private let name: String
    private let address: String
    private let daysUntilOpen: Int
    private let image: PopupImage

    public init(name: String, address: String, daysUntilOpen: Int, @ViewBuilder image: () -> PopupImage) {
        self.name = name
        self.address = address
        self.daysUntilOpen = daysUntilOpen
        self.image = image()
    }

    public var body: some View {
        HStack(spacing: 0) {
            image
                .frame(width: 94.4, height: 118)
                .background(PPTokens.Palette.mainGray4)
                .clipShape(RoundedRectangle(cornerRadius: PPTokens.Radius.small))
                .padding(PPTokens.Spacing.s10)

            VStack(alignment: .leading, spacing: PPTokens.Spacing.s5) {
                Text(daysUntilOpen >= 1 ? "오픈 D-\(daysUntilOpen)" : "오늘 오픈")
                    .font(.custom(PPTokens.FontWeight.bold.postScriptName, size: PPTokens.FontSize.caption1))
                    .foregroundStyle(PPTokens.Palette.mainOrange)
                Text(name)
                    .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body3))
                    .foregroundStyle(PPTokens.Palette.mainBlack)
                Spacer()
                Text(shortAddress)
                    .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.caption1))
                    .foregroundStyle(PPTokens.Palette.mainGray)
            }
            .padding(.vertical, PPTokens.Spacing.s15)
            Spacer()
        }
        .frame(width: 283, height: 138)
        .background {
            RoundedRectangle(cornerRadius: PPTokens.Radius.small)
                .fill(PPTokens.Palette.subWhite)
                .stroke(PPTokens.Palette.mainGray3, lineWidth: 0.05)
                .shadow(color: PPTokens.Palette.mainGray3.opacity(0.2), radius: 13 / 2)
        }
        .contentShape(Rectangle())
    }

    /// 공백으로 나눈 앞 두 낱말이에요.
    private var shortAddress: String {
        address.split(separator: " ").prefix(2).joined(separator: " ")
    }
}
