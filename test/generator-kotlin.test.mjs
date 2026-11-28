import { describe, expect, it } from 'vitest';
import { generateKotlin } from '../src/generators/kotlin.mjs';
import { appModel, expected, sourceVersion } from './helpers/app-model.mjs';

describe('generator-kotlin', () => {
  it('앱 세트에서 기대한 PPTokens.kt를 그대로 만든다', () => {
    expect(generateKotlin(appModel(), { version: sourceVersion() })).toBe(expected('PPTokens.kt'));
  });

  it('패키지는 com.poppang.design.tokens이고 머리 주석에 원천 버전이 있다', () => {
    const out = generateKotlin(appModel(), { version: '9.9.9' });
    expect(out).toContain('package com.poppang.design.tokens');
    expect(out).toContain('원천 버전 9.9.9');
    expect(out).not.toContain('com.poppang.PopPang');
  });
});
