import PopPangDesignComponents
import SwiftUI

struct DialogPreviewExample: View {
    var body: some View {
        PopPangDialog("알림을 끌까요?", description: "새 팝업이 열려도 알려 드리지 않아요.", confirmTitle: "끄기", onConfirm: {}, onCancel: {})
    }
}
