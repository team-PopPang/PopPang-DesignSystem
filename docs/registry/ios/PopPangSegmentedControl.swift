import PopPangDesign
import SwiftUI

/// Poppang Design SegmentedControl(앱 세트). 값은 PopPang-DesignSystem `components/app/segmented-control.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 고른 자리는 부르는 쪽이 가져요. 아래 내용은 `selection`을 보고 바꿔요.
public struct PopPangSegmentedControl: View {
    private let segments: [String]
    @Binding private var selection: Int

    public init(_ segments: [String], selection: Binding<Int>) {
        self.segments = segments
        _selection = selection
    }

    public var body: some View {
        VStack(spacing: 0) {
            HStack(spacing: 0) {
                ForEach(segments.indices, id: \.self) { index in
                    Button {
                        withAnimation(.easeInOut(duration: 0.25)) { selection = index }
                    } label: {
                        Text(segments[index])
                            .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body4))
                            .tracking(PPTokens.FontSize.body4 * PPTokens.letterSpacingRatio)
                            .padding(.vertical, PPTokens.FontSize.body4 * (PPTokens.lineHeightRatio - 1) / 2)
                            .foregroundStyle(index == selection ? PPTokens.Role.brand : PPTokens.Palette.mainGray3)
                            .frame(maxWidth: .infinity)
                            .padding(.vertical, PPTokens.Spacing.s10)
                            .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityAddTraits(index == selection ? .isSelected : [])
                }
            }

            GeometryReader { proxy in
                let width = proxy.size.width / CGFloat(max(segments.count, 1))
                ZStack(alignment: .leading) {
                    PPTokens.Role.divider.frame(height: 2)
                    Capsule()
                        .fill(PPTokens.Role.brand)
                        .frame(width: width, height: PPTokens.Spacing.s4)
                        .offset(x: CGFloat(selection) * width)
                }
            }
            .frame(height: PPTokens.Spacing.s4)
            .accessibilityHidden(true)
        }
    }
}
