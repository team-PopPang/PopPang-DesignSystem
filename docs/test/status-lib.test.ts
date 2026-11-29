import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getStatus, parseStatus, STATES } from '../lib/status';

const md = readFileSync(new URL('../../STATUS.md', import.meta.url), 'utf8');

describe('status-lib', () => {
  it('STATUS.md를 10행 × 4열(iOS · Android · React Native · 웹)로 읽는다', () => {
    const rows = getStatus();
    expect(rows).toHaveLength(10);
    for (const r of rows) for (const v of [r.ios, r.android, r.reactNative, r.web]) expect(STATES).toContain(v);
    expect(rows.find((r) => r.item === '웹 세트')).toMatchObject({ ios: 'not-planned', web: 'ready' });
    expect(rows.find((r) => r.item === '컴포넌트')).toMatchObject({ ios: 'ready', android: 'ready', reactNative: 'ready', web: 'ready' });
  });

  it('상태 5개 밖 값이 있으면 실패한다', () => {
    expect(() => parseStatus(md.replace('| 웹 세트 | not-planned |', '| 웹 세트 | soon |'))).toThrow(/soon/);
  });

  it('행이 빠지면 실패한다', () => {
    const broken = md.split('\n').filter((l) => !l.startsWith('| MCP |')).join('\n');
    expect(() => parseStatus(broken)).toThrow(/MCP/);
  });
});
