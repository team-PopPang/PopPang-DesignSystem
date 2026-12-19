import PopPangDesign
import SwiftUI

/// Poppang Design Switch(앱 세트). 값은 PopPang-DesignSystem `components/app/switch.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 켠 상태는 부르는 쪽이 가져요. 보이는 이름은 따로 두고, 화면 읽기 이름을 꼭 넘겨요.
public struct PopPangSwitch: View {
    @Environment(\.isEnabled) private var isEnabled
    private let label: String
    @Binding private var isOn: Bool

    public init(_ label: String, isOn: Binding<Bool>) {
        self.label = label
        _isOn = isOn
    }

    public var body: some View {
        Toggle(label, isOn: $isOn)
            .toggleStyle(SwitchStyle())
            .compositingGroup()
            .opacity(isEnabled ? 1 : 0.5)
    }
}

private struct SwitchStyle: ToggleStyle {
    func makeBody(configuration: Configuration) -> some View {
        Capsule()
            .fill(configuration.isOn ? PPTokens.Role.brand : PPTokens.Role.divider)
            .frame(width: 51, height: 31)
            .overlay(alignment: configuration.isOn ? .trailing : .leading) {
                Circle()
                    .fill(PPTokens.Role.background)
                    .shadow(color: PPTokens.Role.textStrong.opacity(0.15), radius: PPTokens.Spacing.s8 / 2, y: 3)
                    .frame(width: 27, height: 27)
                    .padding(2)
            }
            .contentShape(Capsule())
            .onTapGesture { configuration.isOn.toggle() }
            .animation(.easeInOut(duration: 0.2), value: configuration.isOn)
            .accessibilityRepresentation {
                Toggle(isOn: configuration.$isOn) { configuration.label }
            }
    }
}
