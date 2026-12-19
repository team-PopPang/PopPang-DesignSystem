import PopPangDesign
import SwiftUI

/// Poppang Design IconButton(앱 세트). 값은 PopPang-DesignSystem `components/app/icon-button.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 누르는 영역은 그림보다 사방으로 10씩 넓어요. 화면 읽기 이름을 꼭 넘겨요.
public struct PopPangIconButton<Icon: View>: View {
    private let label: String
    private let size: CGFloat
    private let action: () -> Void
    private let icon: Icon

    /// `icon`은 크기가 바뀌는 그림이에요. `Image("Bell").renderingMode(.template).resizable().scaledToFit()`처럼 넘겨요.
    public init(_ label: String, size: CGFloat = PPTokens.Spacing.s20, action: @escaping () -> Void, @ViewBuilder icon: () -> Icon) {
        self.label = label
        self.size = size
        self.action = action
        self.icon = icon()
    }

    public var body: some View {
        Button(action: action) {
            icon
                .frame(width: size, height: size)
                .foregroundStyle(PPTokens.Role.textPrimary)
                .padding(PPTokens.Spacing.s10)
                .contentShape(RoundedRectangle(cornerRadius: 6))
        }
        .buttonStyle(IconPressStyle())
        .accessibilityLabel(label)
    }
}

/// 누르면 살짝 작아지고 흐려져요.
private struct IconPressStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? 0.95 : 1)
            .opacity(configuration.isPressed ? 0.85 : 1)
            .animation(.easeInOut(duration: 0.1), value: configuration.isPressed)
    }
}
