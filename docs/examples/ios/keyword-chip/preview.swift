import PopPangDesignComponents
import SwiftUI

struct KeywordChipPreviewExample: View {
    @State private var keywords = ["성수", "디저트", "캐릭터 굿즈"]

    var body: some View {
        HStack(spacing: 8) {
            ForEach(keywords, id: \.self) { keyword in
                PopPangKeywordChip(keyword, action: {}, onRemove: { keywords.removeAll { $0 == keyword } })
            }
        }
    }
}
