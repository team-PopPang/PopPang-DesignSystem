import PopPangDesignComponents
import SwiftUI

struct BestPopupCellLongNameExample: View {
    var body: some View {
        PopPangBestPopupCell(name: "잠실 캐릭터 굿즈 페어 겨울 한정 컬렉션 팝업 스토어", address: "서울 송파구 잠실동") {
            AsyncImage(url: URL(string: "https://example.com/popup.jpg")) { photo in
                photo.resizable().scaledToFill()
            } placeholder: {
                Color.clear
            }
        }
    }
}
