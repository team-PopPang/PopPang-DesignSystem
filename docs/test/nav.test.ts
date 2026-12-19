// 머리 메뉴의 절 · 사이드바 묶음 · 앞뒤 쪽(docs/lib/nav.ts).
import { describe, it, expect } from 'vitest';
import type { Node } from 'fumadocs-core/page-tree';
import { buildNav, neighbours, sectionOf, SECTION_TITLES } from '../lib/nav';

const page = (name: string, url: string) => ({ type: 'page', name, url }) as Node;
const sep = (name: string) => ({ type: 'separator', name }) as Node;
const tree = {
  children: [
    page('홈', '/d'),
    sep('시작하기'),
    page('설치', '/d/install'),
    sep('컴포넌트'),
    page('전체 보기', '/d/overview'),
    sep('카드'),
    page('Cell', '/d/cell'),
  ],
};

describe('nav', () => {
  const nav = buildNav(tree);

  it('절 이름 구분선은 절을, 나머지 구분선은 절 안의 묶음을 열어요', () => {
    expect(nav.top.map((p) => p.name)).toEqual(['홈']);
    expect(nav.sections.map((s) => s.title)).toEqual(['시작하기', '컴포넌트']);
    expect(nav.sections[1].groups.map((g) => [g.title, g.pages.map((p) => p.name)])).toEqual([
      [null, ['전체 보기']],
      ['카드', ['Cell']],
    ]);
    for (const s of nav.sections) expect(SECTION_TITLES).toContain(s.title);
  });

  it('주소 끝 / 와 상관없이 지금 절을 찾고, 홈은 절이 없어요', () => {
    expect(sectionOf(nav, '/d/cell/')?.title).toBe('컴포넌트');
    expect(sectionOf(nav, '/d/')).toBeUndefined();
  });

  it('앞뒤 쪽은 절을 넘어 이어지고 끝에서 멈춰요', () => {
    expect(neighbours(nav, '/d/overview/')).toEqual({ prev: { name: '설치', url: '/d/install' }, next: { name: 'Cell', url: '/d/cell' } });
    expect(neighbours(nav, '/d/install').prev).toBeUndefined();
    expect(neighbours(nav, '/d/cell').next).toBeUndefined();
    expect(neighbours(nav, '/d')).toEqual({});
  });

  it('절보다 앞에 놓인 묶음은 오류예요', () => {
    expect(() => buildNav({ children: [sep('카드')] })).toThrow(/카드/);
  });
});
