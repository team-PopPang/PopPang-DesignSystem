import PopPangDesign
import SwiftUI

/// Poppang Design HomeNavigationBar(앱 세트). 값은 PopPang-DesignSystem `components/app/home-navigation-bar.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 홈 화면 맨 위 바예요. 제보 관리 버튼은 관리자에게만 보여요. 그 동작을 넘길 때만 그려요.
public struct PopPangHomeNavigationBar: View {
    private let onSearch: () -> Void
    private let onAlert: () -> Void
    private let onReport: () -> Void
    private let onManageReports: (() -> Void)?

    public init(
        onSearch: @escaping () -> Void,
        onAlert: @escaping () -> Void,
        onReport: @escaping () -> Void,
        onManageReports: (() -> Void)? = nil
    ) {
        self.onSearch = onSearch
        self.onAlert = onAlert
        self.onReport = onReport
        self.onManageReports = onManageReports
    }

    public var body: some View {
        HStack(spacing: 0) {
            Text("POP PANG")
                .font(.custom("S-CoreDream-9Black", size: PPTokens.FontSize.title1))
                .tracking(PPTokens.FontSize.title1 * PPTokens.letterSpacingRatio)
                .foregroundStyle(PPTokens.Palette.mainOrange)
                .accessibilityAddTraits(.isHeader)
            Spacer()
            button("검색", action: onSearch) { SearchIcon(size: 25) }
            button("알림", action: onAlert) { BellIcon(size: PPTokens.Spacing.s20) }
            button("제보", action: onReport) { symbol("square.and.pencil") }
                .offset(y: -1.5)
            if let onManageReports {
                button("제보 관리", action: onManageReports) { symbol("tray.full") }
            }
        }
        .padding(.top, PPTokens.Spacing.s10)
        .padding(.horizontal, PPTokens.Spacing.s15)
        .frame(height: 55)
    }

    private func button(_ label: String, action: @escaping () -> Void, @ViewBuilder icon: () -> some View) -> some View {
        Button(action: action) {
            icon()
                .foregroundStyle(PPTokens.Palette.mainBlack)
                .padding(PPTokens.Spacing.s10)
                .contentShape(RoundedRectangle(cornerRadius: 6))
        }
        .buttonStyle(BarPressStyle())
        .accessibilityLabel(label)
    }

    private func symbol(_ name: String) -> some View {
        Image(systemName: name)
            .font(.system(size: PPTokens.Spacing.s20, weight: .light))
            .foregroundStyle(PPTokens.Palette.subBlack)
            .frame(width: 21, height: 21)
    }
}

/// 누르면 살짝 작아지고 흐려져요.
private struct BarPressStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? 0.95 : 1)
            .opacity(configuration.isPressed ? 0.85 : 1)
            .animation(.easeInOut(duration: 0.1), value: configuration.isPressed)
    }
}

/// 검색 아이콘(80 × 80 격자). 색은 `foregroundStyle`을 따라요.
private struct SearchIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 80, area.height / 80)
            context.translateBy(x: (area.width - 80 * scale) / 2, y: (area.height - 80 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("38.4 13.3 m 52.2 13.3 63.4 24.5 63.4 38.3 c 63.4 52.1 52.2 63.3 38.4 63.3 c 24.6 63.3 13.4 52.1 13.4 38.3 c 13.4 24.5 24.6 13.3 38.4 13.3 c h") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 4.2, lineCap: .round, lineJoin: .round))
            context.stroke(Path("56.4 56.4 m 67 67 l") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 4.2, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}

/// 알림 아이콘(67 × 60 격자). 색은 `foregroundStyle`을 따라요.
private struct BellIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 67, area.height / 60)
            context.translateBy(x: (area.width - 67 * scale) / 2, y: (area.height - 60 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("31 5.7 m 23 7.8 17.2 15 17.2 24 c 17.2 38.8 l 10.9 45 l 10.9 49 l 61.2 49 l 61.2 45 l 55 38.8 l 55 24 l 55 15 49.2 7.8 41.2 5.7 c 41 3 38.8 1.8 36.1 1.8 c 33.4 1.8 31.2 3 31 5.7 c h") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 3.6, lineCap: .butt, lineJoin: .round))
            context.stroke(Path("14.2 3.2 m 8.8 8.8 5.9 17 5.9 26.8 c 57.6 3.2 m 63 8.8 66.3 17 66.3 26.8 c") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 5.8, lineCap: .butt, lineJoin: .round))
            context.fill(Path("27.6 53.8 m 44.6 53.8 l 43.2 57.8 39.8 60 36.1 60 c 32.4 60 29 57.8 27.6 53.8 c h") ?? Path(), with: .foreground)
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}
