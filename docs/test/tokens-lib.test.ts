import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  anchorId,
  displayValue,
  getToken,
  getTokens,
  sameNameTokens,
  sourceVersion,
  typographyStyles,
} from '../lib/tokens';

const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));

describe('tokens-lib', () => {
  it('두 세트 토큰 83개(앱 69 · 웹 14)를 읽는다', () => {
    expect(getTokens()).toHaveLength(83);
    expect(getTokens({ set: 'app' })).toHaveLength(69);
    expect(getTokens({ set: 'web' })).toHaveLength(14);
  });

  it('세트 · 종류 · 분류 · 접두사로 거른다', () => {
    expect(getTokens({ set: 'app', kind: 'color', category: 'palette' })).toHaveLength(13);
    expect(getTokens({ set: 'app', kind: 'color', category: 'role' })).toHaveLength(14);
    expect(getTokens({ set: 'web', kind: 'color', category: 'role' })).toHaveLength(12);
    expect(getTokens({ set: 'app', kind: 'dimension' })).toHaveLength(9);
    expect(getTokens({ set: 'app', idPrefix: '$font-weight.default.' })).toHaveLength(11);
  });

  it('첫 모드의 푼 값을 보여 준다', () => {
    expect(displayValue(getToken('app', '$color.role.brand')!)).toBe('#FF7A00');
    expect(displayValue(getToken('web', '$color.role.brand')!)).toBe('#E8503C');
    expect(displayValue(getToken('app', '$dimension.screen-horizontal')!)).toBe('15px');
  });

  it('이름이 같은 토큰은 brand · text-strong · font-family.base 3개다', () => {
    const same = sameNameTokens();
    expect(same.map((s) => s.id)).toEqual(['$color.role.brand', '$color.role.text-strong', '$font-family.base']);
    expect(displayValue(same[0].app)).toBe('#FF7A00');
    expect(displayValue(same[0].web)).toBe('#E8503C');
  });

  it('글자 스타일 11개를 크기 · 기본 굵기 · 행간 · 자간으로 묶는다', () => {
    const styles = typographyStyles();
    expect(styles).toHaveLength(11);
    expect(styles[0]).toMatchObject({ style: 'display', sizePx: 26, weight: 7, weightName: 'extra-bold' });
    expect(styles[0].lineHeightPx).toBeCloseTo(36.4);
    expect(styles[0].letterSpacingPx).toBeCloseTo(0.52);
    expect(styles.at(-1)).toMatchObject({ style: 'caption3', sizePx: 9, weight: 4 });
  });

  it('앵커 id는 83개 모두 다르고 세트를 담는다', () => {
    const ids = getTokens().map(anchorId);
    expect(new Set(ids).size).toBe(83);
    expect(anchorId(getToken('app', '$color.role.brand')!)).toBe('token-app-color-role-brand');
    expect(anchorId(getToken('web', '$color.role.brand')!)).toBe('token-web-color-role-brand');
  });

  it('원천 버전은 package.json version과 같다', () => {
    expect(sourceVersion()).toBe(pkg.version);
  });
});
