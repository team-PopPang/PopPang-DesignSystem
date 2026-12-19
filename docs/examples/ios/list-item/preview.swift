import PopPangDesignComponents
import SwiftUI

struct ListItemPreviewExample: View {
    @State private var isAlertOn = true

    var body: some View {
        VStack(spacing: 0) {
            PopPangListItem("홍길동", size: .large, action: {})
            PopPangListItem("키워드 알림", description: "키워드의 팝업이 등록되면 안내해 드립니다.") {
                PopPangSwitch("키워드 알림", isOn: $isAlertOn)
            }
            PopPangListItem("공지사항", action: {})
            PopPangListItem("문의하기", action: {})
        }
    }
}
