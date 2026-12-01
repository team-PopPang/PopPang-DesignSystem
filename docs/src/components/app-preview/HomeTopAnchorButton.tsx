// HomeTopAnchorButton 미리보기(6차 R8). iOS HomeTopAnchorButton.swift:11-39. 보임 · 숨김 페이드는 그리지 않아요.
import { vars } from './shared';
import './HomeTopAnchorButton.css';

export function HomeTopAnchorButton() {
  return (
    <button type="button" className="pp-app-home-top-anchor-button pp-app-button" style={vars('home-top-anchor-button')} aria-label="위로 가기">
      <span className="pp-app-home-top-anchor-button__icon" />
    </button>
  );
}
