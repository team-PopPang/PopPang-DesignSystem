import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { loadComponents } from '../src/model/component.mjs';
import { FOUR } from './helpers/home-components.mjs';

// 홈 · 공용 컴포넌트 38개의 iOS · Android · React Native · 웹 구현 코드가 스펙 값을 따르는지 봐요(8차 · 9차 · 10차 · 11차). 컴파일은 snippets:check · --swift · Gradle이 봐요.
const root = new URL('../', import.meta.url).pathname;
const EXT = { ios: 'swift', android: 'kt', 'react-native': 'tsx', web: 'tsx' };
const { components } = loadComponents(root);
const pascal = (id) => id.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('');
const source = (p, id) => readFileSync(`${root}docs/registry/${p}/PopPang${pascal(id)}.${EXT[p]}`, 'utf8');
const example = (p, id) => readFileSync(`${root}docs/examples/${p}/${id}/preview.${EXT[p]}`, 'utf8');
// 주석 · 문자열과, 아이콘을 그리는 코드(이름이 Icon으로 끝나는 선언 · Canvas 블록)를 빼요. 아이콘 좌표는 스펙 값이 아니에요.
const code = (text) =>
  text
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '')
    .replace(/^(?:@Composable\n)?(?:private )?(?:const|function|fun|struct) \w*Icon\b[\s\S]*?^[)}\]];?$/gm, '')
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
          // 토큰에 없는 굵기(S-CoreDream 9)는 스펙에 번호로 적혀 있어요.
          if (prop === 'fontWeight' && !Number.isNaN(n)) out.add(n * 100);
        }
  return out;
}

describe.each(FOUR)('app-code: %s', (id) => {
  const spec = components.find((c) => c.set === 'app' && c.id === id);

  it.each(Object.keys(EXT))('%s 코드의 숫자가 스펙 값 안에 있고 hex 색이 없다', (p) => {
    const allowed = specNumbers(spec);
    expect(numbers(source(p, id)).filter((n) => !allowed.has(n))).toEqual([]);
    for (const text of [source(p, id), example(p, id)]) expect(code(text)).not.toMatch(/#[0-9a-f]{3,8}\b|0x[0-9a-f]{6,8}/i);
  });

  it('코드 머리에 스펙 파일과 직접 코딩 안내가 있고 토큰을 쓴다', () => {
    const token = { ios: /PPTokens\./, android: /PP(Color|Palette)\./, 'react-native': /ppTokens\./, web: /ppTokens\./ };
    const pkg = { ios: 'PopPangDesignComponents', android: 'poppang-design-android-components', 'react-native': '@team-poppang/poppang-design-react-native-components', web: '@team-poppang/poppang-design-react/app' };
    for (const p of Object.keys(EXT)) {
      expect(source(p, id), p).toContain(`components/app/${id}.yaml`);
      expect(source(p, id), p).toContain('직접 코딩');
      expect(source(p, id), p).toMatch(token[p]);
      expect(source(p, id), p).toContain(pkg[p]);
      expect(example(p, id), p).toMatch(p === 'android' ? /^import com\.poppang\.design\.components\./m : new RegExp(pkg[p]));
    }
  });

  it('스펙이 가리키는 색 토큰을 네 플랫폼 코드가 모두 쓴다', () => {
    const colors = new Set();
    const walk = (v) => {
      if (typeof v === 'object') return Object.values(v).forEach(walk);
      const m = /^\$color\.(role|palette)\.(.+)$/.exec(String(v));
      if (m) colors.add(`${m[1]} ${m[2].replace(/-(\w)/g, (_, c) => c.toUpperCase())}`);
    };
    walk(spec.definitions);
    for (const color of colors) {
      const [kind, name] = color.split(' ');
      const js = new RegExp(`ppTokens\\.${kind === 'role' ? 'color' : 'palette'}\\.${name}\\b`);
      expect(source('ios', id), color).toMatch(new RegExp(`PPTokens\\.${kind === 'role' ? 'Role' : 'Palette'}\\.${name}\\b`));
      expect(source('android', id), color).toMatch(new RegExp(`${kind === 'role' ? 'PPColor' : 'PPPalette'}\\.${name}\\b`));
      expect(source('react-native', id), color).toMatch(js);
      expect(source('web', id), color).toMatch(js);
    }
  });

  it('예제 이름이 네 플랫폼에서 같다', () => {
    const names = (p) => readdirSync(`${root}docs/examples/${p}/${id}`).map((f) => f.replace(/\.[^.]+$/, '')).sort();
    for (const p of Object.keys(EXT)) expect(names(p), p).toEqual(names('web'));
  });
});

describe('app-code: 패키지 진입점', () => {
  it('React Native와 웹 진입점이 38개를 모두 내보낸다', () => {
    for (const p of ['react-native', 'web']) {
      const index = readFileSync(`${root}docs/registry/${p}/index.ts`, 'utf8');
      for (const id of FOUR) expect(index, `${p} ${id}`).toContain(`from './PopPang${pascal(id)}'`);
    }
  });
});
