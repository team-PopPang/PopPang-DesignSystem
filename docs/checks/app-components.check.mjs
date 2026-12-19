import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { readOut } from './out.mjs';

// iOS 사양만 있는 컴포넌트 쪽(6차 R13, D-12 · D-23): 홈 화면 컴포넌트마다 쪽이 있고, 정적 미리보기 · 앱 세트 사양 표 · iOS 지원만 그려요.
const components = JSON.parse(readFileSync(new URL('../../dist/json/components.json', import.meta.url), 'utf8')).components;
const appOnly = components.filter((c) => c.sets.app && !c.sets.web && c.sets.app.platforms.join() === 'ios');
const leafCount = (definitions) =>
  Object.values(definitions).reduce(
    (n, states) => n + Object.values(states).reduce((m, slots) => m + Object.values(slots).reduce((k, props) => k + Object.keys(props).length, 0), 0),
    0,
  );

describe('app-components', () => {
  it('iOS 사양만 있는 컴포넌트가 10개예요', () => {
    expect(appOnly.length).toBe(10);
  });
});

describe.each(appOnly.map((c) => [c.id, c]))('app-components: %s', (id, c) => {
  const html = () => readOut(`components/${id}/index.html`);

  it('정적 미리보기에 pp-app-<id>를 그려요', () => {
    expect(html()).toContain(`class="pp-app-${id}`);
    expect(html()).toMatch(/data-app-preview="/);
  });

  it('사양 표 행 수가 앱 세트 정의 값 수와 같고 웹 세트 표는 없어요', () => {
    const page = html();
    expect((page.match(/data-spec-row="app"/g) ?? []).length).toBe(leafCount(c.sets.app.definitions));
    expect(page).not.toContain('data-spec-row="web"');
  });

  it('설치 카드 · 예제 island · 코드 탭이 없어요', () => {
    const page = html();
    expect(page).not.toContain('data-install-card');
    expect(page).not.toContain('component-export="ExamplePreview"');
    expect(page).not.toContain('role="tab"');
  });

  it('지원 플랫폼은 iOS 하나예요', () => {
    const platforms = [...html().matchAll(/data-support-platform="([^"]+)"/g)].map((m) => m[1]);
    expect(platforms).toEqual(['ios']);
  });
});
