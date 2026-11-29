import PopPangDesignComponents
import SwiftUI

struct ChipPreviewExample: View {
    @State private var selected = false

    var body: some View {
        PopPangChip("디저트", isSelected: selected) { selected.toggle() }
    }
}
