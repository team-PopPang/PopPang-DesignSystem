import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { readOut, BASE } from './out.mjs';

// 사이드바 · 첫 쪽 안내(6차 R15): 컴포넌트 개요와 홈 화면 컴포넌트 쪽 10개로 가는 길이 있어요.
const components = JSON.parse(readFileSync(new URL('../../dist/json/components.json', import.meta.url), 'utf8')).components;
const homeIds = components.filter((c) => c.sets.app && !c.sets.web).map((c) => c.id);
const sidebar = (rel) => readOut(rel).match(/<nav[^>]*data-sidebar[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? '';

describe('sidebar-home', () => {
  it('사이드바에 컴포넌트 개요와 홈 화면 컴포넌트 10개 링크가 있어요', () => {
    const nav = sidebar('index.html');
    expect(nav).toContain(`href="${BASE}/components/overview/"`);
    for (const id of homeIds) expect(nav, id).toContain(`href="${BASE}/components/home/${id}/"`);
  });

  it('사이드바에 "홈 화면 (iOS)" 묶음 이름이 있어요', () => {
    expect(sidebar('index.html')).toContain('홈 화면 (iOS)');
  });

  it('첫 쪽 안내에 컴포넌트 개요 링크가 있어요(다른 안내 링크처럼 상대 경로)', () => {
    const main = readOut('index.html').replace(/<nav[^>]*data-sidebar[^>]*>[\s\S]*?<\/nav>/, '');
    expect(main).toContain('href="components/overview/"');
  });
});
