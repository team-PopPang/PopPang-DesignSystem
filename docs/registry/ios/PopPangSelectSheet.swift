import PopPangDesign
import SwiftUI

/// Poppang Design SelectSheet(앱 세트). 값은 PopPang-DesignSystem `components/app/select-sheet.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 시트 안의 내용이에요. `.sheet { PopPangSelectSheet(...) }`로 올려요. 고르거나 닫기를 누르면 시트를 내려요.
public struct PopPangSelectSheet<Value: Hashable>: View {
    @Environment(\.dismiss) private var dismiss
    private let title: String
    private let options: [(value: Value, label: String)]
    @Binding private var selection: Value

    public init(_ title: String, options: [(value: Value, label: String)], selection: Binding<Value>) {
        self.title = title
        self.options = options
        _selection = selection
    }

    public var body: some View {
        VStack(spacing: 0) {
            HStack(spacing: 0) {
                Text(title)
                    .font(.custom(PPTokens.FontWeight.bold.postScriptName, size: PPTokens.FontSize.title3))
                    .foregroundStyle(PPTokens.Role.textPrimary)
                    .accessibilityAddTraits(.isHeader)
                Spacer()
                Button { dismiss() } label: {
                    Image(systemName: "xmark")
                        .font(.system(size: 17, weight: .bold))
                        .foregroundStyle(PPTokens.Role.textStrong)
                }
                .accessibilityLabel("닫기")
            }

            VStack(spacing: PPTokens.Spacing.s10) {
                ForEach(options, id: \.value) { option in
                    Button {
                        selection = option.value
                        dismiss()
                    } label: {
                        HStack(spacing: PPTokens.Spacing.s15) {
                            radio(isSelected: option.value == selection)
                            Text(option.label)
                                .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.body1))
                                .foregroundStyle(PPTokens.Role.textPrimary)
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .frame(height: 40)
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityAddTraits(option.value == selection ? .isSelected : [])
                }
            }
            .padding(.top, 28)

            Spacer(minLength: 0)
        }
        .padding(.top, 28)
        .padding(.horizontal, 28)
        .presentationDragIndicator(.visible)
        .presentationBackground(PPTokens.Role.background)
    }

    private func radio(isSelected: Bool) -> some View {
        Circle()
            .fill(isSelected ? PPTokens.Role.brand : .clear)
            .strokeBorder(isSelected ? PPTokens.Role.brand : PPTokens.Role.border, lineWidth: 0.75)
            .frame(width: 15, height: 15)
            .overlay {
                Circle()
                    .fill(isSelected ? PPTokens.Role.background : PPTokens.Role.divider)
                    .frame(width: 6.75, height: 6.75)
            }
    }
}
