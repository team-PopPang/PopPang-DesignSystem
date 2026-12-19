import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { SHARED } from '../../test/helpers/home-components.mjs';
import { BASE, readOut } from './out.mjs';

// 공용 컴포넌트 쪽(8차): TypeScript 코드가 미리보기를 그리고, 구현 코드 탭이 SwiftUI · Compose · TypeScript예요.
const components = JSON.parse(readFileSync(new URL('../../dist/json/components.json', import.meta.url), 'utf8')).components;

describe.each(SHARED)('shared-components: %s', (id) => {
  const html = () => readOut(`components/${id}/index.html`);

  it('미리보기 island가 하나이고 서버에서 그린 내용이 있어요', () => {
    expect((html().match(/<astro-island\b[^>]*component-export="ExamplePreview"/g) ?? []).length).toBe(1);
    expect(html()).toMatch(new RegExp(`data-example-preview="${id}/preview"[^>]*><`));
  });

  it('예제와 구현 코드 카드의 탭이 SwiftUI · Compose · TypeScript예요', () => {
    const tabs = [...html().matchAll(/data-platform-tab="([a-z-]+)"/g)].map((m) => m[1]);
    expect(tabs).toEqual(['ios', 'android', 'typescript', 'ios', 'android', 'typescript']);
    expect(html()).toContain('data-install-card="source"');
    expect(html()).not.toContain('data-install-card="package"');
  });

  it('지원 플랫폼은 iOS · Android예요', () => {
    expect([...html().matchAll(/data-support-platform="([^"]+)"/g)].map((m) => m[1])).toEqual(['ios', 'android']);
  });
});

describe('구현 현황', () => {
  const html = () => readOut('components/status/index.html');

  it('모든 컴포넌트가 한 줄씩 있고 자기 쪽으로 이어져요', () => {
    expect([...html().matchAll(/data-status-row="([^"]+)"/g)].map((m) => m[1]).sort()).toEqual(components.map((c) => c.id).sort());
    for (const c of components) expect(html(), c.id).toContain(`href="${BASE}/components/${c.id}/"`);
  });
});
