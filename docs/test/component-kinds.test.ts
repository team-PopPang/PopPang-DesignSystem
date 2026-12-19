// 컴포넌트 종류별 묶음(6차 D-23): 모든 컴포넌트가 묶음 하나에 한 번씩 있고, 사이드바 순서와 같아요.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { COMPONENT_KINDS } from '../lib/component-kinds';
import { listComponents } from '../lib/components';

describe('component-kinds', () => {
  it('components.json의 컴포넌트가 묶음에 한 번씩 있어요', () => {
    const ids = COMPONENT_KINDS.flatMap((k) => k.ids);
    expect([...ids].sort()).toEqual(listComponents().map((c) => c.id).sort());
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('사이드바(meta.json)는 전체 보기 · 구현 현황 다음에 묶음마다 구분선과 쪽을 같은 순서로 둬요', () => {
    const pages: string[] = JSON.parse(readFileSync(new URL('../content/meta.json', import.meta.url), 'utf8')).pages;
    const start = pages.indexOf('components/overview');
    expect(start).toBeGreaterThan(-1);
    expect(pages[start + 1]).toBe('components/status');
    const want = COMPONENT_KINDS.flatMap((k) => [`---${k.title}---`, ...k.ids.map((id) => `components/${id}`)]);
    expect(pages.slice(start + 2, start + 2 + want.length)).toEqual(want);
  });
});
