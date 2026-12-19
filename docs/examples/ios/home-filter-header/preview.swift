import PopPangDesignComponents
import SwiftUI

struct HomeFilterHeaderPreviewExample: View {
    var body: some View {
        PopPangHomeFilterHeader(region: "서울", district: "성동구", sort: "마감순", onRegion: {}, onSort: {})
    }
}
