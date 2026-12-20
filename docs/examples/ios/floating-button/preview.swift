import PopPangDesignComponents
import SwiftUI

struct FloatingButtonPreviewExample: View {
    var body: some View {
        HStack(spacing: 12) {
            PopPangFloatingButton("목록 보기", action: {}) {
                Image(systemName: "list.bullet").resizable().scaledToFit()
            }
            PopPangFloatingButton("지도 보기", tone: .dark, action: {}) {
                Image(systemName: "map").resizable().scaledToFit()
            }
            PopPangFloatingButton("내 위치", layout: .icon, action: {}) {
                Image(systemName: "scope").resizable().scaledToFit()
            }
        }
    }
}
