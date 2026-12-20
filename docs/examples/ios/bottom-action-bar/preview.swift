import PopPangDesignComponents
import SwiftUI

struct BottomActionBarPreviewExample: View {
    @State private var isFavorited = true

    var body: some View {
        PopPangBottomActionBar(
            "친구에게 공유하기",
            favoriteCount: isFavorited ? 87 : 86,
            isFavorited: isFavorited,
            action: {},
            onFavorite: { isFavorited.toggle() }
        )
    }
}
