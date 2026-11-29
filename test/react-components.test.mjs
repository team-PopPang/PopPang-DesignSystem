import { beforeAll, describe, expect, it } from 'vitest';
import { mkdtempSync, symlinkSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

// React 패키지(D-86)를 임시 폴더에 빌드하고, 빌드한 lib/index.js를 그대로 불러 서버 렌더 마크업을 봐요(R7).
// hook을 쓰지 않아 renderToStaticMarkup(서버 컴포넌트와 같은 조건)으로 그려져야 해요.
const root = new URL('../', import.meta.url).pathname;
let Button;
let Chip;
let createElement;
let render;

beforeAll(async () => {
  const out = mkdtempSync(path.join(os.tmpdir(), 'pp-react-'));
  const r = spawnSync(process.execPath, [`${root}scripts/prepare-packages.mjs`, '--out', out], { encoding: 'utf8' });
  expect(r.status, r.stderr).toBe(0);
  // 빌드본이 react/jsx-runtime을 찾도록 저장소 node_modules를 이어 줘요.
  symlinkSync(`${root}node_modules`, `${out}/node_modules`);
  ({ Button, Chip } = await import(pathToFileURL(`${out}/react/lib/index.js`).href));
  ({ createElement } = await import('react'));
  ({ renderToStaticMarkup: render } = await import('react-dom/server'));
});

const html = (type, props, child = '확인') => render(createElement(type, props, child));

describe('react-components · Button', () => {
  it('기본은 primary · large이고 type="button"이에요', () => {
    expect(html(Button, {})).toBe('<button type="button" class="pp-button pp-button--variant_primary pp-button--size_large"><span class="pp-button__label">확인</span></button>');
  });

  it('variant · size가 클래스가 되고 className을 뒤에 붙여요', () => {
    const out = html(Button, { variant: 'outline', size: 'small', className: 'extra' });
    expect(out).toContain('class="pp-button pp-button--variant_outline pp-button--size_small extra"');
  });

  it('disabled를 button에 그대로 넘겨요', () => {
    expect(html(Button, { disabled: true })).toContain('disabled=""');
  });

  it('fullWidth면 가로를 채워요', () => {
    expect(html(Button, { fullWidth: true })).toContain('style="width:100%"');
  });
});

describe('react-components · Chip', () => {
  it('selected가 aria-pressed가 돼요', () => {
    expect(html(Chip, { selected: true })).toBe('<button type="button" aria-pressed="true" class="pp-chip"><span class="pp-chip__label">확인</span></button>');
    expect(html(Chip, {})).toContain('aria-pressed="false"');
  });
});
