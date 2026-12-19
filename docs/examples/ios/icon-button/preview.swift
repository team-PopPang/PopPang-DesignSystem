import PopPangDesignComponents
import SwiftUI

struct IconButtonPreviewExample: View {
    var body: some View {
        HStack(spacing: 0) {
            PopPangIconButton("검색", size: 25, action: {}) {
                Image(systemName: "magnifyingglass").resizable().scaledToFit()
            }
            PopPangIconButton("알림", action: {}) {
                Image(systemName: "bell").resizable().scaledToFit()
            }
        }
    }
}
