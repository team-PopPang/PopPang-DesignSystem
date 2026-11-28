// README가 문서 사이트 명령 · 주소 · 고친 기획 링크를 담는지 봐요(R20).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const readme = readFileSync(fileURLToPath(new URL('../../README.md', import.meta.url)), 'utf8');

describe('readme-docs', () => {
  it('문서 사이트 명령과 주소가 있어요', () => {
    for (const cmd of ['npm run docs:dev', 'npm run docs:build', 'npm run docs:check']) expect(readme).toContain(cmd);
    expect(readme).toContain('https://team-poppang.github.io/poppang-design/');
    expect(readme).toContain('docs/');
  });

  it('기획 링크가 단계 폴더 경로(02_process) 대신 기능 이름으로 가리켜요', () => {
    expect(readme).not.toContain('02_process');
    expect(readme).toContain('design-system/01_design-system-tokens');
    expect(readme).toContain('design-system/02_design-docs-site');
  });
});
