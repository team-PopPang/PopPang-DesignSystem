import PopPangDesign
import SwiftUI

/// Poppang Design PageIndicator(앱 세트). 값은 PopPang-DesignSystem `components/app/page-indicator.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 보여 주기만 해요. 넘기는 동작은 화면 쪽에 둬요. `current`는 0부터 세요.
public struct PopPangPageIndicator: View {
    private let count: Int
    private let current: Int

    public init(count: Int, current: Int) {
        self.count = count
        self.current = current
    }

    public var body: some View {
        HStack(spacing: PPTokens.Spacing.s10) {
            ForEach(0 ..< count, id: \.self) { index in
                Capsule()
                    .fill(index == current ? PPTokens.Role.textPrimary : PPTokens.Role.border)
                    .frame(width: index == current ? 17 : PPTokens.Spacing.s8, height: PPTokens.Spacing.s8)
            }
        }
        .animation(.easeInOut(duration: 0.5), value: current)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("\(count)쪽 중 \(current + 1)쪽")
    }
}
