import PopPangDesignComponents
import SwiftUI

struct TabBarPreviewExample: View {
    @State private var selection = "home"

    var body: some View {
        PopPangTabBar(
            items: [
                PopPangTabItem(id: "home", title: "홈", image: Image(systemName: "house")),
                PopPangTabItem(id: "calendar", title: "캘린더", image: Image(systemName: "calendar")),
                PopPangTabItem(id: "map", title: "팝팡지도", image: Image(systemName: "map")),
                PopPangTabItem(id: "favorites", title: "팝팡", image: Image(systemName: "heart")),
                PopPangTabItem(id: "profile", title: "마이", image: Image(systemName: "person")),
            ],
            selection: $selection
        )
    }
}
