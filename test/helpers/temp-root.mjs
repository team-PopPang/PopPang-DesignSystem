import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = new URL('../../', import.meta.url).pathname;

// 원천(tokens · components)과 package.json만 임시 폴더에 복사한다.
export function tempRoot() {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'pp-ds-'));
  cpSync(`${root}tokens`, `${dir}/tokens`, { recursive: true });
  cpSync(`${root}components`, `${dir}/components`, { recursive: true });
  writeFileSync(`${dir}/package.json`, readFileSync(`${root}package.json`));
  return dir;
}

// 저장소의 scripts/<name>.mjs를 임시 폴더를 원천으로 삼아 실행한다.
export function run(name, dir) {
  return spawnSync(process.execPath, [`${root}scripts/${name}.mjs`, dir], { encoding: 'utf8' });
}
