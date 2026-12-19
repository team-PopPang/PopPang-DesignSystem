// 앱 컴포넌트 미리보기 값(6차 R4, D-6 · D-9 · D-10): components.json 해석값을 --pp-app-* CSS 변수로 바꿔요.
import { describe, it, expect } from 'vitest';
import { appVars, appComponentIds } from '../lib/app-preview';

describe('app-preview-lib', () => {
  it('앱 세트만 있는 컴포넌트(홈 화면 10개 · 공용 8개)를 골라요', () => {
    expect(appComponentIds()).toEqual([
      'best-popup-cell',
      'coming-popup-cell',
      'grid-popup-cell',
      'home-best-header',
      'home-coming-header',
      'home-filter-header',
      'home-navigation-bar',
      'home-top-anchor-button',
      'navigation-bar',
      'region-button',
      'search-field',
      'segmented-control',
      'select-sheet',
      'skeleton',
      'sort-button',
      'tab-bar',
      'tag',
      'text-field',
    ]);
  });

  it('치수 · 색은 푼 값 그대로 --pp-app-<슬롯>-<속성>으로 내요', () => {
    const v = appVars('grid-popup-cell');
    expect(v['--pp-app-favorite-size']).toBe('25px');
    expect(v['--pp-app-image-height']).toBe('217px');
    expect(v['--pp-app-favorite-color']).toBe('#FFFFFF');
    expect(v['--pp-app-name-max-lines']).toBe('1');
  });

  it('슬롯 이름도 kebab-case로 바꿔요(searchIcon → search-icon)', () => {
    expect(appVars('home-navigation-bar')['--pp-app-search-icon-size']).toBe('25px');
    expect(appVars('best-popup-cell')['--pp-app-address-icon-size']).toBe('15px');
    expect(appVars('home-filter-header')['--pp-app-region-button-margin-start']).toBe('-10px');
  });

  it('굵기는 파일 번호 × 100이에요', () => {
    expect(appVars('home-navigation-bar')['--pp-app-title-font-weight']).toBe('900');
    expect(appVars('best-popup-cell')['--pp-app-title-font-weight']).toBe('600');
  });

  it('줄 높이는 ppStyleFont 1.551, 지정 없는 글자 1.151이에요', () => {
    expect(appVars('home-navigation-bar')['--pp-app-title-line-height']).toBe('1.551');
    expect(appVars('home-best-header')['--pp-app-nickname-line-height']).toBe('1.151');
  });

  it('자간은 비율이면 em, 고정이면 px 그대로예요', () => {
    expect(appVars('home-filter-header')['--pp-app-region-letter-spacing']).toBe('0.02em');
    expect(appVars('grid-popup-cell')['--pp-app-period-letter-spacing']).toBe('-1px');
  });

  it('그림자는 x · y · blur · 색(불투명도)을 하나로 합쳐요', () => {
    const grid = appVars('grid-popup-cell');
    expect(grid['--pp-app-favorite-shadow']).toBe('0px 1px 3px rgba(51, 51, 51, 0.25)');
    expect(grid['--pp-app-favorite-shadow-color']).toBeUndefined();
    expect(appVars('coming-popup-cell')['--pp-app-root-shadow']).toBe('0px 0px 13px rgba(204, 204, 204, 0.2)');
  });

  it('그라데이션 덮개는 위치 · 불투명도를 linear-gradient 하나로 합쳐요', () => {
    expect(appVars('best-popup-cell')['--pp-app-overlay-gradient']).toBe(
      'linear-gradient(to bottom, rgba(51, 51, 51, 0) 0%, rgba(51, 51, 51, 0.5) 52%, rgba(51, 51, 51, 1) 83%)',
    );
  });

  it('selected 상태를 고르면 그 값으로 덮고, pressed 값은 -pressed 변수로 내요', () => {
    expect(appVars('grid-popup-cell', { state: 'selected' })['--pp-app-favorite-color']).toBe('#FF7A00');
    const nav = appVars('home-navigation-bar');
    expect(nav['--pp-app-button-scale-pressed']).toBe('0.95');
    expect(nav['--pp-app-button-opacity-pressed']).toBe('0.85');
    expect(nav['--pp-app-button-duration-pressed']).toBe('100ms');
  });

  it('없는 id는 오류예요', () => {
    expect(() => appVars('nothing')).toThrow(/nothing/);
  });
});
