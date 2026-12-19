import PopPangDesignComponents
import SwiftUI

struct ToastCopyExample: View {
    @State private var isCopied = false

    var body: some View {
        Button("주소 복사") { isCopied = true }
            .buttonStyle(PopPangButtonStyle(.outline))
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .popPangToast("복사되었습니다.", isPresented: $isCopied)
    }
}
