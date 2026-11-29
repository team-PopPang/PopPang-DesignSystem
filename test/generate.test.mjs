import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { sourceVersion } from './helpers/app-model.mjs';
import { run, tempRoot } from './helpers/temp-root.mjs';

const FILES = ['dist/ios/PPTokens.swift', 'dist/android/PPTokens.kt', 'dist/react-native/tokens.ts', 'dist/web/poppang-tokens.css', 'dist/web/poppang-tailwind4-theme.css', 'dist/json/tokens.json'];

describe('generate', () => {
  it('원천에서 dist 파일 6개를 만든다', () => {
    const dir = tempRoot();
    const r = run('generate', dir);
    expect(r.status, r.stderr).toBe(0);
    for (const f of FILES) expect(existsSync(`${dir}/${f}`), f).toBe(true);
    expect(readFileSync(`${dir}/dist/json/tokens.json`, 'utf8')).toContain(`"sourceVersion": "${sourceVersion()}"`);
  });

  it('원천 검사가 실패하면 0이 아닌 종료 코드로 끝나고 dist를 쓰지 않는다', () => {
    const dir = tempRoot();
    const color = `${dir}/tokens/app/color.yaml`;
    writeFileSync(color, readFileSync(color, 'utf8').replace('theme-light: $color.palette.main-orange', 'theme-light: $color.palette.not-here'));
    const r = run('generate', dir);
    expect(r.status).not.toBe(0);
    expect(r.stderr).toContain('alias-missing');
    expect(existsSync(`${dir}/dist`)).toBe(false);
  });
});
