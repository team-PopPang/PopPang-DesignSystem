import PopPangDesignComponents
import SwiftUI

struct SearchFieldPreviewExample: View {
    @State private var text = ""

    var body: some View {
        PopPangSearchField("팝업 이름이나 지역을 검색해 보세요", text: $text)
    }
}
