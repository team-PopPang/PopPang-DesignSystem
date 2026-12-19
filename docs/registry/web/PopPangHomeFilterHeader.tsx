import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';
import { PopPangRegionButton } from './PopPangRegionButton';
import { PopPangSortButton } from './PopPangSortButton';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design HomeFilterHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/home-filter-header.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 필터 결과의 머리예요. 지역이 없으면 "전체"를 보이고, 구가 "전체"면 보이지 않아요. 직접 코딩할 때는 RegionButton · SortButton 파일도 함께 복사해요.
 */
export function PopPangHomeFilterHeader({
  region = '전체',
  district = '전체',
  sort,
  onRegion,
  onSort,
}: {
  region?: string;
  district?: string;
  sort: string;
  onRegion: () => void;
  onSort: () => void;
}) {
  const names = district === '전체' ? [region] : [region, district];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: ppTokens.spacing.s8, width: '100%' }}>
      {names.map((name) => (
        <span
          key={name}
          style={{
            color: ppTokens.palette.mainBlack,
            fontFamily,
            fontSize: ppTokens.fontSize.title3,
            fontWeight: 500,
            lineHeight: 1.551,
            letterSpacing: `${ppTokens.letterSpacingRatio}em`,
            whiteSpace: 'nowrap',
          }}
        >
          {name}
        </span>
      ))}
      <span style={{ marginLeft: 'auto' }}>
        <PopPangRegionButton onClick={onRegion} />
      </span>
      <PopPangSortButton label={sort} onClick={onSort} />
    </div>
  );
}
