import PopPangDesign
import SwiftUI

/// Poppang Design KeywordChip(앱 세트). 값은 PopPang-DesignSystem `components/app/keyword-chip.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 글자와 지우기가 따로 눌려요. 여러 개는 부르는 쪽에서 줄을 바꿔 놓아요.
public struct PopPangKeywordChip: View {
    private let label: String
    private let action: () -> Void
    private let onRemove: () -> Void

    public init(_ label: String, action: @escaping () -> Void, onRemove: @escaping () -> Void) {
        self.label = label
        self.action = action
        self.onRemove = onRemove
    }

    public var body: some View {
        HStack(spacing: 0) {
            Button(action: action) {
                Text(label)
                    .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.caption3))
                    .padding(.leading, 14)
                    .padding(.trailing, PPTokens.Spacing.s20)
                    .frame(height: 25 + PPTokens.Spacing.s5 * 2)
                    .contentShape(Rectangle())
            }

            Button(action: onRemove) {
                RemoveIcon(size: 25)
                    .padding(PPTokens.Spacing.s5)
                    .contentShape(Rectangle())
            }
            .accessibilityLabel("\(label) 지우기")
        }
        .buttonStyle(.plain)
        .foregroundStyle(PPTokens.Role.textPrimary)
        .fixedSize()
        .overlay {
            RoundedRectangle(cornerRadius: 20)
                .stroke(PPTokens.Role.divider, lineWidth: 1.5)
                .allowsHitTesting(false)
        }
    }
}

/// 지우기 아이콘(80 × 80 격자). 색은 `foregroundStyle`을 따라요.
private struct RemoveIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 80, area.height / 80)
            context.translateBy(x: (area.width - 80 * scale) / 2, y: (area.height - 80 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("28 29.8 m 48.4 50.2 l 48.4 29.8 m 28 50.2 l") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 2.2, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}
