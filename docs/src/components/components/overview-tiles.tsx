// 전체 보기 카드의 미리보기(6차 R14, D-25). Seed Design 목록처럼 칸 가운데에 대표 모습 하나를 둬요.
// id마다 하나 있어야 하고, 빠지면 빌드가 멈춰요. scale은 칸(16:9, 넓은 쪽 3열에서 약 315×177)에 들어가게 맞춘 비율이에요.
// Button · Chip은 웹 세트 React 패키지, 홈 화면 컴포넌트는 앱 세트 미리보기(iOS 값), 공용 컴포넌트(8차)는 TypeScript 예제 그대로예요.
import type { ReactNode } from 'react';
import { Button, Chip } from '@team-poppang/poppang-design-react';
import { BestPopupCell } from '../app-preview/BestPopupCell';
import { ComingPopupCell } from '../app-preview/ComingPopupCell';
import { GridPopupCell } from '../app-preview/GridPopupCell';
import { HomeBestHeader } from '../app-preview/HomeBestHeader';
import { HomeComingHeader } from '../app-preview/HomeComingHeader';
import { HomeFilterHeader } from '../app-preview/HomeFilterHeader';
import { HomeNavigationBar } from '../app-preview/HomeNavigationBar';
import { HomeTopAnchorButton } from '../app-preview/HomeTopAnchorButton';
import { RegionButton } from '../app-preview/RegionButton';
import { SortButton } from '../app-preview/SortButton';
import NavigationBarPreview from '../../../examples/typescript/navigation-bar/preview';
import SearchFieldPreview from '../../../examples/typescript/search-field/preview';
import SegmentedControlPreview from '../../../examples/typescript/segmented-control/preview';
import SelectSheetPreview from '../../../examples/typescript/select-sheet/preview';
import SkeletonPreview from '../../../examples/typescript/skeleton/preview';
import TabBarPreview from '../../../examples/typescript/tab-bar/preview';
import TagPreview from '../../../examples/typescript/tag/preview';
import TextFieldPreview from '../../../examples/typescript/text-field/preview';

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
  'region-button': { node: <RegionButton />, scale: 1.8 },
  'sort-button': { node: stack(<SortButton key="n" />, <SortButton key="c" label="마감순" />), scale: 1.5 },
  'home-top-anchor-button': { node: <HomeTopAnchorButton />, scale: 1.5 },
  'best-popup-cell': { node: <BestPopupCell />, scale: 0.56 },
  'coming-popup-cell': { node: <ComingPopupCell />, scale: 0.95 },
  'grid-popup-cell': { node: <div className="pp-overview-row">{[<GridPopupCell key="a" />, <GridPopupCell key="b" name="잠실 캐릭터 굿즈 페어" address="서울 송파구 잠실동" art="character" favorited />]}</div>, scale: 0.55 },
  'home-best-header': { node: <HomeBestHeader nickname="홍길동" />, screen: true, scale: 0.72 },
  'home-coming-header': { node: <HomeComingHeader />, screen: true, scale: 0.72 },
  'home-filter-header': { node: <HomeFilterHeader region="서울" district="성동구" />, screen: true, scale: 0.72 },
  'home-navigation-bar': { node: <HomeNavigationBar />, screen: true, scale: 0.72 },
  'tab-bar': { node: <TabBarPreview />, screen: true, bleed: true, scale: 0.72 },
  'navigation-bar': { node: <NavigationBarPreview />, screen: true, bleed: true, scale: 0.72 },
  'segmented-control': { node: <SegmentedControlPreview />, screen: true, scale: 0.72 },
  'search-field': { node: <SearchFieldPreview />, screen: true, scale: 0.72 },
  'text-field': { node: <TextFieldPreview />, screen: true, scale: 0.72 },
  'select-sheet': { node: <SelectSheetPreview />, screen: true, bleed: true, scale: 0.46 },
  tag: { node: <TagPreview />, scale: 1.5 },
  skeleton: { node: <SkeletonPreview />, screen: true, scale: 0.72 },
};

export function overviewTile(id: string): OverviewTile {
  const t = OVERVIEW_TILES[id];
  if (!t) throw new Error(`전체 보기: ${id}의 미리보기가 없어요(overview-tiles.tsx).`);
  return t;
}
