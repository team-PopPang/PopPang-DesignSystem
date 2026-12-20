import PopPangDesign
import SwiftUI

/// Poppang Design BottomActionBar(앱 세트). 값은 PopPang-DesignSystem `components/app/bottom-action-bar.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 찜 상태는 부르는 쪽이 가져요. 아래 안전 영역은 부르는 쪽이 더해요.
public struct PopPangBottomActionBar: View {
    private let actionTitle: String
    private let favoriteCount: Int
    private let isFavorited: Bool
    private let action: () -> Void
    private let onFavorite: () -> Void

    public init(_ actionTitle: String, favoriteCount: Int, isFavorited: Bool, action: @escaping () -> Void, onFavorite: @escaping () -> Void) {
        self.actionTitle = actionTitle
        self.favoriteCount = favoriteCount
        self.isFavorited = isFavorited
        self.action = action
        self.onFavorite = onFavorite
    }

    public var body: some View {
        HStack(spacing: PPTokens.Spacing.s20) {
            Button(action: action) {
                Text(actionTitle)
                    .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body4))
                    .foregroundStyle(PPTokens.Role.textOnBrand)
                    .frame(maxWidth: .infinity)
                    .frame(height: 40)
                    .background(PPTokens.Role.brand, in: RoundedRectangle(cornerRadius: PPTokens.Radius.small))
            }
            .buttonStyle(ActionPressStyle())

            Button(action: onFavorite) {
                VStack(spacing: 2) {
                    Group {
                        if isFavorited {
                            HeartFillIcon(size: 25)
                        } else {
                            HeartIcon(size: 25)
                        }
                    }
                    .foregroundStyle(isFavorited ? PPTokens.Role.brand : PPTokens.Role.textStrong)

                    Text("\(favoriteCount)")
                        .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body4))
                        .foregroundStyle(PPTokens.Role.textPrimary)
                        .frame(height: PPTokens.FontSize.body4 * 1.25)
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel("찜 \(favoriteCount)")
            .accessibilityAddTraits(isFavorited ? .isSelected : [])
        }
        .padding(.vertical, PPTokens.Spacing.s10)
        .padding(.leading, PPTokens.Spacing.screenHorizontal)
        .padding(.trailing, 25)
        .background(PPTokens.Role.backgroundSecondary)
    }
}

/// 누르면 살짝 작아지고 흐려져요.
private struct ActionPressStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? 0.95 : 1)
            .opacity(configuration.isPressed ? 0.85 : 1)
            .animation(.easeInOut(duration: 0.1), value: configuration.isPressed)
    }
}

/// 찜 하트 아이콘(81 × 80 격자). 색은 `foregroundStyle`을 따라요.
private struct HeartIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 81, area.height / 80)
            context.translateBy(x: (area.width - 81 * scale) / 2, y: (area.height - 80 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("41 15.6 m 33.3 7.4 19.6 7.2 11.9 15.6 c 5.3 23.2 5.5 35.5 12.4 43.4 c 37.3 68.8 l 39.3 70.8 42.7 70.8 44.7 68.8 c 69.6 43.4 l 76.5 35.5 76.7 23.2 70.1 15.6 c 62.4 7.2 48.7 7.4 41 15.6 c h") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 4, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}

/// 채운 찜 하트 아이콘(81 × 80 격자). 색은 `foregroundStyle`을 따라요.
private struct HeartFillIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 81, area.height / 80)
            context.translateBy(x: (area.width - 81 * scale) / 2, y: (area.height - 80 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.fill(Path("41 15.6 m 33.3 7.4 19.6 7.2 11.9 15.6 c 5.3 23.2 5.5 35.5 12.4 43.4 c 37.3 68.8 l 39.3 70.8 42.7 70.8 44.7 68.8 c 69.6 43.4 l 76.5 35.5 76.7 23.2 70.1 15.6 c 62.4 7.2 48.7 7.4 41 15.6 c h") ?? Path(), with: .foreground)
            context.stroke(Path("41 15.6 m 33.3 7.4 19.6 7.2 11.9 15.6 c 5.3 23.2 5.5 35.5 12.4 43.4 c 37.3 68.8 l 39.3 70.8 42.7 70.8 44.7 68.8 c 69.6 43.4 l 76.5 35.5 76.7 23.2 70.1 15.6 c 62.4 7.2 48.7 7.4 41 15.6 c h") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 4, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}
