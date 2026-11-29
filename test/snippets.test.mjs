import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { loadComponents, SET_PLATFORMS } from '../src/model/component.mjs';

// 앱 코드(복사해 쓰는 구현 · 예제)가 앱 세트 스펙을 따르는지 봐요(R14 · R15, D-85 · D-94).
const root = new URL('../', import.meta.url).pathname;
const EXT = { ios: 'swift', android: 'kt', 'react-native': 'tsx' };
const REGISTRY = {
  ios: ['PopPangButtonStyle.swift', 'PopPangChip.swift'],
  android: ['PopPangButton.kt', 'PopPangChip.kt'],
  'react-native': ['PopPangButton.tsx', 'PopPangChip.tsx'],
};
const { components } = loadComponents(root);
const appSpec = (id) => components.find((c) => c.set === 'app' && c.id === id);
const webExamples = (id) => readdirSync(`${root}docs/examples/web/${id}`).map((f) => f.replace(/\.tsx$/, '')).sort();
const read = (p) => readFileSync(p, 'utf8');
// 주석 · 문자열을 빼고 숫자만 본다.
const code = (text) => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '').replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`/g, '""');
// Kotlin 56.dp · 14.sp · 0.95f도 숫자로 세요.
const numbers = (text) => [...code(text).matchAll(/(?<![\w.$])(\d+(?:\.\d+)?)(?=f\b|\.dp\b|\.sp\b|(?![\w.]))/g)].map((m) => Number(m[1]));

// 스펙 값 중 숫자로 쓸 수 있는 것: 리터럴(39px · 0.95 · 100ms)과 토큰을 푼 값(5px · 14px)
function specNumbers(c) {
  const out = new Set([0, 1]);
  for (const states of Object.values(c.definitions))
    for (const slots of Object.values(states))
      for (const props of Object.values(slots))
        for (const v of Object.values(props)) {
          const n = parseFloat(String(v));
          if (!Number.isNaN(n)) out.add(n);
          if (String(v).endsWith('ms')) out.add(n / 1000);
        }
  return out;
}

describe('snippets', () => {
  it('앱 세트 platforms마다 구현 코드 파일이 있어요', () => {
    for (const id of ['button', 'chip']) {
      for (const p of appSpec(id).platforms) {
        expect(SET_PLATFORMS.app).toContain(p);
        for (const f of REGISTRY[p]) expect(existsSync(`${root}docs/registry/${p}/${f}`), `${p}/${f}`).toBe(true);
      }
    }
  });

  it('웹 예제마다 앱 세트 platforms의 예제 파일이 모두 있어요', () => {
    for (const id of ['button', 'chip']) {
      for (const p of appSpec(id).platforms) {
        const files = readdirSync(`${root}docs/examples/${p}/${id}`).map((f) => f.replace(new RegExp(`\\.${EXT[p]}$`), '')).sort();
        expect(files, `${p}/${id}`).toEqual(webExamples(id));
      }
    }
  });

  it('앱 코드에 hex 색이 없어요', () => {
    for (const p of Object.keys(EXT)) {
      for (const dir of [`docs/registry/${p}`, ...['button', 'chip'].map((id) => `docs/examples/${p}/${id}`)]) {
        for (const f of readdirSync(`${root}${dir}`)) {
          expect(code(read(`${root}${dir}/${f}`)), `${dir}/${f}`).not.toMatch(/#[0-9a-f]{3,8}\b|0x[0-9a-f]{6,8}/i);
        }
      }
    }
  });

  it('구현 코드의 숫자는 그 컴포넌트 앱 세트 스펙 값(0 · 1 포함) 안에 있어요', () => {
    for (const [p, files] of Object.entries(REGISTRY)) {
      for (const f of files) {
        const id = f.includes('Chip') ? 'chip' : 'button';
        const allowed = specNumbers(appSpec(id));
        const bad = numbers(read(`${root}docs/registry/${p}/${f}`)).filter((n) => !allowed.has(n));
        expect(bad, `${p}/${f}`).toEqual([]);
      }
    }
  });

  it('앱 예제는 패키지 이름으로 컴포넌트를 불러와요(D-113)', () => {
    const files = (p) => ['button', 'chip'].flatMap((id) => readdirSync(`${root}docs/examples/${p}/${id}`).map((f) => `${root}docs/examples/${p}/${id}/${f}`));
    for (const f of files('ios')) expect(read(f), f).toMatch(/^import PopPangDesignComponents$/m);
    for (const f of files('react-native')) {
      expect(read(f), f).toContain("from '@team-poppang/poppang-design-react-native-components'");
      expect(read(f), f).not.toMatch(/from '\.\/PopPang/);
    }
    for (const f of files('android')) expect(read(f), f).toMatch(/^import com\.poppang\.design\.components\./m);
  });

  it('구현 코드 머리 주석이 패키지로 쓰기와 직접 코딩을 함께 안내해요', () => {
    const pkg = { ios: 'PopPangDesignComponents', android: 'poppang-design-android-components', 'react-native': '@team-poppang/poppang-design-react-native-components' };
    for (const [p, files] of Object.entries(REGISTRY)) {
      for (const f of files) {
        const text = read(`${root}docs/registry/${p}/${f}`);
        expect(text, `${p}/${f}`).toContain(pkg[p]);
        expect(text, `${p}/${f}`).toContain('직접 코딩');
      }
    }
  });

  it('구현 코드는 토큰(PPTokens · PPColor · ppTokens)을 써요', () => {
    const token = { ios: 'PPTokens.', android: 'PPColor.', 'react-native': 'ppTokens.' };
    for (const [p, files] of Object.entries(REGISTRY)) for (const f of files) expect(read(`${root}docs/registry/${p}/${f}`), `${p}/${f}`).toContain(token[p]);
  });
});
