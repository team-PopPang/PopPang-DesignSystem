import PopPangDesignComponents
import SwiftUI

struct NavigationBarPreviewExample: View {
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        PopPangNavigationBar("프로필 설정", showsSeparator: true, onBack: { dismiss() })
    }
}
