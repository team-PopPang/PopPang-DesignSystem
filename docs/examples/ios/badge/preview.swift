import PopPangDesignComponents
import SwiftUI

struct BadgePreviewExample: View {
    var body: some View {
        HStack(spacing: 4) {
            PopPangBadge("패션")
            PopPangBadge("성동구", tone: .neutral)
        }
    }
}
