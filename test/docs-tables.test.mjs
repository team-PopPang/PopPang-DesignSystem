import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { appModel, webModel } from './helpers/app-model.mjs';

const root = new URL('../', import.meta.url).pathname;
const read = (f) => (existsSync(`${root}${f}`) ? readFileSync(`${root}${f}`, 'utf8') : '');
const STATES = ['ready', 'in-progress', 'not-ready', 'deprecated', 'not-planned'];
const ROWS = ['토큰 원천', '앱 세트', '웹 세트', 'iOS 패키지', 'Android 패키지', 'React Native 패키지', 'npm 패키지', '문서 사이트', '컴포넌트', 'MCP'];

function statusTable(md) {
  const rows = {};
  for (const line of md.split('\n')) {
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length === 6 && ROWS.includes(cells[0])) rows[cells[0]] = { ios: cells[1], android: cells[2], reactNative: cells[3], web: cells[4] };
  }
  return rows;
}

describe('docs-tables', () => {
  it('TOKENS.md가 앱 세트와 웹 세트 토큰을 모두 담는다', () => {
    const tokens = read('TOKENS.md');
    for (const id of [...appModel().tokens.keys(), ...webModel().tokens.keys()]) expect(tokens, id).toContain(`\`${id}\``);
  });

  it('README 컴포넌트 표가 모든 컴포넌트를 한 번씩 담는다', () => {
    const readme = read('README.md');
    const table = readme.slice(readme.indexOf('| 종류 | 컴포넌트 |'), readme.indexOf('### 토큰'));
    const names = table.split('\n').slice(2).filter((l) => l.startsWith('|')).flatMap((l) => l.split('|')[2].split(',').map((n) => n.trim()));
    expect(names.sort()).toEqual(JSON.parse(read('dist/json/components.json')).components.map((c) => c.name).sort());
  });

  it('README · CONTRIBUTING · TOKENS의 목차와 문서 링크가 실제 제목 · 파일을 가리킨다', () => {
    const files = ['README.md', 'CONTRIBUTING.md', 'TOKENS.md'];
    const body = (f) => read(f).replace(/^ *```[\s\S]*?^ *```/gm, '');
    const slug = (t) => t.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
    const ids = Object.fromEntries(files.map((f) => [f, [...body(f).matchAll(/^#{1,6} (.+)$/gm)].map((m) => slug(m[1]))]));
    for (const f of files) {
      for (const [, href] of body(f).matchAll(/\]\((?!https?:)([^)]+)\)/g)) {
        const [file, hash] = href.split('#');
        const target = file || f;
        expect(existsSync(`${root}${target}`), `${f}: ${href}`).toBe(true);
        if (hash) expect(ids[target], `${f}: ${href}`).toContain(hash);
      }
    }
  });

  it('CONTRIBUTING.md에 생성 파일 규칙이, TOKENS.md에 AOS 차이 표가 있다', () => {
    expect(read('CONTRIBUTING.md')).toContain('생성 파일을 직접 고치지 않아요');
    expect(read('TOKENS.md')).toContain('#E06B00');
    expect(read('TOKENS.md')).toContain('mainGray1');
  });

  it('STATUS.md는 행마다 iOS · AOS · 웹 상태를 seed 상태 5개 안에서 가진다', () => {
    const rows = statusTable(read('STATUS.md'));
    expect(Object.keys(rows).sort()).toEqual([...ROWS].sort());
    for (const [name, r] of Object.entries(rows)) for (const v of Object.values(r)) expect(STATES, `${name}: ${v}`).toContain(v);
  });

  it('한 플랫폼 묶음에만 있는 행은 다른 열이 not-planned다', () => {
    const rows = statusTable(read('STATUS.md'));
    expect(rows['웹 세트']).toMatchObject({ ios: 'not-planned', android: 'not-planned', reactNative: 'not-planned', web: 'ready' });
    expect(rows['앱 세트']).toMatchObject({ ios: 'ready', android: 'ready', reactNative: 'ready', web: 'not-planned' });
    expect(rows['iOS 패키지']).toMatchObject({ android: 'not-planned', reactNative: 'not-planned', web: 'not-planned' });
    expect(rows['Android 패키지']).toMatchObject({ ios: 'not-planned', reactNative: 'not-planned', web: 'not-planned' });
    expect(rows['React Native 패키지']).toMatchObject({ ios: 'not-planned', android: 'not-planned', web: 'not-planned' });
    expect(rows['npm 패키지']).toMatchObject({ ios: 'not-planned', android: 'not-planned', reactNative: 'not-planned' });
  });
});
