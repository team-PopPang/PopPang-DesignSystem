import PopPangDesignComponents
import SwiftUI

struct InfoListPreviewExample: View {
    private let address = "서울 성동구 연무장길 7"

    var body: some View {
        PopPangInfoList([
            PopPangInfoListItem("운영 장소", value: address) { UIPasteboard.general.string = address },
            PopPangInfoListItem("운영 날짜", value: "2026.10.22 - 2026.10.29"),
            PopPangInfoListItem("운영 시간", value: "11:00 - 20:00"),
        ])
    }
}
