import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { sourceVersion } from './helpers/app-model.mjs';
import { run, tempRoot } from './helpers/temp-root.mjs';

describe('check', () => {
  it('dist가 원천에서 다시 만든 결과와 같으면 종료 코드 0이다', () => {
    const dir = tempRoot();
    expect(run('generate', dir).status).toBe(0);
    const r = run('check', dir);
    expect(r.status, r.stderr).toBe(0);
  });

  it('dist 파일을 손으로 고치면 종료 코드 1이다', () => {
    const dir = tempRoot();
    run('generate', dir);
    const css = `${dir}/dist/web/poppang-tokens.css`;
    writeFileSync(css, readFileSync(css, 'utf8').replace('#e8503c', '#000000'));
    const r = run('check', dir);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('dist/web/poppang-tokens.css');
  });

  it('원천 버전이 바뀌었는데 dist를 다시 만들지 않으면 종료 코드 1이다', () => {
    const dir = tempRoot();
    run('generate', dir);
    const pkg = `${dir}/package.json`;
    writeFileSync(pkg, readFileSync(pkg, 'utf8').replace(`"version": "${sourceVersion()}"`, '"version": "99.0.0"'));
    expect(run('check', dir).status).toBe(1);
  });

  it('dist 파일이 없으면 종료 코드 1이다', () => {
    const dir = tempRoot();
    run('generate', dir);
    rmSync(`${dir}/dist/android/PPTokens.kt`);
    expect(run('check', dir).status).toBe(1);
  });
});
