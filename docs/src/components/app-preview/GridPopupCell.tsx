// GridPopupCell 미리보기(6차 R11). iOS GridPopupCell.swift:71-131. 화면 폭 390 기준 폭이에요(Q8).
// 찜 켬은 selected 값으로 그리고 aria-pressed로 알려요. 정적 미리보기라 눌러도 바뀌지 않아요(D-16).
import { vars } from './shared';
import { period, shortAddress } from './format';
import { PopupArt, type PopupArtName } from './PopupArt';
import './GridPopupCell.css';

export function GridPopupCell({
  name = '더현대 패션 쇼룸',
  address = '서울 영등포구 여의도동',
  startDate = '2025-12-01',
  endDate = '2025-12-31',
  favorited = false,
  art = 'fashion',
}: {
  name?: string;
  address?: string;
  startDate?: string;
  endDate?: string;
  favorited?: boolean;
  art?: PopupArtName;
}) {
  return (
    <div className="pp-app-grid-popup-cell" style={vars('grid-popup-cell', favorited ? { state: 'selected' } : undefined)}>
      <div className="pp-app-grid-popup-cell__image">
        <PopupArt name={art} />
        <button type="button" className="pp-app-button pp-app-grid-popup-cell__favorite" aria-label="찜" aria-pressed={favorited}>
          <span className={`pp-app-grid-popup-cell__heart${favorited ? ' pp-app-grid-popup-cell__heart--on' : ''}`} />
        </button>
      </div>
      <span className="pp-app-grid-popup-cell__address">{shortAddress(address)}</span>
      <span className="pp-app-grid-popup-cell__name">{name}</span>
      <span className="pp-app-grid-popup-cell__period">{period(startDate, endDate)}</span>
    </div>
  );
}
