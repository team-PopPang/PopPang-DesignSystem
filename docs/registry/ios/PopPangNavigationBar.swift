import PopPangDesign
import SwiftUI

/// Poppang Design NavigationBar(앱 세트). 값은 PopPang-DesignSystem `components/app/navigation-bar.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// `trailing`에는 오른쪽에 둘 동작을 넣고, `showsSeparator`는 아래 구분선을 켜요.
public struct PopPangNavigationBar<Trailing: View>: View {
    private let title: String
    private let showsSeparator: Bool
    private let onBack: () -> Void
    private let trailing: Trailing

    public init(
        _ title: String,
        showsSeparator: Bool = false,
        onBack: @escaping () -> Void,
        @ViewBuilder trailing: () -> Trailing = { EmptyView() }
    ) {
        self.title = title
        self.showsSeparator = showsSeparator
        self.onBack = onBack
        self.trailing = trailing()
    }

    public var body: some View {
        ZStack {
            Text(title)
                .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.title3))
                .foregroundStyle(PPTokens.Role.textPrimary)
                .lineLimit(1)
                .accessibilityAddTraits(.isHeader)

            HStack(spacing: 0) {
                Button(action: onBack) {
                    Image(systemName: "arrow.left")
                        .resizable()
                        .scaledToFit()
                        .frame(width: 18, height: 18)
                        .foregroundStyle(PPTokens.Role.textStrong)
                        .frame(width: 32, height: 44, alignment: .leading)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityLabel("뒤로")

                Spacer(minLength: 0)
                trailing
            }
        }
        .padding(.horizontal, PPTokens.Spacing.screenHorizontal)
        .frame(height: 44)
        .background(PPTokens.Role.background)
        .overlay(alignment: .bottom) {
            if showsSeparator {
                PPTokens.Role.divider.frame(height: 1).offset(y: 1)
            }
        }
    }
}
