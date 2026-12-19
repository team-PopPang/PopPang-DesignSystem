import PopPangDesign
import SwiftUI

/// `PopPangTabBar`의 탭 하나. 그림은 24 크기로 그리고, 고른 탭의 색은 탭바가 칠해요.
public struct PopPangTabItem<ID: Hashable>: Identifiable {
    public let id: ID
    let title: String
    let image: Image

    public init(id: ID, title: String, image: Image) {
        self.id = id
        self.title = title
        self.image = image
    }
}

/// Poppang Design TabBar(앱 세트). 값은 PopPang-DesignSystem `components/app/tab-bar.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 고른 탭은 부르는 쪽이 가져요. 하단 안전 영역까지 배경을 채우고, 높이에는 넣지 않아요.
public struct PopPangTabBar<ID: Hashable>: View {
    private let items: [PopPangTabItem<ID>]
    @Binding private var selection: ID

    public init(items: [PopPangTabItem<ID>], selection: Binding<ID>) {
        self.items = items
        _selection = selection
    }

    public var body: some View {
        HStack(spacing: 0) {
            ForEach(items) { item in
                tab(item, isSelected: item.id == selection)
            }
        }
        .frame(height: 49)
        .background { PPTokens.Role.background.ignoresSafeArea(edges: .bottom) }
        .overlay(alignment: .top) {
            LinearGradient(colors: [.clear, PPTokens.Role.textStrong.opacity(0.07)], startPoint: .top, endPoint: .bottom)
                .frame(height: PPTokens.Spacing.s8)
                .offset(y: -PPTokens.Spacing.s8)
                .allowsHitTesting(false)
        }
    }

    private func tab(_ item: PopPangTabItem<ID>, isSelected: Bool) -> some View {
        Button { selection = item.id } label: {
            // 높이가 0인 frame은 내용을 윗변에 중심 맞춰 두므로, offset이 곧 중심의 세로 위치예요.
            ZStack(alignment: .top) {
                item.image
                    .renderingMode(.template)
                    .resizable()
                    .scaledToFit()
                    .frame(width: 24, height: 24)
                    .foregroundStyle(isSelected ? PPTokens.Role.tabSelected : PPTokens.Role.textTertiary)
                    .frame(height: 0)
                    .offset(x: -0.5, y: 18.84)

                Text(item.title)
                    .font(.custom((isSelected ? PPTokens.FontWeight.bold : .light).postScriptName, size: PPTokens.FontSize.caption2))
                    .foregroundStyle(isSelected ? PPTokens.Role.tabSelected : PPTokens.Role.textSecondary)
                    .frame(height: 0)
                    .offset(y: 41.84)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(isSelected ? .isSelected : [])
    }
}
