import PopPangDesignComponents
import SwiftUI

struct EmptyStateActionExample: View {
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        PopPangEmptyState("팝업을 찾을 수 없어요", actionTitle: "뒤로 가기") { dismiss() }
    }
}
