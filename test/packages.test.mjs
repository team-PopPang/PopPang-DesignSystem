import { describe, expect, it, beforeAll } from 'vitest';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { sourceVersion } from './helpers/app-model.mjs';
import { evalReactNative } from './helpers/rn-eval.mjs';

// npm 패키지 4개(D-61 · D-77 · D-86)를 임시 폴더에 만들어 봐요. npm test가 packages:build보다 먼저 돌아도 돼요(D-63).
const root = new URL('../', import.meta.url).pathname;
const PACKAGES = {
  web: { name: '@team-poppang/poppang-design-web', files: ['poppang-components.css', 'poppang-tokens.css', 'tokens.json'] },
  'tailwind4-theme': { name: '@team-poppang/poppang-design-tailwind4-theme', files: ['index.css'] },
  'react-native': { name: '@team-poppang/poppang-design-react-native', files: ['lib/tokens.d.ts', 'lib/tokens.js'] },
  react: { name: '@team-poppang/poppang-design-react', files: ['lib/Button.d.ts', 'lib/Button.js', 'lib/Chip.d.ts', 'lib/Chip.js', 'lib/index.d.ts', 'lib/index.js'] },
};
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

describe('packages', () => {
  let out;
  beforeAll(() => {
    out = mkdtempSync(path.join(os.tmpdir(), 'pp-pkg-'));
    const r = spawnSync(process.execPath, [`${root}scripts/prepare-packages.mjs`, '--out', out], { encoding: 'utf8' });
    expect(r.status, r.stderr).toBe(0);
  });

  it('네 패키지의 이름 · 버전 · 레지스트리 · 저장소가 맞아요', () => {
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
    expect(pkg.types).toBe('lib/index.d.ts');
    expect(pkg.sideEffects).toBe(false);
    expect(pkg.files).toEqual(['lib']);
    expect(pkg.peerDependencies?.react).toBe('^19');
    expect(pkg.peerDependencies?.['@team-poppang/poppang-design-web']).toBe(`^${sourceVersion()}`);
  });

  it('npm pack에 정해진 파일이 모두 들어가요', () => {
    for (const [dir, spec] of Object.entries(PACKAGES)) {
      const r = spawnSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: `${out}/${dir}`, encoding: 'utf8' });
      expect(r.status, r.stderr).toBe(0);
      const files = JSON.parse(r.stdout)[0].files.map((f) => f.path).sort();
      for (const f of spec.files) expect(files, `${dir}: ${f}`).toContain(f);
      if (dir === 'react') expect(files.filter((f) => f.startsWith('src/')), 'react: src는 넣지 않아요').toEqual([]);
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
