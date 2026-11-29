import PopPangDesign
import SwiftUI

/// Poppang Design Button(앱 세트). 값은 PopPang-DesignSystem `components/app/button.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// `Button("저장") {}.buttonStyle(PopPangButtonStyle(.primary))`로 써요.
/// 글꼴은 S-CoreDream이 앱에 등록돼 있어야 해요(`PPTokens.FontWeight.postScriptName`).
public struct PopPangButtonStyle: ButtonStyle {
    public enum Variant {
        /// 브랜드 배경. 화면에서 가장 중요한 동작
        case primary
        /// 흰 배경과 브랜드 테두리
        case outline
        /// 배경 없이 글자만
        case text
    }

    public enum Size {
        case large, medium, small

        var minHeight: CGFloat {
            switch self {
            case .large: 56
            case .medium: 44
            case .small: 32
            }
        }

        var fontSize: CGFloat {
            switch self {
            case .large, .medium: PPTokens.FontSize.body2
            case .small: PPTokens.FontSize.body4
            }
        }
    }

    @Environment(\.isEnabled) private var isEnabled
    private let variant: Variant
    private let size: Size
    private let fullWidth: Bool

    public init(_ variant: Variant = .primary, size: Size = .large, fullWidth: Bool = false) {
        self.variant = variant
        self.size = size
        self.fullWidth = fullWidth
    }

    public func makeBody(configuration: Configuration) -> some View {
        let shape = RoundedRectangle(cornerRadius: PPTokens.Radius.small)
        return configuration.label
            .font(.custom(PPTokens.FontWeight.bold.postScriptName, size: size.fontSize))
            .foregroundStyle(variant == .primary ? PPTokens.Role.textOnBrand : PPTokens.Role.brand)
            .padding(.horizontal, variant == .text ? 0 : PPTokens.Spacing.s20)
            .frame(maxWidth: fullWidth ? .infinity : nil, minHeight: size.minHeight)
            .background(background, in: shape)
            .overlay {
                if variant == .outline {
                    shape.stroke(PPTokens.Role.brand, lineWidth: 1)
                }
            }
            .contentShape(shape)
            .scaleEffect(configuration.isPressed ? 0.95 : 1)
            .opacity(isEnabled ? (configuration.isPressed ? 0.85 : 1) : 0.4)
            .animation(.easeInOut(duration: 0.1), value: configuration.isPressed)
    }

    private var background: Color {
        switch variant {
        case .primary: PPTokens.Role.brand
        case .outline: PPTokens.Role.background
        case .text: .clear
        }
    }
}
