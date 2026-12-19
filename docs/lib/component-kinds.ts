// 컴포넌트 종류별 묶음(6차 D-23). 사이드바(meta.json)와 전체 보기(갤러리) 쪽이 이 순서를 같이 써요.
// 출처(iOS 홈 화면 등)가 아니라 컴포넌트 종류로 묶어요. 새 컴포넌트를 더하면 여기에 id를 넣어요.
export interface ComponentKind {
  key: string;
  title: string;
  ids: string[];
}

export const COMPONENT_KINDS: ComponentKind[] = [
  { key: 'button', title: '버튼 · 칩', ids: ['button', 'chip', 'region-button', 'sort-button', 'home-top-anchor-button'] },
  { key: 'card', title: '카드', ids: ['best-popup-cell', 'coming-popup-cell', 'grid-popup-cell'] },
  { key: 'header', title: '헤더', ids: ['home-best-header', 'home-coming-header', 'home-filter-header'] },
  { key: 'navigation', title: '내비게이션', ids: ['tab-bar', 'navigation-bar', 'segmented-control', 'home-navigation-bar'] },
  { key: 'input', title: '입력', ids: ['search-field', 'text-field'] },
  { key: 'sheet', title: '시트', ids: ['select-sheet'] },
  { key: 'display', title: '표시', ids: ['tag', 'skeleton'] },
];
