import { describe, it, expect } from 'vitest';
import { readOut } from './out.mjs';
import { getStatus } from '../lib/status.ts';
import { displayValue, sameNameTokens } from '../lib/tokens.ts';

const strip = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const PLATFORMS = ['ios', 'android', 'reactNative', 'web'];

describe('rules-status', () => {
  it('플랫폼 지원 표 36칸이 STATUS.md와 같아요', () => {
    const html = readOut('platforms/index.html');
    const rows = [...html.matchAll(/<tr[^>]*data-status-row="([^"]+)"[^>]*>([\s\S]*?)<\/tr>/g)].map((m) => ({
      item: m[1],
      cells: Object.fromEntries(
        [...m[2].matchAll(/<td[^>]*data-platform="([^"]+)"[^>]*data-state="([^"]+)"[^>]*>([\s\S]*?)<\/td>/g)].map((c) => [
          c[1],
          { state: c[2], text: strip(c[3]) },
        ]),
      ),
    }));
    const status = getStatus();
    expect(rows.map((r) => r.item)).toEqual(status.map((s) => s.item));
    let count = 0;
    rows.forEach((row, i) => {
      for (const p of PLATFORMS) {
        expect(row.cells[p]?.state, `${row.item} ${p}`).toBe(status[i][p]);
        expect(row.cells[p]?.text).toContain(status[i][p]);
        count++;
      }
    });
    expect(count).toBe(36);
  });

  it('통일 규칙 쪽에 같은 이름 3쌍의 앱 · 웹 값이 나란히 있어요', () => {
    const html = readOut('foundations/unification/index.html');
    const pairs = sameNameTokens();
    expect(pairs).toHaveLength(3);
    for (const pair of pairs) {
      const m = html.match(new RegExp(`<tr[^>]*data-same-name="${pair.id.replace(/[.$]/g, '\\$&')}"[^>]*>([\\s\\S]*?)</tr>`));
      expect(m, pair.id).not.toBeNull();
      const text = strip(m[1]);
      const app = displayValue(pair.app);
      const web = displayValue(pair.web);
      expect(text.indexOf(app), `${pair.id} 앱 ${app}`).toBeGreaterThanOrEqual(0);
      expect(text.indexOf(web), `${pair.id} 웹 ${web}`).toBeGreaterThan(text.indexOf(app));
    }
  });

  it('설치 안내 쪽에 플랫폼 4개 제목과 3차 안내가 있어요', () => {
    const html = readOut('get-started/installation/index.html');
    const headings = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => strip(m[1]));
    for (const name of ['iOS', 'Android', 'React Native', '웹']) expect(headings).toContain(name);
    expect(strip(html)).toContain('3차');
  });
});
