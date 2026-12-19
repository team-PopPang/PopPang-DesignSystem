import PopPangDesign
import SwiftUI

/// Poppang Design HomeComingHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/home-coming-header.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 오픈 예정 팝업 줄의 머리예요. 오른쪽 화살표를 누르면 전체를 보러 가요.
public struct PopPangHomeComingHeader: View {
    private let onMore: () -> Void

    public init(onMore: @escaping () -> Void) {
        self.onMore = onMore
    }

    public var body: some View {
        HStack {
            VStack(alignment: .leading, spacing: 3) {
                Text("COMING SOON")
                    .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.caption1))
                    .foregroundStyle(PPTokens.Palette.mainOrange)
                Text("오픈 예정 팝업")
                    .font(.custom(PPTokens.FontWeight.bold.postScriptName, size: PPTokens.FontSize.body1))
                    .foregroundStyle(PPTokens.Palette.mainBlack)
            }
            Spacer()
            Button(action: onMore) {
                MoreIcon(size: 16)
                    .foregroundStyle(PPTokens.Palette.mainGray2)
                    .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel("오픈 예정 팝업 더보기")
        }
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
