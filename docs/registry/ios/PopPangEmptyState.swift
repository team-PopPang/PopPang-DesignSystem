import PopPangDesign
import SwiftUI

/// Poppang Design EmptyState(앱 세트). 값은 PopPang-DesignSystem `components/app/empty-state.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 할 수 있는 일이 있을 때만 버튼을 둬요. 그림을 넘기지 않으면 안내 그림이 나와요.
public struct PopPangEmptyState<Icon: View>: View {
    private let title: String
    private let actionTitle: String?
    private let action: () -> Void
    private let icon: Icon

    public init(_ title: String, actionTitle: String? = nil, action: @escaping () -> Void = {}, @ViewBuilder icon: () -> Icon) {
        self.title = title
        self.actionTitle = actionTitle
        self.action = action
        self.icon = icon()
    }

    public var body: some View {
        VStack(spacing: 0) {
            icon
                .foregroundStyle(PPTokens.Role.textTertiary)
                .accessibilityHidden(true)

            Text(title)
                .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body2))
                .tracking(PPTokens.FontSize.body2 * PPTokens.letterSpacingRatio)
                .multilineTextAlignment(.center)
                .foregroundStyle(PPTokens.Role.textPrimary)
                .padding(.vertical, PPTokens.FontSize.body2 * (PPTokens.lineHeightRatio - 1) / 2)
                .padding(.top, PPTokens.Spacing.s10)

            if let actionTitle {
                Button(action: action) {
                    Text(actionTitle)
                        .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body2))
                        .foregroundStyle(PPTokens.Role.background)
                        .padding(.horizontal, PPTokens.Spacing.s20)
                        .frame(height: 40)
                        .background(PPTokens.Role.brand, in: Capsule())
                }
                .buttonStyle(ActionPressStyle())
                .padding(.top, 16)
            }
        }
        .frame(maxWidth: .infinity)
    }
}

public extension PopPangEmptyState where Icon == PopPangEmptyStateIcon {
    /// 안내 그림이 있는 기본 모습이에요.
    init(_ title: String, actionTitle: String? = nil, action: @escaping () -> Void = {}) {
        self.init(title, actionTitle: actionTitle, action: action) { PopPangEmptyStateIcon() }
    }
}

/// `PopPangEmptyState`의 기본 안내 그림이에요.
public struct PopPangEmptyStateIcon: View {
    public init() {}

    public var body: some View { NoticeIcon(size: 50) }
}

/// 누르면 살짝 작아지고 흐려져요.
private struct ActionPressStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? 0.95 : 1)
            .opacity(configuration.isPressed ? 0.85 : 1)
            .animation(.easeInOut(duration: 0.1), value: configuration.isPressed)
    }
}

/// 안내 아이콘(200 × 200 격자). 색은 `foregroundStyle`을 따라요.
private struct NoticeIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 200, area.height / 200)
            context.translateBy(x: (area.width - 200 * scale) / 2, y: (area.height - 200 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("100 25 m 141.4 25 175 58.6 175 100 c 175 141.4 141.4 175 100 175 c 58.6 175 25 141.4 25 100 c 25 58.6 58.6 25 100 25 c h") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 12.5, lineCap: .round, lineJoin: .round))
            context.fill(Path("97 56.2 m 102.2 56.2 106.4 60.4 106.4 65.6 c 106.4 70.8 102.2 75 97 75 c 91.8 75 87.6 70.8 87.6 65.6 c 87.6 60.4 91.8 56.2 97 56.2 c h") ?? Path(), with: .foreground)
            context.stroke(Path("93.6 93.6 m 97.2 93.6 100 96.6 100 100.4 c 100 129.6 l 100 134 102.6 137.2 106.8 137.2 c") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 12.5, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}
