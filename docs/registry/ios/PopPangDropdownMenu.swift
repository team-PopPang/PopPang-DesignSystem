import PopPangDesign
import SwiftUI

/// Poppang Design DropdownMenu(앱 세트). 값은 PopPang-DesignSystem `components/app/dropdown-menu.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 고르는 중인 값은 메뉴가 가지고 있다가 적용을 누르면 알려 줘요. 메뉴를 띄우고 닫는 일은 부르는 쪽이 해요.
public struct PopPangDropdownMenu<Value: Hashable>: View {
    private let label: String
    private let options: [(value: Value, label: String)]
    private let onApply: (Set<Value>) -> Void
    @State private var draft: Set<Value>

    /// `label`은 화면 읽기 이름이에요. `selected`는 지금 적용된 값이고, 메뉴를 띄울 때 고른 채로 시작해요.
    public init(_ label: String, options: [(value: Value, label: String)], selected: Set<Value>, onApply: @escaping (Set<Value>) -> Void) {
        self.label = label
        self.options = options
        self.onApply = onApply
        _draft = State(initialValue: selected)
    }

    public var body: some View {
        VStack(spacing: 6) {
            list
            footer
        }
        .padding(PPTokens.Spacing.s8)
        .frame(width: 220)
        .background {
            RoundedRectangle(cornerRadius: 14)
                .fill(PPTokens.Role.background)
                .strokeBorder(PPTokens.Role.divider, lineWidth: 1)
                .shadow(color: PPTokens.Role.textStrong.opacity(0.12), radius: PPTokens.Spacing.s24 / 2, y: PPTokens.Spacing.s4)
        }
        .accessibilityElement(children: .contain)
        .accessibilityLabel(label)
    }

    private var list: some View {
        ScrollView {
            VStack(spacing: 0) {
                ForEach(options, id: \.value) { item in
                    row(item.label, isSelected: draft.contains(item.value)) {
                        if draft.contains(item.value) {
                            draft.remove(item.value)
                        } else {
                            draft.insert(item.value)
                        }
                    }
                }
            }
        }
        .scrollBounceBehavior(.basedOnSize)
        .frame(height: min(42 * CGFloat(options.count), 252))
    }

    private var footer: some View {
        HStack(spacing: 6) {
            Button { draft = [] } label: {
                Text("초기화")
                    .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body2))
                    .foregroundStyle(PPTokens.Role.textPrimary)
                    .frame(width: 70, height: 40)
                    .background(PPTokens.Palette.mainWhite, in: RoundedRectangle(cornerRadius: PPTokens.Radius.medium))
            }
            .buttonStyle(.plain)

            Button { onApply(draft) } label: {
                Text("\(draft.count)개 적용")
                    .font(.custom(PPTokens.FontWeight.bold.postScriptName, size: PPTokens.FontSize.body2))
                    .foregroundStyle(PPTokens.Role.background)
                    .frame(maxWidth: .infinity)
                    .frame(height: 40)
                    .background(PPTokens.Role.brand, in: RoundedRectangle(cornerRadius: PPTokens.Radius.medium))
            }
            .buttonStyle(.plain)
        }
    }

    private func row(_ title: String, isSelected: Bool, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            HStack(spacing: 0) {
                Text(title)
                    .font(.custom((isSelected ? PPTokens.FontWeight.medium : .regular).postScriptName, size: PPTokens.FontSize.body1))
                    .lineLimit(1)
                Spacer(minLength: 0)
                if isSelected {
                    CheckIcon(size: PPTokens.Spacing.s12)
                }
            }
            .foregroundStyle(isSelected ? PPTokens.Role.brand : PPTokens.Role.textPrimary)
            .padding(.horizontal, PPTokens.Spacing.s12)
            .frame(height: 42)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(isSelected ? .isSelected : [])
    }
}

/// 체크 아이콘(24 × 24 격자). 색은 `foregroundStyle`을 따라요.
private struct CheckIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 24, area.height / 24)
            context.translateBy(x: (area.width - 24 * scale) / 2, y: (area.height - 24 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("2.4 13.6 m 9 21.6 l 21.6 2.4 l") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 3, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}
