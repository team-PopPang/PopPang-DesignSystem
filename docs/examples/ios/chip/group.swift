import PopPangDesign
import PopPangDesignComponents
import SwiftUI

struct ChipGroupExample: View {
    private let categories = ["패션", "뷰티", "디저트", "캐릭터", "전시"]
    @State private var selected: Set<String> = ["디저트"]

    var body: some View {
        HStack(spacing: PPTokens.Spacing.s8) {
            ForEach(categories, id: \.self) { name in
                PopPangChip(name, isSelected: selected.contains(name)) {
                    if selected.contains(name) { selected.remove(name) } else { selected.insert(name) }
                }
            }
        }
    }
}
