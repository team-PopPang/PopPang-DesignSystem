import PopPangDesign
import SwiftUI

/// `label`은 그림과 글자, `icon`은 그림만 보여요.
public enum PopPangFloatingButtonLayout {
    case label
    case icon
}

/// `light`는 흰 바탕, `dark`는 어두운 바탕이에요.
public enum PopPangFloatingButtonTone {
    case light
    case dark
}

/// Poppang Design FloatingButton(앱 세트). 값은 PopPang-DesignSystem `components/app/floating-button.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// `label`은 그림과 글자를 함께, `icon`은 그림만 보여요. 그림만 보일 때도 글자는 화면 읽기 이름으로 쓰여요.
public struct PopPangFloatingButton<Icon: View>: View {
    private let label: String
    private let layout: PopPangFloatingButtonLayout
    private let tone: PopPangFloatingButtonTone
    private let action: () -> Void
    private let icon: Icon

    /// `icon`은 크기가 바뀌는 그림이에요. `Image("Map").renderingMode(.template).resizable().scaledToFit()`처럼 넘겨요.
    public init(_ label: String, layout: PopPangFloatingButtonLayout = .label, tone: PopPangFloatingButtonTone = .light, action: @escaping () -> Void, @ViewBuilder icon: () -> Icon) {
        self.label = label
        self.layout = layout
        self.tone = tone
        self.action = action
        self.icon = icon()
    }

    public var body: some View {
        Button(action: action) {
            content
                .foregroundStyle(tone == .dark ? PPTokens.Role.background : PPTokens.Role.textPrimary)
                .background {
                    Capsule()
                        .fill(tone == .dark ? PPTokens.Palette.mainBlack : PPTokens.Role.background)
                        .shadow(color: PPTokens.Role.textStrong.opacity(0.15), radius: shadowBlur / 2, y: 2)
                }
                .contentShape(Capsule())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(label)
    }

    private var shadowBlur: CGFloat { layout == .icon ? PPTokens.Spacing.s12 : 16 }

    @ViewBuilder
    private var content: some View {
        switch layout {
        case .label:
            HStack(spacing: 6) {
                icon
                    .frame(width: 16, height: 16)
                Text(label)
                    .font(.custom(PPTokens.FontWeight.bold.postScriptName, size: PPTokens.FontSize.body2))
                    .lineLimit(1)
            }
            .padding(.horizontal, 18)
            .frame(height: 38)
            .fixedSize()
        case .icon:
            icon
                .frame(width: PPTokens.Spacing.s24, height: PPTokens.Spacing.s24)
                .frame(width: 42, height: 42)
        }
    }
}
