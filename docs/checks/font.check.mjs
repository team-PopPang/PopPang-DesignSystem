import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { OUT, BASE, readOut } from './out.mjs';

// 문서 글꼴 Pretendard(6차 D-34): 글꼴이 깔리지 않은 기기에서도 같게 보이도록 나눈 글꼴 파일을 사이트에 함께 실어요.
const css = () => {
  const dir = path.join(OUT, '_astro');
  return readdirSync(dir).filter((f) => f.endsWith('.css')).map((f) => readFileSync(path.join(dir, f), 'utf8')).join('\n');
};
const faces = () => [...css().matchAll(/@font-face\s*\{([^}]*)\}/g)].map((m) => m[1]).filter((b) => /font-family:\s*["']?Pretendard["']?\s*;/.test(b));
const local = (url) => path.join(OUT, decodeURI(url.startsWith(BASE) ? url.slice(BASE.length) : `/_astro/${url}`));

describe('font', () => {
  it('토큰 이름과 같은 "Pretendard" 글꼴 조각 92개가 있고 파일이 모두 사이트 안에 있어요', () => {
    const urls = faces().map((b) => /url\(["']?([^"')]+)["']?\)/.exec(b)?.[1] ?? '');
    expect(urls).toHaveLength(92);
    for (const url of urls) {
      expect(url, url).not.toMatch(/^(https?:)?\/\//);
      expect(existsSync(local(url)), url).toBe(true);
    }
  });

  it('글꼴이 오기 전에도 글자가 보이고, 쓰는 글자의 조각만 받아요', () => {
    expect(faces().length).toBeGreaterThan(0);
    for (const b of faces()) {
      expect(b).toMatch(/font-display:\s*swap/);
      expect(b).toMatch(/unicode-range:/);
    }
  });

  it('타이포 쪽에서 글꼴 라이선스 원문(SIL OFL 1.1)을 열 수 있어요', () => {
    const href = /<a[^>]*href="([^"]+LICENSE[^"]*\.txt)"/.exec(readOut('foundations/typography/index.html'))?.[1] ?? '';
    expect(href).not.toBe('');
    const text = readFileSync(local(href), 'utf8');
    expect(text).toContain('SIL OPEN FONT LICENSE Version 1.1');
    expect(text).toContain('Reserved Font Name Pretendard');
  });
});
