import PopPangDesign
import SwiftUI

/// Poppang Design StepHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/step-header.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 뒤로 가는 동작을 넘기지 않으면 화살표가 보이지 않아요. 직접 코딩할 때는 ProgressBar 파일도 함께 복사해요.
public struct PopPangStepHeader: View {
    private let label: String
    private let step: Int
    private let total: Int
    private let onBack: (() -> Void)?

    /// `label`은 진행 막대의 화면 읽기 이름이에요. `step`은 1부터 세요.
    public init(_ label: String, step: Int, total: Int, onBack: (() -> Void)? = nil) {
        self.label = label
        self.step = step
        self.total = total
        self.onBack = onBack
    }

    public var body: some View {
        HStack(spacing: 0) {
            // 버튼이 없어도 자리를 남겨 막대가 가운데에 와요.
            ZStack {
                if let onBack {
                    Button(action: onBack) {
                        BackIcon(size: PPTokens.Spacing.s20)
                            .foregroundStyle(PPTokens.Role.textPrimary)
                            .frame(width: 29, height: 37, alignment: .leading)
                            .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("뒤로")
                }
            }
            .frame(width: 29)

            Spacer(minLength: 0)
            PopPangProgressBar(label, value: step, total: total)
                .frame(maxWidth: 270)
            Spacer(minLength: 0)

            Text("\(step)/\(total)")
                .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body2))
                .foregroundStyle(PPTokens.Role.textSecondary)
                .fixedSize()
                .frame(minWidth: 29, alignment: .trailing)
        }
        .padding(.horizontal, PPTokens.Spacing.s20)
        .frame(height: 37)
    }
}

/// 뒤로 가기 아이콘(24 × 24 격자). 색은 `foregroundStyle`을 따라요.
private struct BackIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 24, area.height / 24)
            context.translateBy(x: (area.width - 24 * scale) / 2, y: (area.height - 24 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("17 2.4 m 7 12 l 17 21.6 l") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 2.2, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}
