import PopPangDesignComponents
import SwiftUI

struct PopupPreviewCardPreviewExample: View {
    @State private var isFavorited = false

    var body: some View {
        PopPangPopupPreviewCard(
            name: "성수 라이프스타일 팝업 스토어",
            category: "라이프스타일",
            region: "성동구",
            startDate: .now,
            endDate: .now,
            isFavorited: isFavorited,
            onFavorite: { isFavorited.toggle() },
            onDetail: {},
            onClose: {}
        ) {
            AsyncImage(url: URL(string: "https://example.com/popup.jpg")) { photo in
                photo.resizable().scaledToFill()
            } placeholder: {
                Color.clear
            }
        }
    }
}
