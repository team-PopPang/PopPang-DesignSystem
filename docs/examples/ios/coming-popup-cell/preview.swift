import PopPangDesignComponents
import SwiftUI

struct ComingPopupCellPreviewExample: View {
    var body: some View {
        PopPangComingPopupCell(name: "홍대 디저트 마켓", address: "서울 마포구 서교동", daysUntilOpen: 3) {
            AsyncImage(url: URL(string: "https://example.com/popup.jpg")) { photo in
                photo.resizable().scaledToFill()
            } placeholder: {
                Color.clear
            }
        }
    }
}
