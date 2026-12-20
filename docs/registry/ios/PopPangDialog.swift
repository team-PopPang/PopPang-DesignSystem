import PopPangDesign
import SwiftUI

/// `danger`는 탈퇴 · 삭제처럼 되돌릴 수 없는 일에 써요.
public enum PopPangDialogTone {
    case `default`
    case danger
}

/// Poppang Design Dialog(앱 세트). 값은 PopPang-DesignSystem `components/app/dialog.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 놓인 자리를 꽉 채워 뒤를 어둡게 해요. 창을 띄우고 닫는 일은 부르는 쪽이 해요. 취소하는 동작을 넘기면 버튼이 둘이에요.
public struct PopPangDialog: View {
    private let title: String
    private let description: String?
    private let confirmTitle: String
    private let cancelTitle: String
    private let tone: PopPangDialogTone
    private let onConfirm: () -> Void
    private let onCancel: (() -> Void)?

    public init(
        _ title: String,
        description: String? = nil,
        confirmTitle: String = "확인",
        cancelTitle: String = "취소",
        tone: PopPangDialogTone = .default,
        onConfirm: @escaping () -> Void,
        onCancel: (() -> Void)? = nil
    ) {
        self.title = title
        self.description = description
        self.confirmTitle = confirmTitle
        self.cancelTitle = cancelTitle
        self.tone = tone
        self.onConfirm = onConfirm
        self.onCancel = onCancel
    }

    public var body: some View {
        ZStack {
            PPTokens.Role.textStrong.opacity(0.4)
                .ignoresSafeArea()
            panel
                .frame(maxWidth: 330)
                .padding(.horizontal, 30)
        }
        .accessibilityElement(children: .contain)
        .accessibilityAddTraits(.isModal)
    }

    private var panel: some View {
        VStack(spacing: PPTokens.Spacing.s20) {
            text(title, weight: .bold, size: PPTokens.FontSize.title3)
                .accessibilityAddTraits(.isHeader)

            if let description {
                text(description, weight: .regular, size: PPTokens.FontSize.body2)
                    .padding(.horizontal, PPTokens.Spacing.s10)
            }

            HStack(spacing: PPTokens.Spacing.s8) {
                if let onCancel {
                    button(cancelTitle, color: PPTokens.Role.textPrimary, background: PPTokens.Palette.mainWhite, action: onCancel)
                }
                button(confirmTitle, color: PPTokens.Palette.mainWhite, background: tone == .danger ? PPTokens.Role.error : PPTokens.Palette.mainBlack, action: onConfirm)
            }
        }
        .padding(.top, 30)
        .padding([.horizontal, .bottom], PPTokens.Spacing.s20)
        .background(PPTokens.Role.background, in: RoundedRectangle(cornerRadius: PPTokens.Radius.large))
    }

    private func text(_ value: String, weight: PPTokens.FontWeight, size: CGFloat) -> some View {
        Text(value)
            .font(.custom(weight.postScriptName, size: size))
            .tracking(size * PPTokens.letterSpacingRatio)
            .lineSpacing(size * (PPTokens.lineHeightRatio - 1))
            .foregroundStyle(PPTokens.Role.textPrimary)
            .multilineTextAlignment(.center)
            .padding(.vertical, size * (PPTokens.lineHeightRatio - 1) / 2)
            .frame(maxWidth: .infinity)
            .fixedSize(horizontal: false, vertical: true)
    }

    private func button(_ title: String, color: Color, background: Color, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(title)
                .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body1))
                .foregroundStyle(color)
                .lineLimit(1)
                .frame(maxWidth: .infinity)
                .frame(height: 55)
                .background(background, in: RoundedRectangle(cornerRadius: PPTokens.Radius.medium))
        }
        .buttonStyle(.plain)
    }
}
