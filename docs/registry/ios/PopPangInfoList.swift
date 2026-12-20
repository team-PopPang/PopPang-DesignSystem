import PopPangDesign
import SwiftUI

/// 한 줄이에요. `onCopy`를 넘기면 값 뒤에 복사 버튼이 보여요.
public struct PopPangInfoListItem {
    let label: String
    let value: String
    let onCopy: (() -> Void)?

    public init(_ label: String, value: String, onCopy: (() -> Void)? = nil) {
        self.label = label
        self.value = value
        self.onCopy = onCopy
    }
}

/// Poppang Design InfoList(앱 세트). 값은 PopPang-DesignSystem `components/app/info-list.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 복사하는 동작을 넘긴 줄에만 복사 버튼이 보여요. 이름은 글자 수를 맞춰야 값이 나란히 놓여요.
public struct PopPangInfoList: View {
    private let items: [PopPangInfoListItem]

    public init(_ items: [PopPangInfoListItem]) {
        self.items = items
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: PPTokens.Spacing.s8) {
            ForEach(items, id: \.label) { item in
                HStack(alignment: .top, spacing: PPTokens.Spacing.s20) {
                    text(item.label)
                        .foregroundStyle(PPTokens.Role.textSecondary)
                        .fixedSize()
                    HStack(alignment: .top, spacing: PPTokens.Spacing.s5) {
                        text(item.value)
                            .foregroundStyle(PPTokens.Role.textPrimary)
                        if let onCopy = item.onCopy {
                            Button(action: onCopy) {
                                CopyIcon(size: PPTokens.Spacing.s20)
                                    .foregroundStyle(PPTokens.Role.textTertiary)
                                    .contentShape(Rectangle())
                            }
                            .buttonStyle(.plain)
                            .accessibilityLabel("\(item.label) 복사")
                        }
                    }
                }
            }
        }
    }

    private func text(_ value: String) -> some View {
        let extra = PPTokens.FontSize.body1 * PPTokens.lineHeightRatio - Self.fontHeight
        return Text(value)
            .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.body1))
            .lineSpacing(extra)
            .padding(.vertical, extra / 2)
            .fixedSize(horizontal: false, vertical: true)
    }

    /// 글꼴이 가진 줄 높이예요. 줄 높이 1.4배에서 모자란 만큼을 줄 사이에 더해요.
    private static let fontHeight: CGFloat = {
        let font = CTFontCreateWithName(PPTokens.FontWeight.regular.postScriptName as CFString, PPTokens.FontSize.body1, nil)
        return CTFontGetAscent(font) + CTFontGetDescent(font) + CTFontGetLeading(font)
    }()
}

/// 복사 아이콘(24 × 24 격자). 색은 `foregroundStyle`을 따라요.
private struct CopyIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 24, area.height / 24)
            context.translateBy(x: (area.width - 24 * scale) / 2, y: (area.height - 24 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("8.4 8.4 m 8.4 4 l 8.4 3.3 8.9 2.8 9.6 2.8 c 20 2.8 l 20.7 2.8 21.2 3.3 21.2 4 c 21.2 14.4 l 21.2 15.1 20.7 15.6 20 15.6 c 15.6 15.6 l 4 8.4 m 14.4 8.4 l 15.1 8.4 15.6 8.9 15.6 9.6 c 15.6 20 l 15.6 20.7 15.1 21.2 14.4 21.2 c 4 21.2 l 3.3 21.2 2.8 20.7 2.8 20 c 2.8 9.6 l 2.8 8.9 3.3 8.4 4 8.4 c h") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 1.3, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}
