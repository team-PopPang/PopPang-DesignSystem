import PopPangDesignComponents
import SwiftUI

struct StepHeaderPreviewExample: View {
    @State private var step = 2

    var body: some View {
        VStack(spacing: 24) {
            PopPangStepHeader("가입 단계", step: step, total: 3, onBack: step > 1 ? { step -= 1 } : nil)
            Button("다음") { step += 1 }
                .buttonStyle(PopPangButtonStyle(.outline, size: .small))
                .disabled(step == 3)
        }
    }
}
