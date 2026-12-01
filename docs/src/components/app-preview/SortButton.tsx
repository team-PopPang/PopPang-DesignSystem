// SortButton 미리보기(6차 R7). iOS DSKit SortButton.swift:17-43. 글자는 고른 정렬이고 기본은 최신순이에요(SortButton.swift:51-61).
// 누르면 시트를 여는 버튼이지만 문서에는 시트가 없어요(D-16).
import { SfSymbol, vars } from './shared';
import './SortButton.css';

export function SortButton({ label = '최신순' }: { label?: string }) {
  return (
    <button type="button" className="pp-app-sort-button pp-app-button" style={vars('sort-button')}>
      <span className="pp-app-sort-button__label">{label}</span>
      <SfSymbol name="chevron.down" className="pp-app-sort-button__icon" />
    </button>
  );
}
