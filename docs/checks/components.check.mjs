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
    // 설치 카드 두 개의 탭(패키지로 쓰기 4 · 직접 코딩 3)을 빼면 예제 파일 수와 같아요.
    expect((page.match(/data-platform-tab=/g) ?? []).length - 7).toBe(exampleFiles(id).length);
    expect(page).toContain('class="shiki');
    // 예제 카드마다 하나 + 설치 카드 두 개
    expect((page.match(/<button[^>]*data-widget="copy"/g) ?? []).length).toBe(webExamples(id).length + 2);
  });

  // 설치 절: 패키지로 쓰기(탭 4) · 직접 코딩(앱 탭 3) 카드 두 개(D-115 · D-119).
  const installCard = (page, way) => {
    const start = page.indexOf(`data-install-card="${way}"`);
    expect(start, `data-install-card="${way}"`).toBeGreaterThan(-1);
    const next = page.slice(start + 1).search(/data-install-card=|<h[23][\s>]/);
    return page.slice(start, next === -1 ? undefined : start + 1 + next);
  };
  const tabsOf = (card) => [...card.matchAll(/data-platform-tab="([a-z-]+)"/g)].map((m) => m[1]);

  it('설치 절 "패키지로 쓰기" 카드는 플랫폼 4개의 설치 · import예요', () => {
    const card = installCard(html(), 'package');
    expect(tabsOf(card)).toEqual(['ios', 'android', 'react-native', 'web']);
    for (const s of ['PopPangDesignComponents', 'poppang-design-android-components', 'poppang-design-react-native-components', 'poppang-components.css']) expect(card, s).toContain(s);
  });

  it('설치 절 "직접 코딩" 카드는 앱 3개 구현 코드 원문이에요(웹 없음)', () => {
    const card = installCard(html(), 'source');
    expect(tabsOf(card)).toEqual(['ios', 'android', 'react-native']);
    expect(card).toContain(id === 'button' ? 'PopPangButtonStyle.swift' : 'PopPangChip.swift');
    // Shiki가 토큰마다 span으로 나눠서 글자만 모아 봐요.
    const text = card.replace(/<[^>]+>/g, '');
    expect(text).toContain(id === 'button' ? 'struct PopPangButtonStyle' : 'struct PopPangChip');
  });

  it('설치 카드마다 탭 id가 달라요', () => {
    const ids = [...html().matchAll(/<button[^>]*role="tab"[^>]*id="(install-[^"]+)"/g)].map((m) => m[1]);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBe(7);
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
