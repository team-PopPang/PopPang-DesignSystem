import PopPangDesign
import SwiftUI

/// Poppang Design SearchField(앱 세트). 값은 PopPang-DesignSystem `components/app/search-field.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 안내 글은 아무것도 쓰지 않았을 때만 보여요.
public struct PopPangSearchField: View {
    private let placeholder: String
    @Binding private var text: String

    public init(_ placeholder: String, text: Binding<String>) {
        self.placeholder = placeholder
        _text = text
    }

    public var body: some View {
        HStack(spacing: 0) {
            ZStack(alignment: .leading) {
                if text.isEmpty {
                    Text(placeholder)
                        .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.caption1))
                        .foregroundStyle(PPTokens.Role.textSecondary)
                        .allowsHitTesting(false)
                        .accessibilityHidden(true)
                }
                TextField("", text: $text)
                    .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.caption1))
                    .foregroundStyle(PPTokens.Role.textStrong)
                    .tint(PPTokens.Role.textPrimary)
                    .submitLabel(.search)
                    .accessibilityLabel(placeholder)
            }
            Image(systemName: "magnifyingglass")
                .resizable()
                .scaledToFit()
                .frame(width: 17, height: 17)
                .foregroundStyle(PPTokens.Role.textSecondary)
                .accessibilityHidden(true)
        }
        .padding(.horizontal, 16)
        .frame(height: 45)
        .background(PPTokens.Role.backgroundSecondary, in: RoundedRectangle(cornerRadius: PPTokens.Radius.small))
    }
}
