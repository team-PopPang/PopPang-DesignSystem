import { describe, expect, it } from 'vitest';
import { generateSwift } from '../src/generators/swift.mjs';
import { appModel, expected, sourceVersion } from './helpers/app-model.mjs';

describe('generator-swift', () => {
  it('앱 세트에서 기대한 PPTokens.swift를 그대로 만든다', () => {
    expect(generateSwift(appModel(), { version: sourceVersion() })).toBe(expected('PPTokens.swift'));
  });

  it('머리 주석에 생성 파일 안내와 원천 버전이 있다', () => {
    const out = generateSwift(appModel(), { version: '9.9.9' });
    expect(out.split('\n').slice(0, 2).join('\n')).toContain('생성 파일. 직접 고치지 않는다');
    expect(out).toContain('원천 버전 9.9.9');
  });

  it('SwiftUI만 import 한다', () => {
    const imports = generateSwift(appModel(), { version: '0.1.0' }).split('\n').filter((l) => l.startsWith('import '));
    expect(imports).toEqual(['import SwiftUI']);
  });
});
