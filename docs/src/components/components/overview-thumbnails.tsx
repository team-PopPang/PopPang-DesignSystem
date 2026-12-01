// 컴포넌트 개요 쪽 썸네일(6차 R14, D-13). components.json의 id마다 하나씩 있어야 하고, 빠지면 빌드가 멈춰요.
// Button · Chip은 웹 세트 React 패키지로, 홈 화면 컴포넌트는 앱 세트 미리보기로 그려요.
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

/** wide: 화면 폭(390)으로 그려 반으로 줄여요. small: 작은 컴포넌트라 원래 크기로 둬요. 나머지(카드)는 반으로 줄여요. */
export const THUMBNAILS: Record<string, { node: ReactNode; wide?: boolean; small?: boolean }> = {
  button: { node: <Button>확인</Button>, small: true },
  chip: { node: <Chip selected>디저트</Chip>, small: true },
  'home-navigation-bar': { node: <HomeNavigationBar />, wide: true },
  'home-best-header': { node: <HomeBestHeader nickname="홍길동" />, wide: true },
  'home-coming-header': { node: <HomeComingHeader />, wide: true },
  'home-filter-header': { node: <HomeFilterHeader />, wide: true },
  'region-button': { node: <RegionButton />, small: true },
  'sort-button': { node: <SortButton />, small: true },
  'home-top-anchor-button': { node: <HomeTopAnchorButton />, small: true },
  'best-popup-cell': { node: <BestPopupCell /> },
  'coming-popup-cell': { node: <ComingPopupCell /> },
  'grid-popup-cell': { node: <GridPopupCell favorited /> },
};

export function thumbnail(id: string) {
  const t = THUMBNAILS[id];
  if (!t) throw new Error(`ComponentOverview: ${id}의 썸네일이 없어요(overview-thumbnails.tsx).`);
  return t;
}
