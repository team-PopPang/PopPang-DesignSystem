import PopPangDesign
import SwiftUI

/// Poppang Design Chip(앱 세트). 값은 PopPang-DesignSystem `components/app/chip.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// `PopPangChip("디저트", isSelected: selected) { selected.toggle() }`로 써요.
/// 선택 상태는 부르는 쪽이 가져요. 비활성 상태는 없어요.
public struct PopPangChip: View {
    private let title: String
    private let isSelected: Bool
    private let action: () -> Void

    public init(_ title: String, isSelected: Bool, action: @escaping () -> Void) {
        self.title = title
        self.isSelected = isSelected
        self.action = action
    }

    public var body: some View {
        Button(action: action) {
            Text(title)
                .font(.custom((isSelected ? PPTokens.FontWeight.extraBold : .light).postScriptName, size: PPTokens.FontSize.body2))
                .foregroundStyle(isSelected ? PPTokens.Role.brand : PPTokens.Role.textPrimary)
                .padding(.horizontal, PPTokens.Spacing.s15)
                .frame(minHeight: 39)
                .background(Capsule().fill(isSelected ? PPTokens.Role.brandSubtle : PPTokens.Role.background))
                .overlay(Capsule().stroke(isSelected ? PPTokens.Role.brand : PPTokens.Role.divider, lineWidth: 1))
                .contentShape(Capsule())
        }
        .buttonStyle(PopPangChipPressStyle())
        .accessibilityAddTraits(isSelected ? .isSelected : [])
    }
}

/// 누르면 살짝 작아지고 흐려져요(Button과 같은 눌림).
private struct PopPangChipPressStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? 0.95 : 1)
            .opacity(configuration.isPressed ? 0.85 : 1)
            .animation(.easeInOut(duration: 0.1), value: configuration.isPressed)
    }
}
