import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { FOUR, FOUR_PLATFORMS } from '../../test/helpers/home-components.mjs';
import { BASE, readOut } from './out.mjs';

// 홈 · 공용 컴포넌트 쪽 38개(9차 · 10차 · 11차): 웹 코드가 미리보기를 그리고, 코드 탭이 SwiftUI · Compose · React Native · 웹이에요.
const components = JSON.parse(readFileSync(new URL('../../dist/json/components.json', import.meta.url), 'utf8')).components;

const leafCount = (definitions) =>
  Object.values(definitions).reduce((n, states) => n + Object.values(states).reduce((m, slots) => m + Object.values(slots).reduce((k, props) => k + Object.keys(props).length, 0), 0), 0);

describe.each(FOUR)('app-code: %s', (id) => {
  const html = () => readOut(`components/${id}/index.html`);

  it('미리보기 island가 있고 서버에서 그린 내용이 들어 있어요', () => {
    expect((html().match(/<astro-island\b[^>]*component-export="ExamplePreview"/g) ?? []).length).toBeGreaterThan(0);
    expect(html()).toMatch(new RegExp(`data-example-preview="${id}/preview"[^>]*><`));
  });

  it('예제와 구현 코드 카드의 탭이 모두 네 플랫폼이에요', () => {
    const tabs = [...html().matchAll(/data-platform-tab="([a-z-]+)"/g)].map((m) => m[1]);
    expect(tabs.length).toBeGreaterThanOrEqual(8);
    expect(tabs.length % 4).toBe(0);
    for (let i = 0; i < tabs.length; i += 4) expect(tabs.slice(i, i + 4)).toEqual(FOUR_PLATFORMS);
    expect(html()).toContain('data-install-card="source"');
  });

  it('지원 플랫폼이 네 가지이고, 값이 하나라 세트 이름은 적지 않아요', () => {
    expect([...html().matchAll(/data-support-platform="([^"]+)"/g)].map((m) => m[1])).toEqual(FOUR_PLATFORMS);
    const support = html().slice(html().indexOf('class="pp-support"'));
    expect(support.slice(0, support.indexOf('</ul>'))).not.toContain('세트');
  });

  it('사양 표 행 수가 정의 값 수와 같아요', () => {
    const spec = components.find((c) => c.id === id).sets.app;
    expect((html().match(/data-spec-row="app"/g) ?? []).length).toBe(leafCount(spec.definitions));
  });
});

describe('구현 현황', () => {
  const html = () => readOut('components/status/index.html');

  it('모든 컴포넌트가 한 줄씩 있고 자기 쪽으로 이어져요', () => {
    expect([...html().matchAll(/data-status-row="([^"]+)"/g)].map((m) => m[1]).sort()).toEqual(components.map((c) => c.id).sort());
    for (const c of components) expect(html(), c.id).toContain(`href="${BASE}/components/${c.id}/"`);
  });
});
