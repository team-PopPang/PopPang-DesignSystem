import PopPangDesign
import SwiftUI

/// Poppang Design HomeFilterHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/home-filter-header.yaml`이에요.
/// 패키지로 쓰기: SPM product `PopPangDesignComponents`를 받고 `import PopPangDesignComponents`. 직접 코딩: 이 파일을 앱에 복사하고 토큰 product `PopPangDesign`만 받아요. 한 앱에 둘을 섞지 않아요.
/// 필터 결과의 머리예요. 지역이 없으면 "전체"를 보이고, 구가 "전체"면 보이지 않아요. 직접 코딩할 때는 RegionButton · SortButton 파일도 함께 복사해요.
public struct PopPangHomeFilterHeader: View {
    private let region: String
    private let district: String
    private let sort: String
    private let onRegion: () -> Void
    private let onSort: () -> Void

    public init(region: String = "전체", district: String = "전체", sort: String, onRegion: @escaping () -> Void, onSort: @escaping () -> Void) {
        self.region = region
        self.district = district
        self.sort = sort
        self.onRegion = onRegion
        self.onSort = onSort
    }

    public var body: some View {
        HStack {
            name(region)
            if district != "전체" {
                name(district)
            }
            Spacer()
            PopPangRegionButton(action: onRegion)
                .padding(.leading, -10)
            PopPangSortButton(sort, action: onSort)
        }
    }

    private func name(_ text: String) -> some View {
        Text(text)
            .font(.custom(PPTokens.FontWeight.medium.postScriptName, size: PPTokens.FontSize.title3))
            .tracking(PPTokens.FontSize.title3 * PPTokens.letterSpacingRatio)
            .padding(.vertical, PPTokens.FontSize.title3 * (PPTokens.lineHeightRatio - 1) / 2)
            .foregroundStyle(PPTokens.Palette.mainBlack)
    }
}
