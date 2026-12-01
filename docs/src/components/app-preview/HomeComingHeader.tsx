// HomeComingHeader 미리보기(6차 R6). iOS HomeComingHeader.swift:12-42.
import { vars } from './shared';
import './HomeComingHeader.css';

export function HomeComingHeader() {
  return (
    <div className="pp-app-home-coming-header" style={vars('home-coming-header')}>
      <div className="pp-app-home-coming-header__text">
        <span className="pp-app-home-coming-header__eyebrow">COMING SOON</span>
        <span className="pp-app-home-coming-header__title">오픈 예정 팝업</span>
      </div>
      <button type="button" className="pp-app-button" aria-label="오픈 예정 팝업 더보기">
        <span className="pp-app-home-coming-header__arrow" />
      </button>
    </div>
  );
}
