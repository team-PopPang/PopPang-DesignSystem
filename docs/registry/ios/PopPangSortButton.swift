import PopPangDesign
import SwiftUI

/// Poppang Design SortButton(앱 세트). 값은 PopPang-DesignSystem `components/app/sort-button.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 고른 정렬을 보여 주고, 누르면 정렬 시트(SelectSheet)를 열어요.
public struct PopPangSortButton: View {
    private let title: String
    private let action: () -> Void

    public init(_ title: String, action: @escaping () -> Void) {
        self.title = title
        self.action = action
    }

    public var body: some View {
        Button(action: action) {
            HStack {
                Text(title)
                    .font(.custom(PPTokens.FontWeight.light.postScriptName, size: PPTokens.FontSize.caption2))
                    .tracking(PPTokens.FontSize.caption2 * PPTokens.letterSpacingRatio)
                    .padding(.vertical, PPTokens.FontSize.caption2 * (PPTokens.lineHeightRatio - 1) / 2)
                Image(systemName: "chevron.down")
                    .resizable()
                    .scaledToFit()
                    .frame(width: 10, height: 10)
            }
            .foregroundStyle(PPTokens.Palette.mainGray)
            .padding(.vertical, PPTokens.Spacing.s8)
            .padding(.horizontal, PPTokens.Spacing.s10)
            .frame(minWidth: 80)
            .background(PPTokens.Palette.subWhite, in: RoundedRectangle(cornerRadius: 17))
            .overlay(RoundedRectangle(cornerRadius: 17).stroke(PPTokens.Palette.mainGray5, lineWidth: 1))
            .contentShape(RoundedRectangle(cornerRadius: 17))
        }
        .buttonStyle(.plain)
    }
}
