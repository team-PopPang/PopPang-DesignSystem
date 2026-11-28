import { describe, it, expect } from 'vitest';
import { readOut } from './out.mjs';
import { getToken } from '../lib/tokens.ts';

function grids(html) {
  return [...html.matchAll(/<section[^>]*data-swatch-grid="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)].map((m) => ({
    name: m[1],
    cells: [...m[2].matchAll(/<figure[^>]*data-set="([^"]+)"[^>]*data-token-id="([^"]+)"[^>]*data-hex="([^"]+)"[^>]*>([\s\S]*?)<\/figure>/g)].map(
      (c) => ({ set: c[1], id: c[2], hex: c[3], body: c[4] }),
    ),
  }));
}

describe('color', () => {
  it('스와치 줄 3개가 앱 팔레트 13 · 앱 역할 14 · 웹 역할 12칸이에요', () => {
    const found = grids(readOut('foundations/color/index.html'));
    expect(found.map((g) => [g.name, g.cells.length])).toEqual([
      ['app-palette', 13],
      ['app-role', 14],
      ['web-role', 12],
    ]);
  });

  it('칸마다 토큰 id와 resolved hex가 tokens.json과 같고 화면에도 그 hex가 보여요', () => {
    const cells = grids(readOut('foundations/color/index.html')).flatMap((g) => g.cells);
    expect(cells).toHaveLength(39);
    for (const cell of cells) {
      const token = getToken(cell.set, cell.id);
      expect(token, `${cell.set} ${cell.id}`).toBeDefined();
      const hex = String(Object.values(token.resolved)[0]);
      expect(cell.hex).toBe(hex);
      expect(cell.body).toContain(hex);
      expect(cell.body).toContain(`background:${hex}`);
    }
  });
});
