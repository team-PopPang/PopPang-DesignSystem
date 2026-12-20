// 홈 화면 컴포넌트 id(6차). 값은 PopPang-iOS 홈 화면에서 왔어요. 테스트가 같은 목록을 써요.
export const HOME = [
  'best-popup-cell',
  'coming-popup-cell',
  'grid-popup-cell',
  'home-best-header',
  'home-coming-header',
  'home-filter-header',
  'home-navigation-bar',
  'home-top-anchor-button',
  'region-button',
  'sort-button',
];

// 8차 공용 컴포넌트 id(iOS DSKit 공용 UI). 값은 DSKit에서 왔어요.
export const SHARED = ['navigation-bar', 'search-field', 'segmented-control', 'select-sheet', 'skeleton', 'tab-bar', 'tag', 'text-field'];

// 10차 공용 컴포넌트 id(iOS 화면 파일과 DSKit에서 뽑은 부품).
export const SCREEN = ['calendar', 'empty-state', 'icon-button', 'keyword-chip', 'list-item', 'list-popup-cell', 'page-indicator', 'progress-bar', 'switch', 'toast'];

// 11차 공용 컴포넌트 id(iOS 지도 · 팝업 상세 · 회원가입 화면과 DSKit에서 뽑은 부품).
export const DETAIL = ['badge', 'bottom-action-bar', 'dialog', 'dropdown-menu', 'filter-chip', 'floating-button', 'info-list', 'popup-preview-card', 'related-popup-cell', 'step-header'];

// 앱 세트 값 하나로 iOS · Android · React Native · 웹을 모두 그리는 컴포넌트(9차).
export const FOUR = [...HOME, ...SHARED, ...SCREEN, ...DETAIL];
export const FOUR_PLATFORMS = ['ios', 'android', 'react-native', 'web'];
