import PopPangDesign
import SwiftUI

/// `large`는 맨 위 닉네임처럼 강조하는 줄이에요.
public enum PopPangListItemSize {
    case medium
    case large
}

/// Poppang Design ListItem(앱 세트). 값은 PopPang-DesignSystem `components/app/list-item.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 누르는 동작을 넘기면 오른쪽에 화살표가 보여요. 스위치처럼 따로 누르는 것을 오른쪽에 둘 때는 줄 전체의 동작을 넘기지 않아요.
public struct PopPangListItem<Trailing: View>: View {
    private let title: String
    private let description: String?
    private let size: PopPangListItemSize
    private let action: (() -> Void)?
    private let trailing: Trailing

    /// 오른쪽에 스위치 같은 것을 두는 줄이에요. 줄 전체는 눌리지 않아요.
    public init(_ title: String, description: String? = nil, size: PopPangListItemSize = .medium, @ViewBuilder trailing: () -> Trailing) {
        self.title = title
        self.description = description
        self.size = size
        action = nil
        self.trailing = trailing()
    }

    public var body: some View {
        if let action {
            Button(action: action) { row }
                .buttonStyle(.plain)
        } else {
            row
        }
    }

    private var row: some View {
        HStack(spacing: PPTokens.Spacing.s8) {
            VStack(alignment: .leading, spacing: 0) {
                text(title, weight: size == .large ? .bold : .regular, size: size == .large ? PPTokens.FontSize.body1 : PPTokens.FontSize.body4)
                if let description {
                    text(description, weight: .light, size: PPTokens.FontSize.caption2)
                }
            }
            .foregroundStyle(PPTokens.Role.textStrong)
            .frame(maxWidth: .infinity, alignment: .leading)

            if action != nil {
                MoreIcon(size: 16).foregroundStyle(PPTokens.Role.textTertiary)
            }
            trailing
        }
        .padding(.vertical, PPTokens.Spacing.s10)
        .padding(.horizontal, PPTokens.Spacing.s24)
        .contentShape(Rectangle())
    }

    private func text(_ string: String, weight: PPTokens.FontWeight, size: CGFloat) -> some View {
        Text(string)
            .font(.custom(weight.postScriptName, size: size))
            .tracking(size * PPTokens.letterSpacingRatio)
            .padding(.vertical, size * (PPTokens.lineHeightRatio - 1) / 2)
    }
}

public extension PopPangListItem where Trailing == EmptyView {
    /// 누르는 줄이에요. 오른쪽에 화살표가 보여요.
    init(_ title: String, description: String? = nil, size: PopPangListItemSize = .medium, action: @escaping () -> Void) {
        self.title = title
        self.description = description
        self.size = size
        self.action = action
        trailing = EmptyView()
    }
}

/// 더보기 화살표 아이콘(24 × 49 격자). 색은 `foregroundStyle`을 따라요.
private struct MoreIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 24, area.height / 49)
            context.translateBy(x: (area.width - 24 * scale) / 2, y: (area.height - 49 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("2.3 4.2 m 22.6 25.8 l 2.3 47.4 l") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 3.6, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}
