import PopPangDesign
import PopPangDesignComponents
import SwiftUI

struct TagPreviewExample: View {
    var body: some View {
        HStack(spacing: PPTokens.Spacing.s8) {
            ForEach(["전시", "캐릭터", "브랜드"], id: \.self) { PopPangTag($0) }
        }
    }
}
