import PopPangDesign
import SwiftUI

/// Poppang Design ProgressBar(앱 세트). 값은 PopPang-DesignSystem `components/app/progress-bar.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 놓인 자리의 폭을 채워요. 몇 번째인지는 글로도 함께 보여 줘요.
public struct PopPangProgressBar: View {
    private let label: String
    private let value: Int
    private let total: Int

    public init(_ label: String, value: Int, total: Int) {
        self.label = label
        self.value = value
        self.total = total
    }

    public var body: some View {
        Capsule()
            .fill(PPTokens.Role.divider)
            .frame(height: PPTokens.Spacing.s4)
            .overlay(alignment: .leading) {
                GeometryReader { proxy in
                    Capsule()
                        .fill(PPTokens.Role.brand)
                        .frame(width: proxy.size.width * ratio)
                }
            }
            .clipShape(Capsule())
            .animation(.easeInOut(duration: 0.3), value: value)
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(label)
            .accessibilityValue("\(total)단계 중 \(value)단계")
    }

    private var ratio: CGFloat { total > 0 ? min(max(CGFloat(value) / CGFloat(total), 0), 1) : 0 }
}
