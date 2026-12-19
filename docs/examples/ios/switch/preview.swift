import PopPangDesignComponents
import SwiftUI

struct SwitchPreviewExample: View {
    @State private var isKeywordOn = true
    @State private var isMarketingOn = false

    var body: some View {
        HStack(spacing: 16) {
            PopPangSwitch("키워드 알림", isOn: $isKeywordOn)
            PopPangSwitch("마케팅 알림", isOn: $isMarketingOn)
            PopPangSwitch("쓸 수 없는 알림", isOn: .constant(true))
                .disabled(true)
        }
    }
}
