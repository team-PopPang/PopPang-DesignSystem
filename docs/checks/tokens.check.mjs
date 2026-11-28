import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { OUT, readOut } from './out.mjs';
import { getTokens, anchorId } from '../lib/tokens.ts';
import { parseCandidates } from '../../test/helpers/candidates.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

describe('tokens', () => {
  it('/tokens/tokens.json이 dist/json/tokens.json과 바이트가 같아요', () => {
    const published = readFileSync(path.join(OUT, 'tokens/tokens.json'));
    const source = readFileSync(path.join(ROOT, 'dist/json/tokens.json'));
    expect(published.equals(source)).toBe(true);
  });

  it('토큰 레퍼런스 쪽에 (세트, id) 앵커가 83개 있어요', () => {
    const html = readOut('foundations/tokens/index.html');
    const anchors = [...html.matchAll(/<tr[^>]*\sid="(token-[^"]+)"/g)].map((m) => m[1]);
    const expected = getTokens().map(anchorId);
    expect(expected).toHaveLength(83);
    expect(new Set(anchors).size).toBe(anchors.length);
    expect([...anchors].sort()).toEqual([...expected].sort());
  });

  it('후보 표에서 제외한 행의 id는 어느 HTML에도 없어요', () => {
    const excluded = parseCandidates(path.join(ROOT, 'analysis/candidates.md'))
      .filter((row) => row.verdict === '제외')
      .map((row) => row.token);
    expect(excluded.length).toBeGreaterThan(0);
    const pages = htmlFiles(OUT).map((file) => [path.relative(OUT, file), readFileSync(file, 'utf8')]);
    const hits = [];
    for (const id of excluded) {
      const re = new RegExp(`${escape(id)}(?![a-z0-9-])`, 'i');
      for (const [name, html] of pages) if (re.test(html)) hits.push(`${name}: ${id}`);
    }
    expect(hits).toEqual([]);
  });
});
