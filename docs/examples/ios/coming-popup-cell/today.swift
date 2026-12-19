import PopPangDesignComponents
import SwiftUI

struct ComingPopupCellTodayExample: View {
    var body: some View {
        PopPangComingPopupCell(name: "성수 라이프스타일 팝업", address: "서울 성동구 성수동", daysUntilOpen: 0) {
            AsyncImage(url: URL(string: "https://example.com/popup.jpg")) { photo in
                photo.resizable().scaledToFill()
            } placeholder: {
                Color.clear
            }
        }
    }
}
