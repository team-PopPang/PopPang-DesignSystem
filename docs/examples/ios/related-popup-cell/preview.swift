import PopPangDesignComponents
import SwiftUI

struct RelatedPopupCellPreviewExample: View {
    private let popups = [("홍대 디저트 마켓", "서울 마포구 서교동"), ("잠실 캐릭터 굿즈 페어", "서울 송파구 잠실동"), ("더현대 패션 쇼룸", "서울 영등포구 여의도동")]

    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 10) {
                ForEach(popups, id: \.0) { name, address in
                    PopPangRelatedPopupCell(name: name, address: address, action: {}) {
                        AsyncImage(url: URL(string: "https://example.com/popup.jpg")) { photo in
                            photo.resizable().scaledToFill()
                        } placeholder: {
                            Color.clear
                        }
                    }
                }
            }
        }
    }
}
