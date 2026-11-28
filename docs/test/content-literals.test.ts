// MDX 쪽에 토큰 값(hex · px)을 직접 쓰지 않아요(R16, 1차 D-30). 값은 컴포넌트가 tokens.json에서 꺼내요.
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CONTENT = fileURLToPath(new URL('../content/', import.meta.url));

const HEX = /(?<![\w&])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})(?![\w-])/gi;
const PX = /(?<![\w.])\d+(?:\.\d+)?px(?![\w-])/gi;

export function findLiterals(text: string): string[] {
  return [...text.matchAll(HEX), ...text.matchAll(PX)].map((m) => m[0]);
}

function mdxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return mdxFiles(full);
    return entry.name.endsWith('.mdx') ? [full] : [];
  });
}

describe('content-literals', () => {
  it('고정 MDX 조각에서 hex · px를 잡아내요', () => {
    expect(findLiterals('브랜드 색은 #FF7A00이고 간격은 16px이에요.')).toEqual(['#FF7A00', '16px']);
    expect(findLiterals('<div style={{ color: "#fff", padding: "4.5px" }} />')).toEqual(['#fff', '4.5px']);
  });

  it('앵커 링크 · 토큰 id · 일반 낱말은 잡지 않아요', () => {
    expect(findLiterals('[두 세트](#두-세트) [표](#bad-row) `$dimension.s16` px 단위 16 px')).toEqual([]);
  });

  it('docs/content의 MDX에 hex · px 리터럴이 없어요', () => {
    const files = mdxFiles(CONTENT);
    expect(files.length).toBeGreaterThan(0);
    const found = files.flatMap((file) =>
      findLiterals(readFileSync(file, 'utf8')).map((lit) => `${path.relative(CONTENT, file)}: ${lit}`),
    );
    expect(found).toEqual([]);
  });
});
