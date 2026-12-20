import PopPangDesignComponents
import SwiftUI

struct DropdownMenuPreviewExample: View {
    private let categories = [(value: "fashion", label: "패션"), (value: "beauty", label: "뷰티"), (value: "food", label: "음식"), (value: "character", label: "캐릭터")]
    @State private var isOpen = true
    @State private var applied: Set<String> = ["fashion"]

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            PopPangFilterChip("카테고리", isSelected: !applied.isEmpty, isExpanded: isOpen) { isOpen.toggle() }
            if isOpen {
                PopPangDropdownMenu("카테고리", options: categories, selected: applied) { values in
                    applied = values
                    isOpen = false
                }
            }
        }
    }
}
