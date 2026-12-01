import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { readOut, OUT, BASE } from './out.mjs';

// 컴포넌트 전체 보기(갤러리, 6차 R14 · D-24): 한 쪽에 모든 컴포넌트를 종류별 절로 실제 크기 · 변형까지 그려요.
const components = JSON.parse(readFileSync(new URL('../../dist/json/components.json', import.meta.url), 'utf8')).components;
const html = () => readOut('components/overview/index.html');
const items = () => [...html().matchAll(/<section [^>]*data-gallery-item="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)];

describe('overview(갤러리)', () => {
  it('종류별 절이 버튼 · 칩, 카드, 헤더, 내비게이션 순이에요', () => {
    const kinds = [...html().matchAll(/data-gallery-kind="([^"]+)"/g)].map((m) => m[1]);
    expect(kinds).toEqual(['button', 'card', 'header', 'navigation']);
  });

  it('모든 컴포넌트가 한 번씩 있어요', () => {
    expect(items().map((m) => m[1]).sort()).toEqual(components.map((c) => c.id).sort());
  });

  it('컴포넌트마다 실제 크기 예가 하나 이상이고, 상세 쪽 링크가 빌드된 쪽을 가리켜요', () => {
    for (const [, id, body] of items()) {
      expect((body.match(/data-gallery-example/g) ?? []).length, id).toBeGreaterThan(0);
      const href = new RegExp(`href="(${BASE}/components/${id}/)"`).exec(body)?.[1];
      expect(href, id).toBeDefined();
      expect(existsSync(path.join(OUT, href.slice(BASE.length), 'index.html')), href).toBe(true);
    }
  });

  it('출처(홈 화면)로 묶지 않아요', () => {
    expect(html()).not.toContain('/components/home/');
    expect(html()).not.toMatch(/data-gallery-kind="home"/);
  });
});
