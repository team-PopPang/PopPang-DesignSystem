import { describe, expect, it } from 'vitest';
import { generateCss } from '../src/generators/css.mjs';
import { expected, sourceVersion, webModel } from './helpers/app-model.mjs';

describe('generator-css', () => {
  const out = generateCss(webModel(), { version: sourceVersion() });

  it('웹 세트에서 기대한 poppang-tokens.css를 그대로 만든다', () => {
    expect(out).toBe(expected('poppang-tokens.css'));
  });

  it('웹 세트 값과 이름 규칙(--pp-<종류>-<분류>-<이름>)을 쓴다', () => {
    expect(out).toContain('--pp-color-role-brand: #e8503c;');
    expect(out).toContain('--pp-color-role-page-background: #fbf7f2;');
    expect(out.match(/--pp-color-role-[a-z-]+:/g)).toHaveLength(12);
  });

  it('크기는 rem(÷16)이고 글꼴 패밀리를 낸다', () => {
    expect(out).toContain('--pp-radius-card: 1rem;');
    expect(out).toContain('--pp-font-family-base: "Pretendard";');
  });

  it('머리 주석에 생성 파일 안내와 원천 버전이 있고 :root 하나에 담는다', () => {
    const v = generateCss(webModel(), { version: '9.9.9' });
    expect(v).toContain('생성 파일. 직접 고치지 않는다');
    expect(v).toContain('원천 버전 9.9.9');
    expect(v.match(/:root\s*\{/g)).toHaveLength(1);
  });

  it('앱 세트 값과 굵기 숫자를 내지 않는다', () => {
    expect(out.toLowerCase()).not.toContain('#ff7a00');
    expect(out).not.toContain('font-weight');
  });
});
