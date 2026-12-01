// BestPopupCell 미리보기(6차 R9). iOS BestPopupCell.swift:13-64. 팝업 이미지는 자리표시 색으로 칠해요(Q5).
import { vars } from './shared';
import { shortAddress } from './format';
import './BestPopupCell.css';

export function BestPopupCell({ name = '성수 라이프스타일 팝업', address = '서울 성동구 성수동' }: { name?: string; address?: string }) {
  return (
    <div className="pp-app-best-popup-cell" style={vars('best-popup-cell')}>
      <span className="pp-app-best-popup-cell__image" aria-hidden="true" />
      <span className="pp-app-best-popup-cell__overlay" aria-hidden="true" />
      <div className="pp-app-best-popup-cell__content">
        <span className="pp-app-best-popup-cell__title">{name}</span>
        <span className="pp-app-best-popup-cell__address">
          <span className="pp-app-best-popup-cell__address-icon" aria-hidden="true" />
          {shortAddress(address)}
        </span>
      </div>
    </div>
  );
}
