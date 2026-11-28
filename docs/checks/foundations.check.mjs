import { describe, it, expect } from 'vitest';
import { readOut } from './out.mjs';
import { getTokens, typographyStyles } from '../lib/tokens.ts';

const rowIds = (html) => [...html.matchAll(/<tr[^>]*\sid="(token-[^"]+)"/g)].map((m) => m[1]);
const tokenIds = (html) => new Set([...html.matchAll(/<code[^>]*>(\$[a-z0-9.-]+)<\/code>/g)].map((m) => m[1]));

describe('foundations', () => {
  it('타이포 쪽에 스타일 11개가 이름 · 크기 · 굵기와 함께 있어요', () => {
    const html = readOut('foundations/typography/index.html');
    const rows = [...html.matchAll(/<tr[^>]*data-type-style="([^"]+)"[^>]*>([\s\S]*?)<\/tr>/g)].map((m) => ({
      style: m[1],
      body: m[2],
    }));
    const styles = typographyStyles();
    expect(styles).toHaveLength(11);
    expect(rows.map((r) => r.style)).toEqual(styles.map((s) => s.style));
    rows.forEach((row, i) => {
      const s = styles[i];
      expect(row.body).toContain(`${s.sizePx}px`);
      expect(row.body).toContain(`${s.weightName} ${s.weight}`);
      expect(row.body).toContain(`font-size:${s.sizePx}px`);
      expect(row.body).toContain(`font-weight:${s.weight * 100}`);
    });
  });

  it('간격 쪽에 앱 dimension 토큰 9개가 있어요', () => {
    const ids = tokenIds(readOut('foundations/spacing/index.html'));
    const expected = getTokens({ set: 'app', kind: 'dimension' }).map((t) => t.id);
    expect(expected).toHaveLength(9);
    for (const id of expected) expect(ids.has(id), id).toBe(true);
  });

  it('반경 쪽에 앱 3 · 웹 1 반경 토큰 행이 있어요', () => {
    const rows = rowIds(readOut('foundations/radius/index.html'));
    expect(rows.sort()).toEqual(
      ['token-app-radius-small', 'token-app-radius-medium', 'token-app-radius-large', 'token-web-radius-card'].sort(),
    );
  });
});
