import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { readOut, OUT, BASE } from './out.mjs';

// 컴포넌트 전체 보기(6차 R14 · D-25): Seed Design 컴포넌트 목록처럼 카드 격자예요.
// 카드는 미리보기 칸(정적 · 누를 수 없음)과 이름이고, 이름순으로 평평하게 놓여요. 카드를 누르면 상세 쪽이에요.
const components = JSON.parse(readFileSync(new URL('../../dist/json/components.json', import.meta.url), 'utf8')).components;
const html = () => readOut('components/overview/index.html');
const cards = () => [...html().matchAll(/<a [^>]*data-overview-card="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
const byName = [...components].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' })).map((c) => c.id);

describe('overview(카드 격자)', () => {
  it('카드가 모든 컴포넌트를 이름순으로 한 번씩 그려요', () => {
    expect(cards().map((m) => m[1])).toEqual(byName);
  });

  it('카드마다 미리보기 칸(inert · aria-hidden)과 이름이 있어요', () => {
    for (const [, id, body] of cards()) {
      expect(body, id).toMatch(/<div [^>]*data-overview-tile[^>]*\binert\b[^>]*>|<div [^>]*\binert\b[^>]*data-overview-tile[^>]*>/);
      expect(body, id).toMatch(/data-overview-tile[^>]*aria-hidden="true"|aria-hidden="true"[^>]*data-overview-tile/);
      const name = components.find((c) => c.id === id).name;
      expect(body, id).toContain(`>${name}<`);
    }
  });

  it('화면 폭 컴포넌트(헤더 · 내비게이션 · 입력 · 시트)만 흰 판 · 그림자 위에, 나머지는 칸 위에 컴포넌트만 있어요(D-32)', () => {
    const SCREEN = [
      'home-best-header', 'home-coming-header', 'home-filter-header', 'home-navigation-bar',
      'navigation-bar', 'search-field', 'segmented-control', 'select-sheet', 'skeleton', 'tab-bar', 'text-field',
    ];
    expect(html()).not.toContain('pp-overview-panel');
    for (const [, id, body] of cards()) {
      expect((body.match(/class="pp-overview-tile-inner pp-overview-tile-screen"/g) ?? []).length, id).toBe(SCREEN.includes(id) ? 1 : 0);
    }
  });

  it('카드 링크가 빌드된 상세 쪽을 가리켜요', () => {
    for (const [tag, id] of cards()) {
      const href = /href="([^"]+)"/.exec(tag)?.[1] ?? '';
      expect(href, id).toBe(`${BASE}/components/${id}/`);
      expect(existsSync(path.join(OUT, href.slice(BASE.length), 'index.html')), href).toBe(true);
    }
  });

  it('목차가 없는 넓은 쪽이고 제목이 크게 그려져요(Seed 목록처럼, D-27)', () => {
    expect(html()).toMatch(/<div class="docs docs--no-toc"/);
    expect(html()).not.toMatch(/<aside[^>]*class="toc/);
  });

  it('미리보기에 점선 자리표시가 없고 SF Symbol은 그린 아이콘이에요(D-26)', () => {
    expect(html()).not.toContain('pp-app-sf ');
    expect((html().match(/<svg[^>]*data-sf-symbol=/g) ?? []).length).toBeGreaterThan(0);
  });

  it('카드 격자 하나만 있고 종류별 절 · 출처 묶음이 없어요', () => {
    expect((html().match(/data-overview-grid/g) ?? []).length).toBe(1);
    expect(html()).not.toContain('data-gallery-kind');
    expect(html()).not.toContain('/components/home/');
  });
});
