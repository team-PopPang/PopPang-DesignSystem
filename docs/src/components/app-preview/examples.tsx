// 앱 세트 컴포넌트 쪽 미리보기 예(6차 R13). AppComponentPreview.astro와 전체 보기(갤러리)가 id로 꺼내 정적으로 그려요.
// 이름 · 닉네임은 iOS 홈 미리보기 목 데이터(HomePopupClient.swift)를 따르고, 날짜 기준일은 2026-12-01이에요(D-9 기획).
import type { ReactNode } from 'react';
import { BestPopupCell } from './BestPopupCell';
import { ComingPopupCell } from './ComingPopupCell';
import { GridPopupCell } from './GridPopupCell';
import { HomeBestHeader } from './HomeBestHeader';
import { HomeComingHeader } from './HomeComingHeader';
import { HomeFilterHeader } from './HomeFilterHeader';
import { HomeNavigationBar } from './HomeNavigationBar';
import { HomeTopAnchorButton } from './HomeTopAnchorButton';
import { RegionButton } from './RegionButton';
import { SortButton } from './SortButton';

export interface AppExample {
  label: string;
  /**
   * 화면 폭(390) 틀 안에 그릴지. `bar`는 틀 끝까지(내비게이션 바는 안쪽 여백을 스스로 가져요),
   * `inset`은 iOS 섹션처럼 좌우 15를 띄워요(contentPadding, UIConstants.swift:4).
   */
  screen?: 'bar' | 'inset';
  /** 테두리가 회색 무대에 묻히는 작은 컴포넌트는 앱 배경처럼 흰 면에 놓아요. */
  surface?: boolean;
  node: ReactNode;
}

export const APP_EXAMPLES: Record<string, AppExample[]> = {
  'home-navigation-bar': [
    { label: '일반', screen: 'bar', node: <HomeNavigationBar /> },
    { label: '관리자(제보 관리 버튼)', screen: 'bar', node: <HomeNavigationBar admin /> },
  ],
  'home-best-header': [{ label: '닉네임 "홍길동"', screen: 'inset', node: <HomeBestHeader nickname="홍길동" /> }],
  'home-coming-header': [{ label: '기본', screen: 'inset', node: <HomeComingHeader /> }],
  'home-filter-header': [
    { label: '지역 "전체"', screen: 'inset', node: <HomeFilterHeader /> },
    { label: '서울 성동구 · 마감순', screen: 'inset', node: <HomeFilterHeader region="서울" district="성동구" sort="마감순" /> },
  ],
  'region-button': [{ label: '지역', surface: true, node: <RegionButton /> }],
  'sort-button': ['최신순', '마감순', '찜순', '조회순'].map((label) => ({ label, surface: true, node: <SortButton label={label} /> })),
  'home-top-anchor-button': [{ label: '보임', node: <HomeTopAnchorButton /> }],
  'best-popup-cell': [
    { label: '기본', node: <BestPopupCell /> },
    { label: '긴 이름(한 줄 말줄임)', node: <BestPopupCell name="잠실 캐릭터 굿즈 페어 겨울 한정 컬렉션 팝업 스토어" address="서울 송파구 잠실동" art="character" /> },
  ],
  'coming-popup-cell': [
    { label: '3일 뒤 오픈', node: <ComingPopupCell startDate="2026-12-04" today="2026-12-01" /> },
    { label: '오늘 · 지난 날짜', node: <ComingPopupCell name="성수 라이프스타일 팝업" address="서울 성동구 성수동" startDate="2026-11-28" today="2026-12-01" art="lifestyle" /> },
  ],
  'grid-popup-cell': [
    { label: '찜 끔', node: <GridPopupCell /> },
    { label: '찜 켬', node: <GridPopupCell favorited /> },
  ],
};
