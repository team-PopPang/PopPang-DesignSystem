import PopPangDesignComponents
import SwiftUI

struct ListPopupCellPreviewExample: View {
    @State private var isFavorited = true

    var body: some View {
        PopPangListPopupCell(
            name: "성수 라이프스타일 팝업",
            address: "서울 성동구 성수동",
            startDate: .now,
            endDate: .now,
            viewCount: 1280,
            favoriteCount: 86,
            isFavorited: isFavorited,
            onFavorite: { isFavorited.toggle() }
        ) {
            AsyncImage(url: URL(string: "https://example.com/popup.jpg")) { photo in
                photo.resizable().scaledToFill()
            } placeholder: {
                Color.clear
            }
        }
    }
}
