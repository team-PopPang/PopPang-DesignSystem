import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { sourceVersion } from './helpers/app-model.mjs';
import { run, tempRoot } from './helpers/temp-root.mjs';

const FILES = ['dist/ios/PPTokens.swift', 'dist/android/PPTokens.kt', 'dist/react-native/tokens.ts', 'dist/web/poppang-tokens.css', 'dist/web/poppang-tailwind4-theme.css', 'dist/json/tokens.json', 'dist/json/components.json', 'dist/web/poppang-components.css'];
const COMPONENT_FILES = FILES.slice(6);

describe('generate', () => {
  it('원천에서 dist 파일 8개를 만든다', () => {
    const dir = tempRoot();
    const r = run('generate', dir);
    expect(r.status, r.stderr).toBe(0);
    for (const f of FILES) expect(existsSync(`${dir}/${f}`), f).toBe(true);
    expect(readFileSync(`${dir}/dist/json/tokens.json`, 'utf8')).toContain(`"sourceVersion": "${sourceVersion()}"`);
    expect(readFileSync(`${dir}/dist/json/components.json`, 'utf8')).toContain(`"sourceVersion": "${sourceVersion()}"`);
  });

  it('components/가 없으면 컴포넌트 파일 없이 토큰 파일 6개만 만든다', () => {
    const dir = tempRoot();
    rmSync(`${dir}/components`, { recursive: true });
    const r = run('generate', dir);
    expect(r.status, r.stderr).toBe(0);
    for (const f of FILES.slice(0, 6)) expect(existsSync(`${dir}/${f}`), f).toBe(true);
    for (const f of COMPONENT_FILES) expect(existsSync(`${dir}/${f}`), f).toBe(false);
  });

  it('컴포넌트 스펙 검사가 실패하면 0이 아닌 종료 코드로 끝나고 dist를 쓰지 않는다', () => {
    const dir = tempRoot();
    const spec = `${dir}/components/web/button.yaml`;
    writeFileSync(spec, readFileSync(spec, 'utf8').replace('color: $color.role.brand-strong', 'color: $color.role.text-on-brand'));
    const r = run('generate', dir);
    expect(r.status).not.toBe(0);
    expect(r.stderr).toContain('component-ref-cross-set');
    expect(existsSync(`${dir}/dist`)).toBe(false);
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
