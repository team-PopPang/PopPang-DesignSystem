import PopPangDesign
import SwiftUI

/// Poppang Design PopupPreviewCard(앱 세트). 값은 PopPang-DesignSystem `components/app/popup-preview-card.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 찜 상태는 부르는 쪽이 가져요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요. 직접 코딩할 때는 Badge 파일도 함께 복사해요.
public struct PopPangPopupPreviewCard<PopupImage: View>: View {
    private let name: String
    private let category: String?
    private let region: String
    private let startDate: Date
    private let endDate: Date
    private let isFavorited: Bool
    private let onFavorite: () -> Void
    private let onDetail: () -> Void
    private let onClose: () -> Void
    private let image: PopupImage

    public init(
        name: String,
        category: String? = nil,
        region: String,
        startDate: Date,
        endDate: Date,
        isFavorited: Bool,
        onFavorite: @escaping () -> Void,
        onDetail: @escaping () -> Void,
        onClose: @escaping () -> Void,
        @ViewBuilder image: () -> PopupImage
    ) {
        self.name = name
        self.category = category
        self.region = region
        self.startDate = startDate
        self.endDate = endDate
        self.isFavorited = isFavorited
        self.onFavorite = onFavorite
        self.onDetail = onDetail
        self.onClose = onClose
        self.image = image()
    }

    public var body: some View {
        VStack(spacing: 14) {
            summary
            footer
        }
        .padding(16)
        .background {
            RoundedRectangle(cornerRadius: 18)
                .fill(PPTokens.Role.background)
                .shadow(color: PPTokens.Role.textStrong.opacity(0.12), radius: 28 / 2, y: PPTokens.Spacing.s4)
        }
    }

    private var summary: some View {
        HStack(alignment: .top, spacing: 14) {
            PPTokens.Palette.mainGray3
                .frame(width: 72, height: 92)
                .overlay { image }
                .clipShape(RoundedRectangle(cornerRadius: PPTokens.Spacing.s8))

            VStack(alignment: .leading, spacing: PPTokens.Spacing.s8) {
                HStack(spacing: PPTokens.Spacing.s4) {
                    if let category {
                        PopPangBadge(category)
                    }
                    PopPangBadge(region, tone: .neutral)
                }

                Text(name)
                    .font(.custom(PPTokens.FontWeight.extraBold.postScriptName, size: 16))
                    .foregroundStyle(PPTokens.Role.textPrimary)
                    .lineLimit(2)

                Spacer(minLength: 0)

                Text("\(Self.short(startDate)) ~ \(Self.short(endDate))")
                    .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.body3))
                    .foregroundStyle(PPTokens.Role.textSecondary)
                    .lineLimit(1)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .frame(height: 92)

            Button(action: onClose) {
                CloseIcon(size: PPTokens.Spacing.s12)
                    .foregroundStyle(PPTokens.Role.textSecondary)
                    .frame(width: PPTokens.Spacing.s24, height: PPTokens.Spacing.s24)
                    .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel("닫기")
        }
    }

    private var footer: some View {
        HStack(spacing: PPTokens.Spacing.s8) {
            Button(action: onFavorite) {
                Group {
                    if isFavorited {
                        HeartFillIcon(size: PPTokens.Spacing.s20)
                    } else {
                        HeartIcon(size: PPTokens.Spacing.s20)
                    }
                }
                .foregroundStyle(isFavorited ? PPTokens.Role.brand : PPTokens.Role.textPrimary)
                .frame(width: 43, height: 43)
                .background {
                    RoundedRectangle(cornerRadius: PPTokens.Radius.medium)
                        .strokeBorder(isFavorited ? PPTokens.Role.brand : PPTokens.Role.divider, lineWidth: 1)
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel("찜하기")
            .accessibilityAddTraits(isFavorited ? .isSelected : [])

            Button(action: onDetail) {
                Text("상세보기")
                    .font(.custom(PPTokens.FontWeight.bold.postScriptName, size: PPTokens.FontSize.body1))
                    .foregroundStyle(PPTokens.Role.background)
                    .frame(maxWidth: .infinity)
                    .frame(height: 43)
                    .background(PPTokens.Role.brand, in: RoundedRectangle(cornerRadius: PPTokens.Radius.medium))
            }
            .buttonStyle(.plain)
        }
    }

    /// `26.10.22` 모양이에요.
    private static func short(_ date: Date) -> String {
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "ko_KR")
        formatter.dateFormat = "yy.MM.dd"
        return formatter.string(from: date)
    }
}

/// 닫기 아이콘(24 × 24 격자). 색은 `foregroundStyle`을 따라요.
private struct CloseIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 24, area.height / 24)
            context.translateBy(x: (area.width - 24 * scale) / 2, y: (area.height - 24 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("2 2 m 22 22 l 22 2 m 2 22 l") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 2.8, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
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
