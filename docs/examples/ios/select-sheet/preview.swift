import PopPangDesignComponents
import SwiftUI

private let sorts = [
    (value: "newest", label: "최신순"),
    (value: "closingSoon", label: "마감순"),
    (value: "mostFavorited", label: "찜순"),
    (value: "mostViewed", label: "조회순"),
]

struct SelectSheetPreviewExample: View {
    @State private var sort = "newest"
    @State private var isPresented = false

    var body: some View {
        Button("정렬 바꾸기") { isPresented = true }
            .sheet(isPresented: $isPresented) {
                PopPangSelectSheet("정렬", options: sorts, selection: $sort)
                    .presentationDetents([.height(320)])
            }
    }
}
