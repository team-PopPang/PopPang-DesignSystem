import PopPangDesign
import PopPangDesignComponents
import SwiftUI

struct HomeTopAnchorButtonPreviewExample: View {
    @State private var isVisible = true

    var body: some View {
        ScrollViewReader { proxy in
            ScrollView {
                Color.clear.frame(height: 1).id("top")
                // 목록
            }
            .overlay(alignment: .bottomTrailing) {
                PopPangHomeTopAnchorButton(isVisible: isVisible) {
                    withAnimation { proxy.scrollTo("top") }
                }
                .padding([.trailing, .bottom], PPTokens.Spacing.s20)
            }
        }
    }
}
