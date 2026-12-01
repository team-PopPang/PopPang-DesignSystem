// 홈 화면 카드 미리보기 3개(6차 R9 ~ R12)와 글자 규칙(짧은 주소 · D-day · 기간).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { findLiterals } from './helpers/literals';
import { dDay, period, shortAddress } from '../src/components/app-preview/format';
import { BestPopupCell } from '../src/components/app-preview/BestPopupCell';
import { ComingPopupCell } from '../src/components/app-preview/ComingPopupCell';
import { GridPopupCell } from '../src/components/app-preview/GridPopupCell';

const DIR = new URL('../src/components/app-preview/', import.meta.url);
const html = (c: ComponentType<any>, props: object = {}) => renderToStaticMarkup(createElement(c, props));

describe('app-preview-cards: 글자 규칙', () => {
  it('짧은 주소는 공백으로 나눈 앞 두 낱말이에요(String+Core.swift:4-8)', () => {
    expect(shortAddress('서울 성동구 성수동')).toBe('서울 성동구');
    expect(shortAddress('서울')).toBe('서울');
  });

  it('D-day는 1일 이상이면 "오픈 D-N", 아니면 "오늘 오픈"이에요(ComingPopupCell.swift:68-81)', () => {
    expect(dDay('2026-12-04', '2026-12-01')).toBe('오픈 D-3');
    expect(dDay('2026-12-01', '2026-12-01')).toBe('오늘 오픈');
    expect(dDay('2026-11-29', '2026-12-01')).toBe('오늘 오픈');
  });

  it('기간은 yy.MM.dd - yy.MM.dd예요', () => {
    expect(period('2025-12-01', '2025-12-31')).toBe('25.12.01 - 25.12.31');
  });
});

describe.each([
  ['best-popup-cell', BestPopupCell, 'BestPopupCell'],
  ['coming-popup-cell', ComingPopupCell, 'ComingPopupCell'],
  ['grid-popup-cell', GridPopupCell, 'GridPopupCell'],
] as [string, ComponentType<any>, string][])('app-preview-cards: %s', (id, Component, file) => {
  it('pp-app-<id> 클래스와 --pp-app-* 변수로 그려요', () => {
    const out = html(Component);
    expect(out).toContain(`class="pp-app-${id}`);
    expect(out).toMatch(/style="[^"]*--pp-app-/);
  });

  it('CSS에 hex · px 리터럴이 없어요', () => {
    expect(findLiterals(readFileSync(new URL(`${file}.css`, DIR), 'utf8'))).toEqual([]);
  });
});

describe('app-preview-cards: 내용', () => {
  it('카드는 이름과 짧은 주소를 그려요', () => {
    const best = html(BestPopupCell, { name: '성수 라이프스타일 팝업', address: '서울 성동구 성수동' });
    expect(best).toContain('성수 라이프스타일 팝업');
    expect(best).toContain('서울 성동구<');
  });

  it('Coming 카드는 기준일로 D-day를 그려요', () => {
    expect(html(ComingPopupCell, { startDate: '2026-12-04', today: '2026-12-01' })).toContain('오픈 D-3');
    expect(html(ComingPopupCell, { startDate: '2026-11-20', today: '2026-12-01' })).toContain('오늘 오픈');
  });

  it('Grid 카드는 찜 켬 · 끔을 aria-pressed와 selected 값으로 그려요', () => {
    const off = html(GridPopupCell);
    const on = html(GridPopupCell, { favorited: true });
    expect(off).toContain('aria-pressed="false"');
    expect(on).toContain('aria-pressed="true"');
    expect(off).toContain('--pp-app-favorite-color:#FFFFFF');
    expect(on).toContain('--pp-app-favorite-color:#FF7A00');
    expect(html(GridPopupCell, { startDate: '2025-12-01', endDate: '2025-12-31' })).toContain('25.12.01 - 25.12.31');
  });
});
