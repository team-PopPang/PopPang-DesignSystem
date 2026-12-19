import PopPangDesignComponents
import SwiftUI

struct GridPopupCellPreviewExample: View {
    @State private var isFavorited = false

    var body: some View {
        PopPangGridPopupCell(
            name: "더현대 패션 쇼룸",
            address: "서울 영등포구 여의도동",
            startDate: .now,
            endDate: .now,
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
