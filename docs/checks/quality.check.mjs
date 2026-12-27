import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import { exactFirst } from '../lib/search-rows.ts';
import { BASE, OUT, readOut } from './out.mjs';

// 검색 · 공유 · AI가 읽는 파일 · 좋은 예와 나쁜 예 · 접근성 · 단위. 빌드 결과로 봐요.
const SITE = `https://team-poppang.github.io${BASE}`;
const pages = (dir = '') =>
  readdirSync(path.join(OUT, dir), { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? pages(path.join(dir, d.name)) : d.name === 'index.html' ? [path.join(dir, d.name)] : []));
/** 사이트 주소가 빌드 결과의 파일을 가리키는지 봐요. */
const built = (url) => {
  const rel = url.slice(SITE.length + 1);
  return url.startsWith(`${SITE}/`) && existsSync(path.join(OUT, rel === '' || rel.endsWith('/') ? `${rel}index.html` : rel));
};

describe('검색', () => {
  // 브라우저와 같은 방식으로 색인을 읽어 찾아요. 검색 엔진은 fumadocs가 쓰는 것을 그대로 불러요.
  const load = async () => {
    const require = createRequire(createRequire(import.meta.url).resolve('fumadocs-core/search/client'));
    const engine = await import(require.resolve('zbsearch'));
    const db = engine.create({ schema: { _: 'string' } });
    engine.load(db, JSON.parse(readOut('api/search.json')));
    return async (term) => {
      const { groups } = await engine.search(db, { term, limit: 60, mode: 'fulltext', properties: ['content'], groupBy: { properties: ['page_id'], maxResult: 8 } });
      const rows = (groups ?? []).flatMap((g) => {
        const page = engine.getByID(db, g.values[0]);
        return [{ id: g.values[0], url: page.url, type: 'page', content: page.content }, ...g.result.map((hit) => hit.document).filter((d) => d.type !== 'page')];
      });
      return exactFirst(rows, term).filter((r) => r.type === 'page').map((r) => r.id);
    };
  };

  it.each([
    ['토스트', 'toast'],
    ['스낵바', 'toast'],
    ['다이얼로그', 'dialog'],
    ['모달', 'dialog'],
    ['버튼', 'button'],
    ['칩', 'chip'],
    ['바텀시트', 'select-sheet'],
    ['토글', 'switch'],
    ['달력', 'calendar'],
    ['toast', 'toast'],
  ])('"%s"로 찾으면 %s가 맨 앞이에요', async (term, id) => {
    const search = await load();
    expect((await search(term))[0]).toBe(`${BASE}/components/${id}`);
  });

  it('"접근성"으로 접근성 쪽을 찾아요', async () => {
    const search = await load();
    expect(await search('접근성')).toContain(`${BASE}/foundations/accessibility`);
  });
});

describe('공유', () => {
  it('모든 쪽에 대표 주소 · 미리보기 그림 · 파비콘이 있어요', () => {
    const files = pages();
    expect(files.length).toBeGreaterThan(50);
    for (const file of files) {
      const html = readOut(file);
      const url = `${SITE}/${file.slice(0, -'index.html'.length)}`;
      expect(html, file).toContain(`<link rel="canonical" href="${url}"`);
      expect(html, file).toContain(`<meta property="og:url" content="${url}"`);
      expect(html, file).toMatch(/<meta property="og:title" content="[^"]+"/);
      expect(html, file).toContain(`<meta property="og:image" content="${SITE}/og.png"`);
      expect(html, file).toContain(`href="${BASE}/favicon.svg"`);
    }
    for (const f of ['og.png', 'favicon.svg', 'favicon.png']) expect(existsSync(path.join(OUT, f)), f).toBe(true);
  });

  it('404 쪽은 검색에 나오지 않고 링크가 있는 쪽으로 이어져요', () => {
    const html = readOut('404.html');
    expect(html).toContain('<meta name="robots" content="noindex"');
    expect(html).not.toContain('rel="canonical"');
    const article = html.match(/<article[^>]*>([\s\S]*?)<\/article>/)[1];
    const links = [...article.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    expect(links).toHaveLength(3);
    for (const href of links) expect(built(`https://team-poppang.github.io${href}`), href).toBe(true);
  });

  it('사이트맵에 모든 쪽이 한 번씩 있어요', () => {
    const urls = [...readOut('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(urls.sort()).toEqual(pages().map((f) => `${SITE}/${f.slice(0, -'index.html'.length)}`).sort());
  });
});

describe('AI가 읽는 파일', () => {
  const components = JSON.parse(readOut('mcp.json')).components;

  it('llms.txt의 링크가 모두 빌드된 파일이고 모든 컴포넌트가 있어요', () => {
    const text = readOut('llms.txt');
    const links = [...text.matchAll(/\]\((https:[^)]+)\)/g)].map((m) => m[1]);
    for (const url of links) expect(built(url), url).toBe(true);
    for (const c of components) expect(links, c.id).toContain(`${SITE}/components/${c.id}.md`);
  });

  it('컴포넌트마다 네 플랫폼 예제가 든 마크다운이 있고, 배포 전이면 알려요', () => {
    for (const c of components) {
      const md = readOut(`components/${c.id}.md`);
      expect(md.startsWith(`# ${c.name}\n`), c.id).toBe(true);
      for (const label of ['SwiftUI', 'Compose', 'React Native', '웹']) expect(md, `${c.id} ${label}`).toContain(`\n## ${label}\n`);
      expect(md.includes('다음 버전'), c.id).toBe(c.guide.includes('다음 버전'));
    }
  });
});

describe('모든 쪽', () => {
  it('값이 글자로 잘못 찍힌 곳이 없어요', () => {
    for (const file of [...pages(), '404.html']) expect(readOut(file), file).not.toMatch(/\[object Object\]|>(undefined|NaN)</);
  });
});

describe('좋은 예와 나쁜 예', () => {
  it.each(['button', 'chip', 'dialog', 'toast'])('%s 쪽에 짝이 두 개 있고 그림은 누를 수 없어요', (id) => {
    const html = readOut(`components/${id}/index.html`);
    const cards = [...html.matchAll(/<figure[^>]*data-guide-card="(do|dont)"[^>]*>([\s\S]*?)<\/figure>/g)];
    expect(cards.map((c) => c[1])).toEqual(['do', 'dont', 'do', 'dont']);
    for (const [, , body] of cards) {
      expect(body).toMatch(/<div[^>]*class="guide-stage"[^>]*\binert\b/);
      expect(body).toMatch(/이렇게 쓰(세요|지 마세요)/);
      // 그림 자리에 진짜 컴포넌트가 그려져 있어요.
      const stage = body.slice(0, body.indexOf('<figcaption'));
      expect(stage).toMatch(id === 'toast' ? /role="status"/ : /<button/);
    }
  });
});

describe('접근성 · 단위', () => {
  it('접근성 쪽에 명암비 표 두 개와 누르는 영역 표가 있고 링크가 풀려요', () => {
    const html = readOut('foundations/accessibility/index.html');
    expect([...html.matchAll(/data-contrast="(app|web)"/g)].map((m) => m[1])).toEqual(['app', 'web']);
    const rows = [...html.matchAll(/<tr[^>]*data-tap-row="[^"]+"[^>]*>([\s\S]*?)<\/tr>/g)];
    expect(rows.length).toBeGreaterThan(20);
    for (const [, body] of rows) expect(built(new URL(body.match(/href="([^"]+)"/)[1], `${SITE}/foundations/accessibility/`).href)).toBe(true);
  });

  it('홈에 화면을 만드는 단위 네 가지가 작은 것부터 있고, 그림은 누를 수 없어요', () => {
    const html = readOut('index.html');
    const blocks = [...html.matchAll(/<li data-block="([^"]+)">([\s\S]*?)<\/li>/g)];
    expect(blocks.map((b) => b[1])).toEqual(['토큰', '컴포넌트', '패턴', '화면']);
    for (const [, name, body] of blocks) expect(body, name).toMatch(/<div class="block-stage" inert/);
    const { components, tokens } = JSON.parse(readOut('mcp.json'));
    expect(blocks[0][2]).toContain(`${tokens.length}개 보기`);
    expect(blocks[1][2]).toContain(`${components.length}개 보기`);
  });

  it('홈 아래쪽에 플랫폼 네 가지의 단위가 있어요', () => {
    const html = readOut('index.html');
    expect([...html.matchAll(/data-unit="([^"]+)"/g)].map((m) => m[1])).toEqual(['iOS', 'Android', 'React Native', '웹']);
    for (const text of ['PPTokens.Spacing.s20', '20pt', '20.dp', '1rem = 16px']) expect(html).toContain(text);
  });

  it('사양 표마다 단위 설명이 있어요', () => {
    for (const [id, count] of [['button', 2], ['toast', 1]]) expect(readOut(`components/${id}/index.html`).match(/class="pp-spec-unit"/g)).toHaveLength(count);
  });
});
