import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { readOut, BASE } from './out.mjs';

// 사이드바 · 첫 쪽 안내(6차 R15, D-23 · D-24): 컴포넌트는 종류별 묶음(버튼 · 칩, 카드, 헤더, 내비게이션, 입력, 시트 · 창, 표시, 안내)에 있고,
// 맨 위 "전체 보기"(갤러리)로 갈 수 있어요. 출처(홈 화면)로 묶지 않아요.
const components = JSON.parse(readFileSync(new URL('../../dist/json/components.json', import.meta.url), 'utf8')).components;
const sidebar = (rel) => readOut(rel).match(/<nav[^>]*data-sidebar[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? '';

describe('sidebar-components', () => {
  it('사이드바에 전체 보기 · 구현 현황과 모든 컴포넌트가 /components/<id>/로 있어요', () => {
    const nav = sidebar('index.html');
    expect(nav).toContain(`href="${BASE}/components/overview/"`);
    expect(nav).toContain(`href="${BASE}/components/status/"`);
    for (const c of components) expect(nav, c.id).toContain(`href="${BASE}/components/${c.id}/"`);
    expect(nav).not.toContain('/components/home/');
  });

  it('컴포넌트 묶음은 종류별이고 "홈 화면" 묶음이 없어요', () => {
    const nav = sidebar('index.html');
    for (const label of ['버튼 · 칩', '카드', '헤더', '내비게이션', '입력', '시트 · 창', '표시', '안내']) expect(nav, label).toContain(label);
    expect(nav).not.toContain('홈 화면');
  });

  it('첫 쪽 안내에 전체 보기 링크가 있어요(다른 안내 링크처럼 상대 경로)', () => {
    const main = readOut('index.html').replace(/<nav[^>]*data-sidebar[^>]*>[\s\S]*?<\/nav>/, '');
    expect(main).toContain('href="components/overview/"');
  });
});
