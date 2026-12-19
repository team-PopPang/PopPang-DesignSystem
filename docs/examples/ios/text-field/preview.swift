import PopPangDesignComponents
import SwiftUI

struct TextFieldPreviewExample: View {
    @State private var name = "팝팡"

    private var status: PopPangTextFieldStatus {
        name.isEmpty ? .none : name.count >= 2 ? .success : .error
    }

    var body: some View {
        PopPangTextField("닉네임(두 글자 이상)", text: $name, status: status)
    }
}
