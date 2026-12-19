import PopPangDesign
import PopPangDesignComponents
import SwiftUI

struct SkeletonPreviewExample: View {
    var body: some View {
        VStack(alignment: .leading, spacing: PPTokens.Spacing.s12) {
            PopPangSkeletonBlock(width: 220, height: 22)
            PopPangSkeletonBlock(height: 15)
            PopPangSkeletonBlock(height: 15)
            PopPangSkeletonBlock(height: 40, radius: PPTokens.Radius.medium)
        }
        .popPangSkeletonShimmer()
    }
}
