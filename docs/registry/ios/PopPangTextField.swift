import PopPangDesign
import SwiftUI

/// 입력값을 확인한 결과예요.
public enum PopPangTextFieldStatus: Sendable {
    case none, success, error
}

/// Poppang Design TextField(앱 세트). 값은 PopPang-DesignSystem `components/app/text-field.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// `status`는 부르는 쪽이 확인한 결과예요. 왜 안 되는지는 입력창 아래에 글로 함께 알려요.
public struct PopPangTextField: View {
    private let placeholder: String
    @Binding private var text: String
    private let status: PopPangTextFieldStatus

    public init(_ placeholder: String, text: Binding<String>, status: PopPangTextFieldStatus = .none) {
        self.placeholder = placeholder
        _text = text
        self.status = status
    }

    public var body: some View {
        HStack(spacing: 16) {
            ZStack(alignment: .leading) {
                if text.isEmpty {
                    Text(placeholder)
                        .foregroundStyle(PPTokens.Role.textTertiary)
                        .allowsHitTesting(false)
                        .accessibilityHidden(true)
                }
                TextField("", text: $text)
                    .foregroundStyle(PPTokens.Role.textPrimary)
                    .tint(PPTokens.Role.textPrimary)
                    .accessibilityLabel(placeholder)
            }
            .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body4))

            if status != .none {
                Image(systemName: status == .success ? "checkmark.circle.fill" : "xmark.circle.fill")
                    .resizable()
                    .frame(width: 15, height: 15)
                    .foregroundStyle(borderColor)
                    .accessibilityLabel(status == .success ? "쓸 수 있어요" : "쓸 수 없어요")
            }
        }
        .padding(.horizontal, 16)
        .frame(height: 48)
        .overlay { RoundedRectangle(cornerRadius: 8).stroke(borderColor, lineWidth: 0.8) }
        .animation(.easeInOut(duration: 0.15), value: status)
    }

    private var borderColor: Color {
        switch status {
        case .none: PPTokens.Role.border
        case .success: PPTokens.Role.success
        case .error: PPTokens.Role.error
        }
    }
}
