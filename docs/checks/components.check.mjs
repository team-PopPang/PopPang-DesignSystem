import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { readOut } from './out.mjs';

// 컴포넌트 쪽(R10 ~ R13): 미리보기 island, 서버에서 그린 마크업, 코드 탭 · 하이라이트 · 복사, 사양 표.
const components = JSON.parse(readFileSync(new URL('../../dist/json/components.json', import.meta.url), 'utf8')).components;
const EXAMPLES = new URL('../examples/', import.meta.url);
const exampleFiles = (id) =>
  readdirSync(EXAMPLES, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .flatMap((d) => {
      try {
        return readdirSync(new URL(`${d.name}/${id}/`, EXAMPLES)).map((f) => `${d.name}/${f}`);
      } catch {
        return [];
      }
    });
const webExamples = (id) => exampleFiles(id).filter((f) => f.startsWith('web/'));
const leafCount = (definitions) =>
  Object.values(definitions).reduce(
    (n, states) => n + Object.values(states).reduce((m, slots) => m + Object.values(slots).reduce((k, props) => k + Object.keys(props).length, 0), 0),
    0,
  );

describe.each(['button', 'chip'])('components: %s', (id) => {
  const html = () => readOut(`components/${id}/index.html`);

  it('웹 예제마다 미리보기 island가 하나씩 있고 hydrate 전에는 inert예요', () => {
    const page = html();
    const islands = page.match(/<astro-island\b[^>]*component-export="ExamplePreview"/g) ?? [];
    expect(islands).toHaveLength(webExamples(id).length);
    expect(page.match(/<astro-island\b[^>]*client="visible"[^>]*component-export="ExamplePreview"|<astro-island\b[^>]*component-export="ExamplePreview"[^>]*client="visible"/g)).toHaveLength(islands.length);
    expect(page.match(/data-example-gate[^>]*inert|inert[^>]*data-example-gate/g)).toHaveLength(islands.length);
  });

  it('서버에서 그린 HTML에 컴포넌트 클래스가 있어요', () => {
    expect(html()).toContain(`class="pp-${id} `.trimEnd());
  });

  it('코드 탭은 예제 파일 수만큼 있고 Shiki로 하이라이트하고 복사 버튼이 있어요', () => {
    const page = html();
    // 설치 카드의 탭 4개(앱 3 · 웹 1)를 빼면 예제 파일 수와 같아요.
    expect((page.match(/data-platform-tab=/g) ?? []).length - 4).toBe(exampleFiles(id).length);
    expect(page).toContain('class="shiki');
    // 예제 카드마다 하나 + 설치 카드 하나
    expect((page.match(/<button[^>]*data-widget="copy"/g) ?? []).length).toBe(webExamples(id).length + 1);
  });

  it('설치 절에 앱 3개 구현 코드와 웹 설치 탭이 있어요', () => {
    const page = html();
    const start = page.indexOf('data-install-card');
    expect(start, 'data-install-card').toBeGreaterThan(-1);
    const card = page.slice(start, page.indexOf('<h2', start));
    const tabs = [...card.matchAll(/data-platform-tab="([a-z-]+)"/g)].map((m) => m[1]);
    expect(tabs).toEqual(['ios', 'android', 'react-native', 'web']);
    expect(card).toContain(id === 'button' ? 'PopPangButtonStyle' : 'PopPangChip');
    expect(card).toContain('poppang-components.css');
  });

  it('사양 표 행 수가 components.json 정의 값 수와 같아요', () => {
    const c = components.find((x) => x.id === id);
    for (const set of ['app', 'web']) {
      const rows = html().match(new RegExp(`<tr[^>]*data-spec-row="${set}"`, 'g')) ?? [];
      expect(rows, set).toHaveLength(leafCount(c.sets[set].definitions));
    }
  });

  it('쪽 머리에 지원 플랫폼 네 개가 있어요', () => {
    const page = html();
    for (const p of ['ios', 'android', 'react-native', 'web']) expect(page, p).toMatch(new RegExp(`data-support-platform="${p}"`));
  });
});
