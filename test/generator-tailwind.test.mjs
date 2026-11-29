import { describe, expect, it } from 'vitest';
import { generateTailwindTheme } from '../src/generators/tailwind.mjs';
import { expected, sourceVersion, webModel } from './helpers/app-model.mjs';

// seed @seed-design/tailwind4-theme과 같은 형식(D-77): @theme 블록, 토큰 경로 이름 → var(--pp-*).
describe('generator-tailwind', () => {
  const out = generateTailwindTheme(webModel(), { version: sourceVersion() });

  it('웹 세트에서 기대한 poppang-tailwind4-theme.css를 그대로 만든다', () => {
    expect(out).toBe(expected('poppang-tailwind4-theme.css'));
  });

  it('웹 세트 토큰마다 접두 없는 이름 한 줄이 --pp-* 변수를 가리킨다', () => {
    const web = webModel();
    expect(web.tokens.size).toBe(14);
    for (const id of web.tokens.keys()) {
      const name = id.slice(1).replace(/\./g, '-');
      expect(out).toContain(`  --${name}: var(--pp-${name});`);
    }
    expect(out).toContain('--color-role-brand: var(--pp-color-role-brand);');
    expect(out).not.toMatch(/@theme inline/);
    expect(out).not.toMatch(/#[0-9a-f]{6}/i);
  });
});
