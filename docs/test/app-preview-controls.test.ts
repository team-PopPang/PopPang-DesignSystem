// 홈 화면 내비게이션 바 · 헤더 · 버튼 미리보기 7개(6차 R5 ~ R8, D-12 · D-16).
// 정적으로 그려지고(hook 없음), 값은 --pp-app-* 변수로만 받아요. CSS에는 hex · px가 없어요.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { findLiterals } from './helpers/literals';
import { HomeNavigationBar } from '../src/components/app-preview/HomeNavigationBar';
import { HomeBestHeader } from '../src/components/app-preview/HomeBestHeader';
import { HomeComingHeader } from '../src/components/app-preview/HomeComingHeader';
import { HomeFilterHeader } from '../src/components/app-preview/HomeFilterHeader';
import { RegionButton } from '../src/components/app-preview/RegionButton';
import { SortButton } from '../src/components/app-preview/SortButton';
import { HomeTopAnchorButton } from '../src/components/app-preview/HomeTopAnchorButton';

const DIR = new URL('../src/components/app-preview/', import.meta.url);
const html = (c: ComponentType<any>, props: object = {}) => renderToStaticMarkup(createElement(c, props));
const CASES: [string, ComponentType<any>, string][] = [
  ['home-navigation-bar', HomeNavigationBar, 'HomeNavigationBar'],
  ['home-best-header', HomeBestHeader, 'HomeBestHeader'],
  ['home-coming-header', HomeComingHeader, 'HomeComingHeader'],
  ['home-filter-header', HomeFilterHeader, 'HomeFilterHeader'],
  ['region-button', RegionButton, 'RegionButton'],
  ['sort-button', SortButton, 'SortButton'],
  ['home-top-anchor-button', HomeTopAnchorButton, 'HomeTopAnchorButton'],
];

describe.each(CASES)('app-preview-controls: %s', (id, Component, file) => {
  it('pp-app-<id> 클래스와 --pp-app-* 변수로 그려요', () => {
    const out = html(Component);
    expect(out).toContain(`class="pp-app-${id}`);
    expect(out).toMatch(/style="[^"]*--pp-app-/);
  });

  it('CSS에 hex · px 리터럴이 없어요', () => {
    expect(findLiterals(readFileSync(new URL(`${file}.css`, DIR), 'utf8'))).toEqual([]);
  });
});

describe('app-preview-controls: 내용', () => {
  it('내비게이션 바는 POP PANG과 검색 · 알림 · 제보, 관리자면 제보 관리까지 그려요', () => {
    const normal = html(HomeNavigationBar);
    expect(normal).toContain('POP PANG');
    expect(normal.match(/<button/g)?.length).toBe(3);
    expect(html(HomeNavigationBar, { admin: true }).match(/<button/g)?.length).toBe(4);
  });

  it('헤더 문구', () => {
    expect(html(HomeBestHeader, { nickname: '홍길동' })).toContain('홍길동</span><span');
    expect(html(HomeBestHeader)).toContain('님을 위한 팝업');
    const coming = html(HomeComingHeader);
    expect(coming).toContain('COMING SOON');
    expect(coming).toContain('오픈 예정 팝업');
    expect(html(HomeFilterHeader)).toContain('>전체<');
    const seoul = html(HomeFilterHeader, { region: '서울', district: '성동구' });
    expect(seoul).toContain('>서울<');
    expect(seoul).toContain('>성동구<');
    expect(html(HomeFilterHeader, { region: '서울', district: '전체' })).not.toContain('>전체<');
  });

  it('필터 머리 안에 지역 · 정렬 버튼이 있어요', () => {
    const out = html(HomeFilterHeader);
    expect(out).toContain('class="pp-app-region-button');
    expect(out).toContain('class="pp-app-sort-button');
    expect(html(SortButton)).toContain('최신순');
    expect(html(RegionButton)).toContain('지역');
  });

  it('SF Symbol은 같은 뜻의 선 아이콘(svg)으로 대신 그려요(D-26)', () => {
    expect(html(HomeNavigationBar, { admin: true })).toMatch(/<svg[^>]*data-sf-symbol="tray.full"/);
    expect(html(HomeNavigationBar)).toMatch(/<svg[^>]*data-sf-symbol="square.and.pencil"/);
    expect(html(RegionButton)).toMatch(/<svg[^>]*data-sf-symbol="chevron.down"/);
  });
});
