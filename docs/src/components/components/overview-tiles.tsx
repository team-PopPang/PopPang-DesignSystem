// 전체 보기 카드의 미리보기(6차 R14, D-25). Seed Design 목록처럼 칸 가운데에 대표 모습 하나를 둬요.
// id마다 하나 있어야 하고, 빠지면 빌드가 멈춰요. scale은 칸(16:9, 넓은 쪽 3열에서 약 315×177)에 들어가게 맞춘 비율이에요.
// Button · Chip은 웹 세트 React 패키지, 나머지는 앱과 같은 모습의 웹 코드(docs/registry/web)예요.
import type { ReactNode } from 'react';
import { Button, Chip } from '@team-poppang/poppang-design-react';
import { PopPangBadge, PopPangPageIndicator, PopPangProgressBar } from '@team-poppang/poppang-design-react/app';
import BestPopupCellPreview from '../../../examples/web/best-popup-cell/preview';
import ComingPopupCellPreview from '../../../examples/web/coming-popup-cell/preview';
import GridPopupCellPreview from '../../../examples/web/grid-popup-cell/preview';
import HomeBestHeaderPreview from '../../../examples/web/home-best-header/preview';
import HomeComingHeaderPreview from '../../../examples/web/home-coming-header/preview';
import HomeFilterHeaderPreview from '../../../examples/web/home-filter-header/preview';
import HomeNavigationBarPreview from '../../../examples/web/home-navigation-bar/preview';
import HomeTopAnchorButtonPreview from '../../../examples/web/home-top-anchor-button/preview';
import RegionButtonPreview from '../../../examples/web/region-button/preview';
import SortButtonPreview from '../../../examples/web/sort-button/preview';
import NavigationBarPreview from '../../../examples/web/navigation-bar/preview';
import SearchFieldPreview from '../../../examples/web/search-field/preview';
import SegmentedControlPreview from '../../../examples/web/segmented-control/preview';
import SelectSheetPreview from '../../../examples/web/select-sheet/preview';
import SkeletonPreview from '../../../examples/web/skeleton/preview';
import TabBarPreview from '../../../examples/web/tab-bar/preview';
import TagPreview from '../../../examples/web/tag/preview';
import TextFieldPreview from '../../../examples/web/text-field/preview';
import CalendarPreview from '../../../examples/web/calendar/preview';
import EmptyStatePreview from '../../../examples/web/empty-state/preview';
import IconButtonPreview from '../../../examples/web/icon-button/preview';
import KeywordChipPreview from '../../../examples/web/keyword-chip/preview';
import ListItemPreview from '../../../examples/web/list-item/preview';
import ListPopupCellPreview from '../../../examples/web/list-popup-cell/preview';
import SwitchPreview from '../../../examples/web/switch/preview';
import ToastPreview from '../../../examples/web/toast/preview';
import BottomActionBarPreview from '../../../examples/web/bottom-action-bar/preview';
import DialogPreview from '../../../examples/web/dialog/preview';
import DropdownMenuPreview from '../../../examples/web/dropdown-menu/preview';
import FilterChipPreview from '../../../examples/web/filter-chip/preview';
import FloatingButtonPreview from '../../../examples/web/floating-button/preview';
import InfoListPreview from '../../../examples/web/info-list/preview';
import PopupPreviewCardPreview from '../../../examples/web/popup-preview-card/preview';
import RelatedPopupCellPreview from '../../../examples/web/related-popup-cell/preview';
import StepHeaderPreview from '../../../examples/web/step-header/preview';

export interface OverviewTile {
  node: ReactNode;
  /** 화면 폭(390) 틀에 놓는 것(내비게이션 바 · 헤더). */
  screen?: boolean;
  /** 화면 양 끝까지 닿는 바 · 시트. 틀의 좌우 여백을 없애요. */
  bleed?: boolean;
  scale?: number;
}

const stack = (...nodes: ReactNode[]) => <div className="pp-overview-stack">{nodes}</div>;

export const OVERVIEW_TILES: Record<string, OverviewTile> = {
  button: { node: stack(<Button key="p">라벨</Button>, <Button key="o" variant="outline">라벨</Button>) },
  chip: { node: <div className="pp-overview-row">{[<Chip key="a">라벨</Chip>, <Chip key="b" selected>라벨</Chip>]}</div>, scale: 1.2 },
  'region-button': { node: <RegionButtonPreview />, scale: 1.8 },
  'sort-button': { node: <SortButtonPreview />, scale: 1.8 },
  'home-top-anchor-button': { node: <HomeTopAnchorButtonPreview />, scale: 1.5 },
  'best-popup-cell': { node: <BestPopupCellPreview />, scale: 0.56 },
  'coming-popup-cell': { node: <ComingPopupCellPreview />, scale: 0.95 },
  'grid-popup-cell': { node: <div className="pp-overview-grid-pair"><GridPopupCellPreview /></div>, scale: 0.55 },
  'home-best-header': { node: <HomeBestHeaderPreview />, screen: true, scale: 0.72 },
  'home-coming-header': { node: <HomeComingHeaderPreview />, screen: true, scale: 0.72 },
  'home-filter-header': { node: <HomeFilterHeaderPreview />, screen: true, scale: 0.72 },
  'home-navigation-bar': { node: <HomeNavigationBarPreview />, screen: true, bleed: true, scale: 0.72 },
  'tab-bar': { node: <TabBarPreview />, screen: true, bleed: true, scale: 0.72 },
  'navigation-bar': { node: <NavigationBarPreview />, screen: true, bleed: true, scale: 0.72 },
  'segmented-control': { node: <SegmentedControlPreview />, screen: true, scale: 0.72 },
  'search-field': { node: <SearchFieldPreview />, screen: true, scale: 0.72 },
  'text-field': { node: <TextFieldPreview />, screen: true, scale: 0.72 },
  'select-sheet': { node: <SelectSheetPreview />, screen: true, bleed: true, scale: 0.46 },
  tag: { node: <TagPreview />, scale: 1.5 },
  skeleton: { node: <SkeletonPreview />, screen: true, scale: 0.72 },
  calendar: { node: <CalendarPreview />, screen: true, bleed: true, scale: 0.46 },
  'empty-state': { node: <EmptyStatePreview />, scale: 1.1 },
  'icon-button': { node: <IconButtonPreview />, scale: 1.5 },
  'keyword-chip': { node: <KeywordChipPreview />, screen: true, scale: 0.72 },
  'list-item': { node: <ListItemPreview />, screen: true, bleed: true, scale: 0.72 },
  'list-popup-cell': { node: <ListPopupCellPreview />, screen: true, scale: 0.5 },
  'page-indicator': { node: <PopPangPageIndicator count={3} current={0} />, scale: 1.8 },
  'progress-bar': { node: <PopPangProgressBar label="가입 단계" value={1} total={3} />, screen: true, scale: 0.72 },
  switch: { node: <SwitchPreview />, screen: true, scale: 0.72 },
  toast: { node: <ToastPreview />, screen: true, scale: 0.72 },
  badge: { node: <PopPangBadge text="패션" />, scale: 2.4 },
  'bottom-action-bar': { node: <BottomActionBarPreview />, screen: true, bleed: true, scale: 0.72 },
  dialog: { node: <div className="pp-overview-fill"><DialogPreview /></div>, scale: 0.46 },
  'dropdown-menu': { node: <DropdownMenuPreview />, scale: 0.5 },
  'filter-chip': { node: <FilterChipPreview />, scale: 1.1 },
  'floating-button': { node: <FloatingButtonPreview />, scale: 0.85 },
  'info-list': { node: <InfoListPreview />, screen: true, scale: 0.72 },
  'popup-preview-card': { node: <div className="pp-overview-grid-pair"><PopupPreviewCardPreview /></div>, scale: 0.72 },
  'related-popup-cell': { node: <RelatedPopupCellPreview />, screen: true, scale: 0.66 },
  'step-header': { node: <StepHeaderPreview />, screen: true, bleed: true, scale: 0.72 },
};

export function overviewTile(id: string): OverviewTile {
  const t = OVERVIEW_TILES[id];
  if (!t) throw new Error(`전체 보기: ${id}의 미리보기가 없어요(overview-tiles.tsx).`);
  return t;
}
