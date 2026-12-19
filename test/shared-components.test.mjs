import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { loadComponents } from '../src/model/component.mjs';
import { SHARED } from './helpers/home-components.mjs';

// 공용 컴포넌트(8차)의 iOS · Android · TypeScript 구현 코드가 스펙 값을 따르는지 봐요. 컴파일은 snippets:check · --swift · Gradle이 봐요.
const root = new URL('../', import.meta.url).pathname;
const EXT = { ios: 'swift', android: 'kt', typescript: 'tsx' };
const { components } = loadComponents(root);
const pascal = (id) => id.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('');
const source = (p, id) => readFileSync(`${root}docs/registry/${p}/PopPang${pascal(id)}.${EXT[p]}`, 'utf8');
const example = (p, id) => readFileSync(`${root}docs/examples/${p}/${id}/preview.${EXT[p]}`, 'utf8');
// 주석 · 문자열과, 아이콘을 그리는 코드(Canvas 블록 · svg)를 빼요. 아이콘 좌표는 스펙 값이 아니에요.
const code = (text) =>
  text
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '')
    .replace(/strokeWidth: \d/g, '')
    .replace(/^( *)Canvas\([\s\S]*?^\1\}/gm, (block) => block.split('{\n')[0])
    .replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`/g, '""');
const numbers = (text) => [...code(text).matchAll(/(?<![\w.$])(\d+(?:\.\d+)?)(?=f\b|\.dp\b|\.sp\b|(?![\w.]))/g)].map((m) => Number(m[1]));
function specNumbers(c) {
  const out = new Set([0, 1, 2]); // 2는 절반 나누기에 써요.
  for (const states of Object.values(c.definitions))
    for (const slots of Object.values(states))
      for (const props of Object.values(slots))
        for (const [prop, v] of Object.entries(props)) {
          const n = Math.abs(parseFloat(String(v)));
          if (!Number.isNaN(n)) out.add(n);
          if (String(v).endsWith('ms')) out.add(n / 1000);
          // 웹 굵기는 S-CoreDream 번호 × 100이에요.
          const weight = { light: 300, regular: 400, medium: 500, bold: 600, 'extra-bold': 700 }[String(v).split('.').pop()];
          if (prop === 'fontWeight' && weight) out.add(weight);
        }
  return out;
}

describe.each(SHARED)('shared-components: %s', (id) => {
  const spec = components.find((c) => c.set === 'app' && c.id === id);

  it.each(Object.keys(EXT))('%s 코드의 숫자가 스펙 값 안에 있고 hex 색이 없다', (p) => {
    const allowed = specNumbers(spec);
    expect(numbers(source(p, id)).filter((n) => !allowed.has(n))).toEqual([]);
    for (const text of [source(p, id), example(p, id)]) expect(code(text)).not.toMatch(/#[0-9a-f]{3,8}\b|0x[0-9a-f]{6,8}/i);
  });

  it('코드 머리에 스펙 파일과 직접 코딩 안내가 있고 토큰을 쓴다', () => {
    const token = { ios: 'PPTokens.', android: 'PPColor.', typescript: 'ppTokens.' };
    for (const p of Object.keys(EXT)) {
      expect(source(p, id), p).toContain(`components/app/${id}.yaml`);
      expect(source(p, id), p).toContain('직접 코딩');
      expect(source(p, id), p).toContain(token[p]);
    }
  });

  it('스펙이 가리키는 역할 색을 세 플랫폼 코드가 모두 쓴다', () => {
    const roles = new Set();
    const walk = (v) => (typeof v === 'object' ? Object.values(v).forEach(walk) : String(v).startsWith('$color.role.') && roles.add(String(v).slice(12).replace(/-(\w)/g, (_, c) => c.toUpperCase())));
    walk(spec.definitions);
    for (const role of roles) {
      expect(source('ios', id), role).toContain(`PPTokens.Role.${role}`);
      expect(source('android', id), role).toContain(`PPColor.${role}`);
      expect(source('typescript', id), role).toContain(`ppTokens.color.${role}`);
    }
  });
});
