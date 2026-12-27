import { describe, expect, it } from 'vitest';
import { COLOR_PAIRS, colorPairs, contrast, contrastLevel, tapAreas } from '../lib/accessibility';
import { specRows } from '../lib/components';

describe('accessibility', () => {
  it('명암비를 WCAG 식으로 계산해요', () => {
    expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrast('#FFFFFF', '#FFFFFF')).toBe(1);
    expect(contrast('#777777', '#FFFFFF')).toBeCloseTo(4.478, 3);
    expect(contrast('#FF7A00', '#FFFFFF')).toBe(contrast('#FFFFFF', '#FF7A00'));
  });

  it('4.5에 조금 못 미치는 색은 본문 글자 기준을 넘지 못해요', () => {
    expect(contrastLevel(4.499)).toBe('large');
    expect(contrastLevel(4.5)).toBe('text');
    expect(contrastLevel(2.99)).toBe('low');
  });

  it('표에 적은 컴포넌트가 정말 그 색을 써요', () => {
    for (const { set, fg, bg, used } of COLOR_PAIRS)
      for (const id of used) {
        const refs = specRows(id, set).map((r) => r.ref);
        expect(refs, `${id} ${fg}`).toContain(fg);
        // 바탕이 화면 바탕이면 스펙에 적혀 있지 않을 수 있어요.
        if (bg !== '$color.role.background') expect(refs, `${id} ${bg}`).toContain(bg);
      }
  });

  it('명암비와 누르는 영역은 작은 것부터 나와요', () => {
    for (const set of ['app', 'web'] as const) {
      const ratios = colorPairs(set).map((p) => p.ratio);
      expect(ratios).toEqual([...ratios].sort((a, b) => a - b));
    }
    const sizes = tapAreas().map((t) => t.size);
    expect(sizes).toEqual([...sizes].sort((a, b) => a - b));
  });

  it('여백까지 더해 누르는 영역을 계산해요', () => {
    const size = (id: string, part: string) => tapAreas().find((t) => t.id === id && t.part === part)?.size;
    expect(size('icon-button', '버튼')).toBe(40);
    expect(size('keyword-chip', '지우기')).toBe(35);
    expect(size('button', '중간 크기')).toBe(44);
  });
});
