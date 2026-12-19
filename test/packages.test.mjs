import { describe, expect, it, beforeAll } from 'vitest';
import { existsSync, mkdtempSync, readdirSync, readFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { sourceVersion } from './helpers/app-model.mjs';
import { evalReactNative } from './helpers/rn-eval.mjs';
import { FOUR } from './helpers/home-components.mjs';

// npm 패키지 5개(D-61 · D-77 · D-86 · D-107)를 임시 폴더에 만들어 봐요. npm test가 packages:build보다 먼저 돌아도 돼요(D-63).
const root = new URL('../', import.meta.url).pathname;
const PACKAGES = {
  web: { name: '@team-poppang/poppang-design-web', files: ['app-tokens.d.mts', 'app-tokens.mjs', 'poppang-components.css', 'poppang-tokens.css', 'tokens.json'] },
  'tailwind4-theme': { name: '@team-poppang/poppang-design-tailwind4-theme', files: ['index.css'] },
  'react-native': { name: '@team-poppang/poppang-design-react-native', files: ['lib/tokens.d.ts', 'lib/tokens.js'] },
  react: { name: '@team-poppang/poppang-design-react', files: ['lib/Button.d.ts', 'lib/Button.js', 'lib/Chip.d.ts', 'lib/Chip.js', 'lib/index.d.ts', 'lib/index.js', 'lib/app/PopPangTabBar.d.ts', 'lib/app/PopPangTabBar.js', 'lib/app/index.d.ts', 'lib/app/index.js'] },
  'react-native-components': {
    name: '@team-poppang/poppang-design-react-native-components',
    files: ['lib/PopPangButton.d.ts', 'lib/PopPangButton.js', 'lib/PopPangChip.d.ts', 'lib/PopPangChip.js', 'lib/index.d.ts', 'lib/index.js'],
  },
};
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

describe('packages', () => {
  let out;
  beforeAll(() => {
    out = mkdtempSync(path.join(os.tmpdir(), 'pp-pkg-'));
    const r = spawnSync(process.execPath, [`${root}scripts/prepare-packages.mjs`, '--out', out], { encoding: 'utf8' });
    expect(r.status, r.stderr).toBe(0);
    // tsc를 다섯 번 돌려요. 느린 CI에서는 기본 제한 10초를 넘을 수 있어요.
  }, 60_000);

  it('다섯 패키지의 이름 · 버전 · 레지스트리 · 저장소가 맞아요', () => {
    const version = sourceVersion();
    for (const [dir, spec] of Object.entries(PACKAGES)) {
      const pkg = readJson(`${root}packages/${dir}/package.json`);
      expect(pkg.name).toBe(spec.name);
      expect(pkg.name).toBe(pkg.name.toLowerCase());
      expect(pkg.name.startsWith('@team-poppang/')).toBe(true);
      expect(pkg.version, dir).toBe(version);
      expect(pkg.publishConfig?.registry).toBe('https://npm.pkg.github.com');
      expect(pkg.repository?.directory).toBe(`packages/${dir}`);
      expect(pkg.private).toBeUndefined();
    }
  });

  it('Tailwind 테마는 seed처럼 index.css를 내보내고 웹 패키지를 선택적 peer로 둬요', () => {
    const pkg = readJson(`${root}packages/tailwind4-theme/package.json`);
    expect(pkg.main).toBe('index.css');
    expect(pkg.exports?.['.']).toBe('./index.css');
    expect(pkg.peerDependencies?.['@team-poppang/poppang-design-web']).toBe(`^${sourceVersion()}`);
    expect(pkg.peerDependencies?.tailwindcss).toBe('4');
    expect(pkg.peerDependenciesMeta?.['@team-poppang/poppang-design-web']?.optional).toBe(true);
  });

  it('React 패키지는 ESM lib/와 타입을 exports로 내보내고 react · 웹 패키지를 peer로 둬요', () => {
    const pkg = readJson(`${root}packages/react/package.json`);
    expect(pkg.type).toBe('module');
    expect(pkg.exports?.['.']).toEqual({ types: './lib/index.d.ts', default: './lib/index.js' });
    expect(pkg.exports?.['./app']).toEqual({ types: './lib/app/index.d.ts', default: './lib/app/index.js' });
    expect(pkg.types).toBe('lib/index.d.ts');
    expect(pkg.sideEffects).toBe(false);
    expect(pkg.files).toEqual(['lib']);
    expect(pkg.peerDependencies?.react).toBe('^19');
    expect(pkg.peerDependencies?.['@team-poppang/poppang-design-web']).toBe(`^${sourceVersion()}`);
  });

  it('RN 컴포넌트 패키지는 CJS lib/와 타입을 main · types로 내고 토큰 · react · react-native를 peer로 둬요', () => {
    const pkg = readJson(`${root}packages/react-native-components/package.json`);
    expect(pkg.main).toBe('lib/index.js');
    expect(pkg.types).toBe('lib/index.d.ts');
    expect(pkg.exports).toBeUndefined();
    expect(pkg.type).toBeUndefined();
    expect(pkg.files).toEqual(['lib']);
    expect(pkg.peerDependencies).toEqual({
      '@team-poppang/poppang-design-react-native': `^${sourceVersion()}`,
      react: '^19',
      'react-native': '>=0.86.0',
    });
  });

  it('RN 컴포넌트 lib은 토큰 패키지를 이름으로 불러오고 두 컴포넌트를 내보내요', () => {
    const js = readFileSync(`${out}/react-native-components/lib/PopPangButton.js`, 'utf8');
    expect(js).toContain('require("@team-poppang/poppang-design-react-native")');
    expect(js).toContain('require("react/jsx-runtime")');
    const dts = readFileSync(`${out}/react-native-components/lib/index.d.ts`, 'utf8');
    for (const name of ['PopPangButton', 'PopPangChip', 'PopPangButtonVariant', 'PopPangButtonSize']) expect(dts).toContain(name);
    const index = readFileSync(`${out}/react-native-components/lib/index.js`, 'utf8');
    expect(index).toContain('require("./PopPangButton")');
  });

  it('React 패키지의 ./app은 컴포넌트 18개를 내보내고, 상대 경로에 확장자가 있고, 값은 웹 패키지에서 불러와요(9차)', () => {
    const dir = `${out}/react/lib/app`;
    const index = readFileSync(`${dir}/index.js`, 'utf8');
    for (const id of FOUR) expect(index, id).toContain(`./PopPang${id.split('-').map((x) => x[0].toUpperCase() + x.slice(1)).join('')}.js`);
    for (const f of readdirSync(dir)) {
      const text = readFileSync(`${dir}/${f}`, 'utf8');
      expect(text, f).not.toMatch(/from ['"]\.\/[^'"]*(?<!\.js)['"]/);
      expect(text, f).not.toContain('react-native');
    }
    expect(readFileSync(`${dir}/PopPangTag.js`, 'utf8')).toContain("from '@team-poppang/poppang-design-web/app-tokens.mjs'");
  });

  it('웹 패키지의 app-tokens.mjs는 앱 세트 값 객체와 같아요(9차)', async () => {
    const { ppTokens } = await import(`${out}/web/app-tokens.mjs`);
    expect(ppTokens).toEqual(await evalReactNative(readFileSync(`${root}dist/react-native/tokens.ts`, 'utf8')));
  });

  it('npm pack에 정해진 파일이 모두 들어가요', () => {
    for (const [dir, spec] of Object.entries(PACKAGES)) {
      const r = spawnSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: `${out}/${dir}`, encoding: 'utf8' });
      expect(r.status, r.stderr).toBe(0);
      const files = JSON.parse(r.stdout)[0].files.map((f) => f.path).sort();
      for (const f of spec.files) expect(files, `${dir}: ${f}`).toContain(f);
      if (dir === 'react') expect(files.filter((f) => f.startsWith('src/')), 'react: src는 넣지 않아요').toEqual([]);
      if (dir === 'react-native-components') expect(files.filter((f) => /\.tsx?$/.test(f) && !f.endsWith('.d.ts')), 'RN 컴포넌트: 소스는 넣지 않아요').toEqual([]);
    }
  });

  it('복사한 파일은 dist와 같고, Tailwind 테마는 dist 테마 파일과 같아요', () => {
    expect(readFileSync(`${out}/web/poppang-tokens.css`, 'utf8')).toBe(readFileSync(`${root}dist/web/poppang-tokens.css`, 'utf8'));
    expect(readFileSync(`${out}/web/tokens.json`, 'utf8')).toBe(readFileSync(`${root}dist/json/tokens.json`, 'utf8'));
    expect(readFileSync(`${out}/web/poppang-components.css`, 'utf8')).toBe(readFileSync(`${root}dist/web/poppang-components.css`, 'utf8'));
    expect(readFileSync(`${out}/tailwind4-theme/index.css`, 'utf8')).toBe(readFileSync(`${root}dist/web/poppang-tailwind4-theme.css`, 'utf8'));
  });

  it('RN 패키지의 CommonJS lib/tokens.js가 dist tokens.ts와 같은 ppTokens를 내요', async () => {
    expect(existsSync(`${out}/react-native/lib/tokens.d.ts`)).toBe(true);
    const require = createRequire(import.meta.url);
    const built = require(`${out}/react-native/lib/tokens.js`).ppTokens;
    const fromDist = await evalReactNative(readFileSync(`${root}dist/react-native/tokens.ts`, 'utf8'));
    expect(built).toEqual(fromDist);
    expect(built.sourceVersion).toBe(sourceVersion());
  });
});
