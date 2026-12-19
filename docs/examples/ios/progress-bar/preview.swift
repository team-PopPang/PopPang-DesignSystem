import PopPangDesignComponents
import SwiftUI

struct ProgressBarPreviewExample: View {
    @State private var step = 1

    var body: some View {
        VStack(spacing: 24) {
            PopPangProgressBar("가입 단계", value: step, total: 3)
            Button("다음") { step = step % 3 + 1 }
                .buttonStyle(PopPangButtonStyle(.outline, size: .small))
        }
    }
}
