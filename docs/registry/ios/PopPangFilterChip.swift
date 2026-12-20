import PopPangDesign
import SwiftUI

/// `menu`는 글자와 화살표, `icon`은 필터 그림만 보여요.
public enum PopPangFilterChipType {
    case menu
    case icon
}

/// Poppang Design FilterChip(앱 세트). 값은 PopPang-DesignSystem `components/app/filter-chip.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 고른 값은 부르는 쪽이 가져요. `icon`은 글자 없이 필터 그림만 보여요.
public struct PopPangFilterChip: View {
    private let label: String
    private let type: PopPangFilterChipType
    private let isSelected: Bool
    private let isExpanded: Bool
    private let action: () -> Void

    /// `isSelected`는 거르는 값이 있는지, `isExpanded`는 메뉴나 시트가 열려 있는지예요.
    public init(_ label: String, type: PopPangFilterChipType = .menu, isSelected: Bool = false, isExpanded: Bool = false, action: @escaping () -> Void) {
        self.label = label
        self.type = type
        self.isSelected = isSelected
        self.isExpanded = isExpanded
        self.action = action
    }

    public var body: some View {
        Button(action: action) {
            content
                .foregroundStyle(isSelected ? PPTokens.Role.brand : PPTokens.Role.textPrimary)
                .frame(height: 30)
                .background {
                    Capsule()
                        .fill(isSelected ? PPTokens.Role.brandSubtle : PPTokens.Role.background)
                        .strokeBorder(isSelected ? PPTokens.Role.brand : .clear, lineWidth: 1)
                        .shadow(color: PPTokens.Role.textStrong.opacity(0.06), radius: PPTokens.Spacing.s8 / 2, y: 1)
                }
                .contentShape(Capsule())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(label)
        .accessibilityValue(isSelected ? "적용됨" : "")
    }

    @ViewBuilder
    private var content: some View {
        switch type {
        case .menu:
            HStack(spacing: PPTokens.Spacing.s4) {
                Text(label)
                    .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body3))
                    .lineLimit(1)
                if isExpanded {
                    ChevronUpIcon(size: PPTokens.Spacing.s10)
                } else {
                    ChevronDownIcon(size: PPTokens.Spacing.s10)
                }
            }
            .padding(.horizontal, PPTokens.Spacing.s12)
            .fixedSize()
        case .icon:
            FilterIcon(size: 16)
                .frame(width: 35)
        }
    }
}

/// 아래 화살표 아이콘(24 × 24 격자). 색은 `foregroundStyle`을 따라요.
private struct ChevronDownIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 24, area.height / 24)
            context.translateBy(x: (area.width - 24 * scale) / 2, y: (area.height - 24 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("2.6 7.4 m 12 16.6 l 21.4 7.4 l") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 3.2, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}

/// 위 화살표 아이콘(24 × 24 격자). 색은 `foregroundStyle`을 따라요.
private struct ChevronUpIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 24, area.height / 24)
            context.translateBy(x: (area.width - 24 * scale) / 2, y: (area.height - 24 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("2.6 16.6 m 12 7.4 l 21.4 16.6 l") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 3.2, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}

/// 필터 아이콘(24 × 24 격자). 색은 `foregroundStyle`을 따라요.
private struct FilterIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 24, area.height / 24)
            context.translateBy(x: (area.width - 24 * scale) / 2, y: (area.height - 24 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("2.5 5.2 m 12.9 5.2 l 18.7 5.2 m 21.5 5.2 l 2.5 12 m 5.3 12 l 11.1 12 m 21.5 12 l 2.5 18.8 m 12.9 18.8 l 18.7 18.8 m 21.5 18.8 l") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 2.2, lineCap: .round, lineJoin: .round))
            context.stroke(Path("15.8 3.1 m 17 3.1 17.9 4 17.9 5.2 c 17.9 6.4 17 7.3 15.8 7.3 c 14.6 7.3 13.7 6.4 13.7 5.2 c 13.7 4 14.6 3.1 15.8 3.1 c h 8.2 9.9 m 9.4 9.9 10.3 10.8 10.3 12 c 10.3 13.2 9.4 14.1 8.2 14.1 c 7 14.1 6.1 13.2 6.1 12 c 6.1 10.8 7 9.9 8.2 9.9 c h 15.8 16.7 m 17 16.7 17.9 17.6 17.9 18.8 c 17.9 20 17 20.9 15.8 20.9 c 14.6 20.9 13.7 20 13.7 18.8 c 13.7 17.6 14.6 16.7 15.8 16.7 c h") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 1.4, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}
