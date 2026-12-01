// RegionButton 미리보기(6차 R7). iOS DSKit RegionButton.swift:12-37. 글자 예는 iOS 홈과 같은 "지역"이에요.
// 누르면 시트를 여는 버튼이지만 문서에는 시트가 없어요(D-16).
import { SfSymbol, vars } from './shared';
import './RegionButton.css';

export function RegionButton({ label = '지역' }: { label?: string }) {
  return (
    <button type="button" className="pp-app-region-button pp-app-button" style={vars('region-button')}>
      <span className="pp-app-region-button__label">{label}</span>
      <SfSymbol name="chevron.down" className="pp-app-region-button__icon" />
    </button>
  );
}
