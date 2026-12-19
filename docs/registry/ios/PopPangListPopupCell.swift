import PopPangDesign
import SwiftUI

/// Poppang Design ListPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/list-popup-cell.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 세로 목록의 팝업 카드예요. 찜 상태는 부르는 쪽이 가져요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요.
public struct PopPangListPopupCell<PopupImage: View>: View {
    private let name: String
    private let address: String
    private let startDate: Date
    private let endDate: Date
    private let viewCount: Int
    private let favoriteCount: Int
    private let isFavorited: Bool
    private let onFavorite: () -> Void
    private let image: PopupImage

    public init(
        name: String,
        address: String,
        startDate: Date,
        endDate: Date,
        viewCount: Int,
        favoriteCount: Int,
        isFavorited: Bool,
        onFavorite: @escaping () -> Void,
        @ViewBuilder image: () -> PopupImage
    ) {
        self.name = name
        self.address = address
        self.startDate = startDate
        self.endDate = endDate
        self.viewCount = viewCount
        self.favoriteCount = favoriteCount
        self.isFavorited = isFavorited
        self.onFavorite = onFavorite
        self.image = image()
    }

    public var body: some View {
        HStack(alignment: .top, spacing: 0) {
            PPTokens.Palette.mainGray3
                .frame(width: 106, height: 133)
                .overlay { image }
                .clipped()

            VStack(alignment: .leading, spacing: 0) {
                Text(shortAddress)
                    .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.body4))
                    .foregroundStyle(PPTokens.Role.textPrimary)

                Text(name)
                    .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body2))
                    .foregroundStyle(PPTokens.Role.textPrimary)
                    .lineLimit(1)
                    .padding(.top, PPTokens.Spacing.s5)

                Text("\(Self.short(startDate)) - \(Self.short(endDate))")
                    .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.body4))
                    .tracking(-1)
                    .foregroundStyle(PPTokens.Role.textSecondary)
                    .padding(.vertical, PPTokens.FontSize.body4 * (PPTokens.lineHeightRatio - 1) / 2)
                    .padding(.top, PPTokens.Spacing.s5)

                Spacer(minLength: 0)
                stats
            }
            .padding(.leading, 18)
            .padding(.vertical, PPTokens.Spacing.s10)
        }
        .frame(height: 133)
        .contentShape(Rectangle())
    }

    private var stats: some View {
        HStack(spacing: PPTokens.Spacing.s5) {
            Spacer(minLength: 0)

            HStack(spacing: PPTokens.Spacing.s5) {
                ViewCountIcon(size: PPTokens.Spacing.s12).foregroundStyle(PPTokens.Role.textSecondary)
                count(viewCount).foregroundStyle(PPTokens.Role.textStrong)
            }
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("조회 \(viewCount)")

            Button(action: onFavorite) {
                HStack(spacing: PPTokens.Spacing.s5) {
                    FavoriteCountIcon(size: PPTokens.Spacing.s12)
                    count(favoriteCount)
                }
                .foregroundStyle(isFavorited ? PPTokens.Role.brand : PPTokens.Role.textSecondary)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel("찜 \(favoriteCount)")
            .accessibilityAddTraits(isFavorited ? .isSelected : [])
        }
    }

    private func count(_ value: Int) -> some View {
        Text(verbatim: "\(value)")
            .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.caption3))
            .tracking(PPTokens.FontSize.caption3 * PPTokens.letterSpacingRatio)
            .padding(.vertical, PPTokens.FontSize.caption3 * (PPTokens.lineHeightRatio - 1) / 2)
    }

    /// `25.12.01` 모양이에요.
    private static func short(_ date: Date) -> String {
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "ko_KR")
        formatter.dateFormat = "yy.MM.dd"
        return formatter.string(from: date)
    }

    /// 공백으로 나눈 앞 두 낱말이에요.
    private var shortAddress: String {
        address.split(separator: " ").prefix(2).joined(separator: " ")
    }
}

/// 조회 수 아이콘(45 × 33 격자). 색은 `foregroundStyle`을 따라요.
private struct ViewCountIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 45, area.height / 33)
            context.translateBy(x: (area.width - 45 * scale) / 2, y: (area.height - 33 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("1.6 16.5 m 1.6 12.2 10.4 1.4 22.5 1.4 c 34.6 1.4 43.4 12.2 43.4 16.5 c 43.4 20.8 34.6 31.6 22.5 31.6 c 10.4 31.6 1.6 20.8 1.6 16.5 c h") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 3, lineCap: .round, lineJoin: .round))
            context.stroke(Path("22.5 8.2 m 27 8.2 30.6 11.8 30.6 16.3 c 30.6 20.8 27 24.4 22.5 24.4 c 18 24.4 14.4 20.8 14.4 16.3 c 14.4 11.8 18 8.2 22.5 8.2 c h") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 3, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}

/// 찜 수 아이콘(40 × 37 격자). 색은 `foregroundStyle`을 따라요.
private struct FavoriteCountIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 40, area.height / 37)
            context.translateBy(x: (area.width - 40 * scale) / 2, y: (area.height - 37 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.fill(Path("20 5.2 m 17.4 1.6 13.8 -0.2 10.4 0.1 c 4.6 0.4 0 5 0 11.4 c 0 15.6 1.8 18.6 4.6 21.6 c 9.4 26.6 14.6 31.4 20 36.8 c 25.4 31.4 30.6 26.6 35.4 21.6 c 38.2 18.6 40 15.6 40 11.4 c 40 5 35.4 0.4 29.6 0.1 c 26.2 -0.2 22.6 1.6 20 5.2 c h") ?? Path(), with: .foreground)
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}
