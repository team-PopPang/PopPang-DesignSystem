import PopPangDesign
import PopPangDesignComponents
import SwiftUI

struct ButtonVariantsExample: View {
    var body: some View {
        HStack(spacing: PPTokens.Spacing.s12) {
            Button("저장") {}.buttonStyle(PopPangButtonStyle(.primary))
            Button("취소") {}.buttonStyle(PopPangButtonStyle(.outline))
            Button("더 보기") {}.buttonStyle(PopPangButtonStyle(.text))
        }
    }
}
