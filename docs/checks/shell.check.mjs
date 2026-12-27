import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { readOut, BASE } from './out.mjs';

const VERSION = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8')).version;

describe('shell', () => {
  it('홈에 원천 버전 문구와 base가 붙은 사이드바 링크가 있어요', () => {
    const html = readOut('index.html');
    expect(html).toContain(`원천 버전 ${VERSION}`);
    const nav = html.match(/<nav[^>]*data-sidebar[^>]*>([\s\S]*?)<\/nav>/);
    expect(nav, '사이드바 nav[data-sidebar]').not.toBeNull();
    const hrefs = [...nav[1].matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) expect(href.startsWith(`${BASE}/`) || href === BASE).toBe(true);
  });

  it('사이드바와 홈 본문 링크가 base 아래 끝 / 주소로 풀려요(D-53)', () => {
    const html = readOut('index.html');
    const nav = html.match(/<nav[^>]*data-sidebar[^>]*>([\s\S]*?)<\/nav>/)[1];
    for (const [, href] of nav.matchAll(/href="([^"]+)"/g)) expect(href).toMatch(/\/$/);
    const article = html.match(/<article[^>]*>([\s\S]*?)<\/article>/)[1];
    const links = [...article.matchAll(/href="([^"#][^"]*)"/g)].map((m) => m[1]);
    expect(links.length).toBeGreaterThan(0);
    for (const href of links) {
      const url = new URL(href, `https://example.test${BASE}/`);
      expect(url.pathname.startsWith(`${BASE}/`)).toBe(true);
      expect(url.pathname).toMatch(/\/$/);
    }
  });

  it('검색 색인에 홈 제목과 토큰 id가 있어요', () => {
    const json = readOut('api/search.json');
    expect(() => JSON.parse(json)).not.toThrow();
    expect(json).toContain('PopPang Design System');
    expect(json).toContain('$color.role.brand');
  });
});
