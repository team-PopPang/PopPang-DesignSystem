import PopPangDesign
import SwiftUI

/// Poppang Design BestPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/best-popup-cell.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 추천 팝업 카드예요. 주소는 앞 두 낱말만 보여요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요.
public struct PopPangBestPopupCell<PopupImage: View>: View {
    private let name: String
    private let address: String
    private let image: PopupImage

    public init(name: String, address: String, @ViewBuilder image: () -> PopupImage) {
        self.name = name
        self.address = address
        self.image = image()
    }

    public var body: some View {
        ZStack(alignment: .bottomLeading) {
            image
                .frame(width: 194, height: 271)
                .background(PPTokens.Palette.mainGray4)
                .clipped()

            LinearGradient(
                stops: [
                    .init(color: PPTokens.Palette.mainBlack.opacity(0), location: 0),
                    .init(color: PPTokens.Palette.mainBlack.opacity(0.5), location: 0.52),
                    .init(color: PPTokens.Palette.mainBlack, location: 0.83),
                ],
                startPoint: .top,
                endPoint: .bottom
            )
            .frame(height: 100)

            VStack(alignment: .leading, spacing: PPTokens.Spacing.s8) {
                Text(name)
                    .font(.custom(PPTokens.FontWeight.bold.postScriptName, size: PPTokens.FontSize.body1))
                    .foregroundStyle(PPTokens.Palette.subWhite)
                    .lineLimit(1)
                HStack(spacing: 2) {
                    AddressIcon(size: 15)
                    Text(shortAddress)
                        .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.body4))
                }
                .foregroundStyle(PPTokens.Palette.mainGray5)
            }
            .padding(11)
        }
        .frame(width: 194, height: 271)
        .contentShape(Rectangle())
    }

    /// 공백으로 나눈 앞 두 낱말이에요.
    private var shortAddress: String {
        address.split(separator: " ").prefix(2).joined(separator: " ")
    }
}

/// 주소 아이콘(40 × 57 격자). 색은 `foregroundStyle`을 따라요.
private struct AddressIcon: View {
    let size: CGFloat

    var body: some View {
        Canvas { context, area in
            let scale = min(area.width / 40, area.height / 57)
            context.translateBy(x: (area.width - 40 * scale) / 2, y: (area.height - 57 * scale) / 2)
            context.scaleBy(x: scale, y: scale)
            context.stroke(Path("20 55.6 m 14.3 50.8 1.4 35.6 1.4 22.2 c 1.4 11.6 9.8 3.5 20 3.5 c 30.2 3.5 38.6 11.6 38.6 22.2 c 38.6 35.6 25.7 50.8 20 55.6 c h") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 2.9, lineCap: .round, lineJoin: .round))
            context.stroke(Path("20 14.5 m 24.7 14.5 28.5 18.8 28.5 24 c 28.5 29.2 24.7 33.5 20 33.5 c 15.3 33.5 11.5 29.2 11.5 24 c 11.5 18.8 15.3 14.5 20 14.5 c h") ?? Path(), with: .foreground, style: StrokeStyle(lineWidth: 2.9, lineCap: .round, lineJoin: .round))
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}
