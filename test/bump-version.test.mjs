import { describe, expect, it } from 'vitest';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { sourceVersion } from './helpers/app-model.mjs';

// scripts/bump-version.mjs(R19)를 저장소 사본에서 돌려 봐요. 실제 저장소 파일은 건드리지 않아요.
const root = new URL('../', import.meta.url).pathname;
const PKGS = ['web', 'tailwind4-theme', 'react-native', 'react', 'react-native-components'];
const DIST = ['dist/ios/PPTokens.swift', 'dist/android/PPTokens.kt', 'dist/react-native/tokens.ts', 'dist/web/poppang-tokens.css', 'dist/web/poppang-tailwind4-theme.css', 'dist/json/tokens.json', 'dist/json/components.json', 'dist/web/poppang-components.css'];
const EXPECTED = { 'dist/ios/PPTokens.swift': 'PPTokens.swift', 'dist/android/PPTokens.kt': 'PPTokens.kt', 'dist/react-native/tokens.ts': 'tokens.ts', 'dist/web/poppang-tokens.css': 'poppang-tokens.css', 'dist/web/poppang-tailwind4-theme.css': 'poppang-tailwind4-theme.css', 'dist/json/tokens.json': 'tokens.json', 'dist/json/components.json': 'components.json', 'dist/web/poppang-components.css': 'poppang-components.css' };
const read = (dir, f) => readFileSync(path.join(dir, f), 'utf8');
const json = (dir, f) => JSON.parse(read(dir, f));

function copyRepo(changelog) {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'pp-bump-'));
  for (const f of ['package.json', 'package-lock.json', 'docs/package.json', ...PKGS.map((p) => `packages/${p}/package.json`)]) {
    mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
    cpSync(path.join(root, f), path.join(dir, f));
  }
  cpSync(path.join(root, 'tokens'), path.join(dir, 'tokens'), { recursive: true });
  cpSync(path.join(root, 'components'), path.join(dir, 'components'), { recursive: true });
  cpSync(path.join(root, 'test/expected'), path.join(dir, 'test/expected'), { recursive: true });
  writeFileSync(path.join(dir, 'CHANGELOG.md'), changelog);
  return dir;
}
const bump = (dir, arg) => spawnSync(process.execPath, [`${root}scripts/bump-version.mjs`, arg, '--root', dir], { encoding: 'utf8' });

describe('bump-version', () => {
  it('9.9.9로 올리면 버전 · lock · peer · dist 8파일 · expected 버전 줄이 함께 바뀌어요', () => {
    const dir = copyRepo('# 변경 기록\n\n## 9.9.9\n\n- 시험\n');
    const docsBefore = read(dir, 'docs/package.json');
    const r = bump(dir, '9.9.9');
    expect(r.status, r.stderr).toBe(0);
    expect(json(dir, 'package.json').version).toBe('9.9.9');
    for (const p of PKGS) expect(json(dir, `packages/${p}/package.json`).version, p).toBe('9.9.9');
    for (const p of ['tailwind4-theme', 'react']) expect(json(dir, `packages/${p}/package.json`).peerDependencies['@team-poppang/poppang-design-web'], p).toBe('^9.9.9');
    expect(json(dir, 'packages/react-native-components/package.json').peerDependencies['@team-poppang/poppang-design-react-native']).toBe('^9.9.9');
    const lock = json(dir, 'package-lock.json');
    expect(lock.version).toBe('9.9.9');
    expect(lock.packages[''].version).toBe('9.9.9');
    for (const p of PKGS) expect(lock.packages[`packages/${p}`].version, p).toBe('9.9.9');
    for (const p of ['tailwind4-theme', 'react']) expect(lock.packages[`packages/${p}`].peerDependencies['@team-poppang/poppang-design-web'], p).toBe('^9.9.9');
    expect(lock.packages['packages/react-native-components'].peerDependencies['@team-poppang/poppang-design-react-native']).toBe('^9.9.9');
    expect(read(dir, 'docs/package.json')).toBe(docsBefore);
    for (const f of DIST) {
      expect(read(dir, f), f).toContain('9.9.9');
      expect(read(dir, f), f).not.toContain(sourceVersion());
      expect(read(dir, `test/expected/${EXPECTED[f]}`), f).toBe(read(dir, f));
    }
  });

  it('minor는 지금 버전의 다음 minor예요', () => {
    const [major, minor] = sourceVersion().split('.').map(Number);
    const next = `${major}.${minor + 1}.0`;
    const dir = copyRepo(`## ${next}\n`);
    const r = bump(dir, 'minor');
    expect(r.status, r.stderr).toBe(0);
    expect(json(dir, 'package.json').version).toBe(next);
  });

  it('CHANGELOG에 그 버전 절이 없으면 아무것도 바꾸지 않고 종료 코드 1이에요', () => {
    const dir = copyRepo('# 변경 기록\n\n## 0.0.1\n');
    const before = read(dir, 'package.json');
    const r = bump(dir, '9.9.9');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('CHANGELOG');
    expect(read(dir, 'package.json')).toBe(before);
  });

  it('--root 없이 저장소 안에서 돌려도 첫 인자를 버전으로 읽어요', () => {
    const [major, minor] = sourceVersion().split('.').map(Number);
    const next = `${major}.${minor + 1}.0`;
    const dir = copyRepo(`## ${next}\n`);
    // 스크립트를 사본에 복사해 사본을 저장소 루트로 삼게 해요(실제 저장소는 건드리지 않음).
    cpSync(path.join(root, 'scripts'), path.join(dir, 'scripts'), { recursive: true });
    cpSync(path.join(root, 'src'), path.join(dir, 'src'), { recursive: true });
    cpSync(path.join(root, 'node_modules/yaml'), path.join(dir, 'node_modules/yaml'), { recursive: true });
    const r = spawnSync(process.execPath, [path.join(dir, 'scripts/bump-version.mjs'), 'minor'], { encoding: 'utf8' });
    expect(r.status, r.stderr).toBe(0);
    expect(json(dir, 'package.json').version).toBe(next);
    expect(json(root, 'package.json').version).toBe(sourceVersion());
  });

  it('지금과 같거나 형식이 틀린 버전은 종료 코드 1이에요', () => {
    const dir = copyRepo(`## ${sourceVersion()}\n`);
    expect(bump(dir, sourceVersion()).status).toBe(1);
    expect(bump(dir, 'v1').status).toBe(1);
  });
});
