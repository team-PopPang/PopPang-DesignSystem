import PopPangDesign
import SwiftUI

/// Poppang Design Toast(앱 세트). 값은 PopPang-DesignSystem `components/app/toast.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 보이기 시작하고 1.5초가 지나면 숨기라고 알려요. 화면 위쪽에 겹쳐 놓아요.
public struct PopPangToast: View {
    private let message: String

    public init(_ message: String) {
        self.message = message
    }

    public var body: some View {
        Text(message)
            .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.body3))
            .foregroundStyle(PPTokens.Role.textPrimary)
            .lineLimit(1)
            .padding(.horizontal, PPTokens.Spacing.s15)
            .frame(minWidth: 200, minHeight: 30, maxHeight: 30)
            .background(PPTokens.Palette.mainWhite, in: RoundedRectangle(cornerRadius: PPTokens.Radius.medium))
            .padding(.top, 16)
    }
}

public extension View {
    /// 화면 위에서 내려왔다가 1.5초 뒤 저절로 사라져요. "동작 줄이기"를 켜면 자리를 옮기지 않고 흐려지기만 해요.
    func popPangToast(_ message: String, isPresented: Binding<Bool>) -> some View {
        modifier(ToastModifier(message: message, isPresented: isPresented))
    }
}

private struct ToastModifier: ViewModifier {
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    let message: String
    @Binding var isPresented: Bool

    func body(content: Content) -> some View {
        content
            .overlay(alignment: .top) {
                if isPresented {
                    PopPangToast(message)
                        .transition(reduceMotion ? .opacity : .move(edge: .top).combined(with: .opacity))
                        .allowsHitTesting(false)
                }
            }
            .animation(.easeInOut(duration: 0.35), value: isPresented)
            .task(id: isPresented) {
                guard isPresented else { return }
                AccessibilityNotification.Announcement(message).post()
                try? await Task.sleep(for: .milliseconds(1500))
                if !Task.isCancelled { isPresented = false }
            }
    }
}
