// 접근성 쪽의 표를 토큰과 컴포넌트 스펙에서 계산해요. 값이 바뀌면 표도 바뀌어요.
import { getComponent, specRows, type ComponentSet } from './components';
import { displayValue, getToken } from './tokens';

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};

/** 두 색(#RRGGBB)의 명암비(WCAG 2.2). 1에서 21 사이예요. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

/** 본문 글자 4.5, 큰 글자와 아이콘 3. 반올림해서 기준을 넘기지 않게 원래 값으로 견줘요. */
export type ContrastLevel = 'text' | 'large' | 'low';
export const contrastLevel = (ratio: number): ContrastLevel => (ratio >= 4.5 ? 'text' : ratio >= 3 ? 'large' : 'low');

interface PairSource {
  set: ComponentSet;
  fg: string;
  bg: string;
  /** 이 짝을 쓰는 컴포넌트 id. */
  used: string[];
}

const role = (name: string) => `$color.role.${name}`;
const palette = (name: string) => `$color.palette.${name}`;

export const COLOR_PAIRS: PairSource[] = [
  { set: 'app', fg: role('text-primary'), bg: role('background'), used: ['chip', 'dialog', 'select-sheet'] },
  { set: 'app', fg: role('text-secondary'), bg: role('background'), used: ['popup-preview-card', 'tab-bar'] },
  { set: 'app', fg: role('text-tertiary'), bg: role('background'), used: ['text-field', 'calendar'] },
  { set: 'app', fg: palette('main-gray3'), bg: role('background'), used: ['segmented-control'] },
  { set: 'app', fg: role('brand'), bg: role('background'), used: ['button', 'dropdown-menu', 'calendar'] },
  { set: 'app', fg: role('brand'), bg: role('brand-subtle'), used: ['chip', 'filter-chip', 'tag', 'badge'] },
  { set: 'app', fg: role('text-on-brand'), bg: role('brand'), used: ['button', 'bottom-action-bar', 'calendar'] },
  { set: 'app', fg: role('background'), bg: role('brand'), used: ['empty-state', 'dropdown-menu', 'popup-preview-card'] },
  { set: 'app', fg: role('text-tertiary'), bg: palette('main-white'), used: ['badge'] },
  { set: 'app', fg: palette('main-white'), bg: palette('main-black'), used: ['dialog'] },
  { set: 'app', fg: palette('main-white'), bg: role('error'), used: ['dialog'] },
  { set: 'app', fg: role('text-primary'), bg: palette('main-white'), used: ['toast', 'dialog'] },
  { set: 'web', fg: role('surface'), bg: role('brand-strong'), used: ['button'] },
  { set: 'web', fg: role('brand-strong'), bg: role('surface'), used: ['button'] },
  { set: 'web', fg: role('text-muted'), bg: role('surface'), used: ['chip'] },
  { set: 'web', fg: role('brand-strong'), bg: role('surface-muted'), used: ['chip'] },
];

export interface ColorPair extends PairSource {
  fgHex: string;
  bgHex: string;
  ratio: number;
  level: ContrastLevel;
}

const hex = (set: ComponentSet, id: string) => {
  const token = getToken(set, id);
  if (!token) throw new Error(`accessibility: ${set} 세트에 ${id} 토큰이 없어요.`);
  return displayValue(token);
};

/** 명암비가 낮은 짝부터. */
export function colorPairs(set: ComponentSet): ColorPair[] {
  return COLOR_PAIRS.filter((p) => p.set === set)
    .map((p) => {
      const [fgHex, bgHex] = [hex(set, p.fg), hex(set, p.bg)];
      const ratio = contrast(fgHex, bgHex);
      return { ...p, fgHex, bgHex, ratio, level: contrastLevel(ratio) };
    })
    .sort((a, b) => a.ratio - b.ratio);
}

interface TapSource {
  id: string;
  part: string;
  definition?: string;
  /** 짧은 쪽 길이를 이루는 스펙 값. 여백은 양쪽이라 두 번 적어요. */
  sum: string[];
}

// 글자 높이로 크기가 정해지는 것(RegionButton · SortButton · SegmentedControl 등)은 넣지 않았어요.
const TAP_SOURCES: TapSource[] = [
  { id: 'select-sheet', part: '닫기', sum: ['closeIcon.size'] },
  { id: 'select-sheet', part: '고르는 줄', sum: ['option.height'] },
  { id: 'calendar', part: '달 넘기기', sum: ['arrowIcon.size'] },
  { id: 'calendar', part: '날짜', sum: ['cell.height'] },
  { id: 'info-list', part: '복사', sum: ['copyButton.size'] },
  { id: 'popup-preview-card', part: '닫기', sum: ['close.size'] },
  { id: 'popup-preview-card', part: '찜 · 자세히 보기', sum: ['action.height'] },
  { id: 'step-header', part: '뒤로 가기', sum: ['back.width'] },
  { id: 'filter-chip', part: '칩', sum: ['root.height'] },
  { id: 'switch', part: '스위치', sum: ['root.height'] },
  { id: 'navigation-bar', part: '뒤로 가기', sum: ['backButton.width'] },
  { id: 'button', part: '작은 크기', definition: 'size=small', sum: ['root.minHeight'] },
  { id: 'button', part: '중간 크기', definition: 'size=medium', sum: ['root.minHeight'] },
  { id: 'button', part: '큰 크기', definition: 'size=large', sum: ['root.minHeight'] },
  { id: 'keyword-chip', part: '지우기', sum: ['removeIcon.size', 'removeButton.padding', 'removeButton.padding'] },
  { id: 'floating-button', part: '글자 버튼', definition: 'layout=label', sum: ['root.height'] },
  { id: 'floating-button', part: '아이콘 버튼', definition: 'layout=icon', sum: ['root.size'] },
  { id: 'chip', part: '칩', sum: ['root.minHeight'] },
  { id: 'icon-button', part: '버튼', sum: ['icon.size', 'root.padding', 'root.padding'] },
  { id: 'bottom-action-bar', part: '주요 동작', sum: ['action.height'] },
  { id: 'empty-state', part: '버튼', sum: ['action.height'] },
  { id: 'dropdown-menu', part: '적용 · 초기화', sum: ['apply.height'] },
  { id: 'dropdown-menu', part: '고르는 줄', sum: ['option.height'] },
  { id: 'search-field', part: '입력창', sum: ['root.height'] },
  { id: 'text-field', part: '입력창', sum: ['root.height'] },
  { id: 'tab-bar', part: '탭', sum: ['root.height'] },
  { id: 'home-top-anchor-button', part: '버튼', sum: ['root.size'] },
  { id: 'dialog', part: '버튼', sum: ['confirm.height'] },
];

export interface TapArea {
  id: string;
  name: string;
  part: string;
  size: number;
}

/** 누르는 영역의 짧은 쪽 길이(앱 세트). 작은 것부터. */
export function tapAreas(): TapArea[] {
  return TAP_SOURCES.map(({ id, part, definition = 'base', sum }) => {
    const rows = specRows(id, 'app').filter((r) => r.definition === definition && r.state === 'enabled');
    const size = sum.reduce((total, property) => {
      const value = parseFloat(rows.find((r) => r.property === property)?.value ?? '');
      if (Number.isNaN(value)) throw new Error(`accessibility: ${id} 스펙에 ${definition} ${property} 값이 없어요.`);
      return total + value;
    }, 0);
    return { id, name: getComponent(id)!.name, part, size };
  }).sort((a, b) => a.size - b.size);
}
