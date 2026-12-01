import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { readOut, OUT, BASE } from './out.mjs';

// 컴포넌트 개요 쪽(6차 R14, D-13 · D-17): components.json의 모든 컴포넌트를 카드로 한눈에 봐요.
const components = JSON.parse(readFileSync(new URL('../../dist/json/components.json', import.meta.url), 'utf8')).components;
const html = () => readOut('components/overview/index.html');
const cards = () => [...html().matchAll(/<a [^>]*data-overview-card="([^"]+)"[^>]*>/g)];

describe('overview', () => {
  it('카드 수가 components.json 컴포넌트 수와 같고 id가 하나씩이에요', () => {
    const ids = cards().map((m) => m[1]).sort();
    expect(ids).toEqual(components.map((c) => c.id).sort());
  });

  it('그룹은 기본 컴포넌트와 홈 화면 (iOS) 두 개예요', () => {
    const groups = [...html().matchAll(/data-overview-group="([^"]+)"/g)].map((m) => m[1]);
    expect(groups).toEqual(['base', 'home']);
  });

  it('카드 링크마다 빌드된 쪽이 있어요', () => {
    for (const m of cards()) {
      const href = /href="([^"]+)"/.exec(m[0])?.[1] ?? '';
      expect(href.startsWith(`${BASE}/`), href).toBe(true);
      const file = path.join(OUT, href.slice(BASE.length), 'index.html');
      expect(existsSync(file), href).toBe(true);
    }
  });

  it('썸네일은 누를 수 없고 화면 읽기에서 빠져요', () => {
    const thumbs = html().match(/<div [^>]*data-overview-thumb[^>]*>/g) ?? [];
    expect(thumbs.length).toBe(components.length);
    for (const t of thumbs) {
      expect(t).toMatch(/\binert\b/);
      expect(t).toContain('aria-hidden="true"');
    }
  });
});
