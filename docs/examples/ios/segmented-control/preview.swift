import PopPangDesignComponents
import SwiftUI

struct SegmentedControlPreviewExample: View {
    @State private var selection = 0

    var body: some View {
        PopPangSegmentedControl(["리스트", "캘린더"], selection: $selection)
    }
}
