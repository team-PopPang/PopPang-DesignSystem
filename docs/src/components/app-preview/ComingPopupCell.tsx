// ComingPopupCell 미리보기(6차 R10). iOS ComingPopupCell.swift:14-82. 팝업 이미지는 자리표시 색으로 칠해요(Q5).
import { vars } from './shared';
import { dDay, shortAddress } from './format';
import './ComingPopupCell.css';

export function ComingPopupCell({
  name = '홍대 디저트 마켓',
  address = '서울 마포구 서교동',
  startDate = '2026-12-04',
  today = '2026-12-01',
}: {
  name?: string;
  address?: string;
  startDate?: string;
  today?: string;
}) {
  return (
    <div className="pp-app-coming-popup-cell" style={vars('coming-popup-cell')}>
      <span className="pp-app-coming-popup-cell__image" aria-hidden="true" />
      <div className="pp-app-coming-popup-cell__content">
        <span className="pp-app-coming-popup-cell__dday">{dDay(startDate, today)}</span>
        <span className="pp-app-coming-popup-cell__name">{name}</span>
        <span className="pp-app-coming-popup-cell__spacer" />
        <span className="pp-app-coming-popup-cell__address">{shortAddress(address)}</span>
      </div>
    </div>
  );
}
