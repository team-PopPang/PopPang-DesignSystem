import { describe, it, expect } from 'vitest';
import { getChangelog, parseChangelog } from '../lib/changelog';

describe('changelog-lib', () => {
  it('## X.Y.Z 절마다 버전과 항목을 읽어요', () => {
    const md = '# 변경 기록\n\n설명\n\n## 1.1.0\n\n- 둘\n- 셋 `코드`\n\n## 1.0.0\n\n- 하나\n';
    expect(parseChangelog(md)).toEqual([
      { version: '1.1.0', items: ['둘', '셋 `코드`'] },
      { version: '1.0.0', items: ['하나'] },
    ]);
  });

  it('절이 없거나 새것부터가 아니면 실패해요', () => {
    expect(() => parseChangelog('# 변경 기록\n')).toThrow();
    expect(() => parseChangelog('## 1.0.0\n- a\n## 1.1.0\n- b\n')).toThrow();
    expect(() => parseChangelog('## 1.0.0\n')).toThrow();
  });

  it('저장소 CHANGELOG.md는 0.10.0부터 0.1.0까지예요', () => {
    expect(getChangelog().map((e) => e.version)).toEqual(['0.10.0', '0.9.0', '0.8.0', '0.7.0', '0.6.0', '0.5.0', '0.4.0', '0.3.0', '0.2.0', '0.1.0']);
  });
});
