// HomeFilterHeader 미리보기(6차 R6). iOS HomeFilterHeader.swift:12-39.
// 지역이 없으면 "전체", 구는 "전체"가 아닐 때만 보여요(:19-27).
import { RegionButton } from './RegionButton';
import { SortButton } from './SortButton';
import { vars } from './shared';
import './HomeFilterHeader.css';

export function HomeFilterHeader({ region, district, sort }: { region?: string; district?: string; sort?: string }) {
  return (
    <div className="pp-app-home-filter-header" style={vars('home-filter-header')}>
      <span className="pp-app-home-filter-header__region">{region ?? '전체'}</span>
      {district && district !== '전체' && <span className="pp-app-home-filter-header__region">{district}</span>}
      <span className="pp-app-home-filter-header__spacer" />
      <span className="pp-app-home-filter-header__region-button">
        <RegionButton />
      </span>
      <SortButton label={sort} />
    </div>
  );
}
