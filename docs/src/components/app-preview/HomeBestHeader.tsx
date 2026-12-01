// HomeBestHeader 미리보기(6차 R6). iOS HomeBestHeader.swift:10-26. 닉네임이 없으면 iOS 기본값 "닉네임"이에요.
import { vars } from './shared';
import './HomeBestHeader.css';

export function HomeBestHeader({ nickname = '닉네임' }: { nickname?: string }) {
  return (
    <div className="pp-app-home-best-header" style={vars('home-best-header')}>
      <span className="pp-app-home-best-header__nickname">{nickname}</span>
      <span className="pp-app-home-best-header__title">님을 위한 팝업</span>
    </div>
  );
}
