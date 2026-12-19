import PopPangDesignComponents
import SwiftUI

struct PageIndicatorPreviewExample: View {
    @State private var page = 0

    var body: some View {
        VStack(spacing: 24) {
            PopPangPageIndicator(count: 3, current: page)
            Button("다음") { page = (page + 1) % 3 }
                .buttonStyle(PopPangButtonStyle(.outline, size: .small))
        }
    }
}
