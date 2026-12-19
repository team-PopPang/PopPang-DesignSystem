import PopPangDesign
import SwiftUI

/// Poppang Design GridPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/grid-popup-cell.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 필터 결과의 팝업 카드예요. 두 줄 격자의 칸 폭을 꽉 채워요. 찜 상태는 부르는 쪽이 가져요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요.
public struct PopPangGridPopupCell<PopupImage: View>: View {
    private let name: String
    private let address: String
    private let startDate: Date
    private let endDate: Date
    private let isFavorited: Bool
    private let onFavorite: () -> Void
    private let image: PopupImage

    public init(
        name: String,
        address: String,
        startDate: Date,
        endDate: Date,
        isFavorited: Bool,
        onFavorite: @escaping () -> Void,
        @ViewBuilder image: () -> PopupImage
    ) {
        self.name = name
        self.address = address
        self.startDate = startDate
        self.endDate = endDate
        self.isFavorited = isFavorited
        self.onFavorite = onFavorite
        self.image = image()
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            PPTokens.Palette.mainGray4
                .frame(height: 217)
                .overlay { image }
                .clipped()
                .overlay(alignment: .topTrailing) { favoriteButton }

            Text(shortAddress)
                .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.body4))
                .foregroundStyle(PPTokens.Palette.mainBlack)
                .padding(.top, PPTokens.Spacing.s10)

            Text(name)
                .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body2))
                .foregroundStyle(PPTokens.Palette.mainBlack)
                .lineLimit(1)
                .padding(.top, PPTokens.Spacing.s5)

            Text("\(Self.short(startDate)) - \(Self.short(endDate))")
                .font(.custom(PPTokens.FontWeight.regular.postScriptName, size: PPTokens.FontSize.body4))
                .tracking(-1)
                .foregroundStyle(PPTokens.Palette.mainGray)
                .padding(.vertical, PPTokens.FontSize.body4 * (PPTokens.lineHeightRatio - 1) / 2)
                .padding(.top, PPTokens.Spacing.s5)
        }
        .contentShape(Rectangle())
    }

    private var favoriteButton: some View {
        Button(action: onFavorite) {
            Group {
                if isFavorited {
                    HeartFillIcon(size: 25).foregroundStyle(PPTokens.Palette.mainOrange)
                } else {
                    HeartIcon(size: 25).foregroundStyle(PPTokens.Palette.subWhite)
                }
            }
            .padding(PPTokens.Spacing.s10)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .shadow(color: PPTokens.Palette.mainBlack.opacity(0.25), radius: 3 / 2, y: 1)
        .accessibilityLabel("찜")
        .accessibilityAddTraits(isFavorited ? .isSelected : [])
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
