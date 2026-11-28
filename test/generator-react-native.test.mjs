import { describe, expect, it } from 'vitest';
import { generateReactNative } from '../src/generators/react-native.mjs';
import { appModel, expected, sourceVersion } from './helpers/app-model.mjs';

describe('generator-react-native', () => {
  it('앱 세트에서 기대한 tokens.ts를 그대로 만든다', () => {
    expect(generateReactNative(appModel(), { version: sourceVersion() })).toBe(expected('tokens.ts'));
  });

  it('머리 주석에 생성 파일 안내와 원천 버전이 있고 as const 객체 하나를 내보낸다', () => {
    const out = generateReactNative(appModel(), { version: '9.9.9' });
    expect(out).toContain('생성 파일. 직접 고치지 않는다');
    expect(out).toContain('원천 버전 9.9.9');
    expect(out).toContain('export const ppTokens = {');
    expect(out).toContain('} as const;');
    expect(out).not.toMatch(/^import /m);
  });
});
