import PopPangDesignComponents
import SwiftUI

struct ButtonPreviewExample: View {
    var body: some View {
        Button("팝업 보러 가기") {}
            .buttonStyle(PopPangButtonStyle())
    }
}
