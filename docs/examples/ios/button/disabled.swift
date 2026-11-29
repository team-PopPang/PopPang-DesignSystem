import PopPangDesign
import PopPangDesignComponents
import SwiftUI

struct ButtonDisabledExample: View {
    var body: some View {
        HStack(spacing: PPTokens.Spacing.s12) {
            Button("저장") {}.buttonStyle(PopPangButtonStyle(.primary))
            Button("취소") {}.buttonStyle(PopPangButtonStyle(.outline))
        }
        .disabled(true)
    }
}
