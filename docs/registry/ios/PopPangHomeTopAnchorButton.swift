import PopPangDesign
import SwiftUI

/// Poppang Design HomeTopAnchorButton(앱 세트). 값은 PopPang-DesignSystem `components/app/home-top-anchor-button.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 목록을 위로 올려요. 화면 오른쪽 아래에서 20씩 띄워 두고, 화면 높이의 1.5배만큼 내려갔을 때 보여요.
public struct PopPangHomeTopAnchorButton: View {
    private let isVisible: Bool
    private let action: () -> Void

    public init(isVisible: Bool = true, action: @escaping () -> Void) {
        self.isVisible = isVisible
        self.action = action
    }

    public var body: some View {
        Button(action: action) {
            ArrowIcon(size: PPTokens.Spacing.s20)
                .foregroundStyle(PPTokens.Palette.mainBlack)
                .frame(width: 52, height: 52)
                .background {
                    Circle()
                        .fill(PPTokens.Palette.subWhite)
                        .shadow(color: PPTokens.Palette.subBlack.opacity(0.05), radius: 4 / 2, y: 4)
                }
                .contentShape(Circle())
        }
        .buttonStyle(.plain)
        .opacity(isVisible ? 1 : 0)
        .accessibilityLabel("위로 가기")
        .accessibilityHidden(!isVisible)
    }
}

/// 위로 화살표 아이콘(52 × 57 격자). 색은 `foregroundStyle`을 따라요.
private struct ArrowIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 52, area.height / 57)
            context.translateBy(x: (area.width - 52 * scale) / 2, y: (area.height - 57 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("25.9 2.7 m 25.9 57 l") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 3.9, lineCap: .butt, lineJoin: .round))
            context.stroke(Path("1.6 27 m 25.9 2.7 l 50.2 27 l") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 3.9, lineCap: .butt, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}
