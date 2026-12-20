import PopPangDesignComponents
import SwiftUI

struct DialogConfirmExample: View {
    @State private var isPresented = false

    var body: some View {
        Button("회원 탈퇴") { isPresented = true }
            .buttonStyle(PopPangButtonStyle(.outline))
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            // 탭 바까지 덮으려면 화면의 맨 바깥 뷰에 붙여요.
            .overlay {
                if isPresented {
                    PopPangDialog(
                        "탈퇴할까요?",
                        description: "탈퇴하면 모든 데이터가 삭제되고 복구할 수 없어요.",
                        confirmTitle: "탈퇴하기",
                        tone: .danger,
                        onConfirm: { isPresented = false },
                        onCancel: { isPresented = false }
                    )
                }
            }
    }
}
