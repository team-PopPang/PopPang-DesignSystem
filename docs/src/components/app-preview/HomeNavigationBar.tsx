// HomeNavigationBar 미리보기(6차 R5). iOS HomeNavigationBar.swift:11-84.
import { SfSymbol, vars } from './shared';
import './HomeNavigationBar.css';

export function HomeNavigationBar({ admin = false }: { admin?: boolean }) {
  return (
    <div className="pp-app-home-navigation-bar" style={vars('home-navigation-bar')}>
      <span className="pp-app-home-navigation-bar__title">POP PANG</span>
      <span className="pp-app-home-navigation-bar__spacer" />
      <button type="button" className="pp-app-button pp-app-home-navigation-bar__button" aria-label="검색">
        <span className="pp-app-home-navigation-bar__search" />
      </button>
      <button type="button" className="pp-app-button pp-app-home-navigation-bar__button" aria-label="알림">
        <span className="pp-app-home-navigation-bar__alert" />
      </button>
      <button type="button" className="pp-app-button pp-app-home-navigation-bar__button" aria-label="제보">
        <SfSymbol name="square.and.pencil" className="pp-app-home-navigation-bar__report" />
      </button>
      {admin && (
        <button type="button" className="pp-app-button pp-app-home-navigation-bar__button" aria-label="제보 관리">
          <SfSymbol name="tray.full" className="pp-app-home-navigation-bar__manage" />
        </button>
      )}
    </div>
  );
}
