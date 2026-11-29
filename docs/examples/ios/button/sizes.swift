import PopPangDesign
import PopPangDesignComponents
import SwiftUI

struct ButtonSizesExample: View {
    var body: some View {
        HStack(spacing: PPTokens.Spacing.s12) {
            Button("큰 버튼") {}.buttonStyle(PopPangButtonStyle(size: .large))
            Button("보통 버튼") {}.buttonStyle(PopPangButtonStyle(size: .medium))
            Button("작은 버튼") {}.buttonStyle(PopPangButtonStyle(size: .small))
        }
    }
}
