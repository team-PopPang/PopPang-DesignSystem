import PopPangDesignComponents
import SwiftUI

struct FilterChipPreviewExample: View {
    @State private var isOpen = false

    var body: some View {
        HStack(spacing: 6) {
            PopPangFilterChip("필터", type: .icon) {}
            PopPangFilterChip("패션 외 1", isSelected: true) {}
            PopPangFilterChip("지역", isExpanded: isOpen) { isOpen.toggle() }
        }
    }
}
