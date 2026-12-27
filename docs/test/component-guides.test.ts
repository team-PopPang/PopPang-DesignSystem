// 한글 이름(검색)과 좋은 예 · 나쁜 예(문서 · 검색 · MCP)의 원본 데이터예요.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COMPONENT_ALIASES } from '../lib/component-aliases';
import { COMPONENT_GUIDES, guideMarkdown } from '../lib/component-guides';
import { listComponents } from '../lib/components';
import { mcpData } from '../lib/mcp-data';

describe('component-aliases', () => {
  it('모든 컴포넌트에 한글 이름이 있어요', () => {
    expect(Object.keys(COMPONENT_ALIASES).sort()).toEqual(listComponents().map((c) => c.id).sort());
    for (const [id, names] of Object.entries(COMPONENT_ALIASES)) {
      expect(names.some((n) => /[가-힣]/.test(n)), id).toBe(true);
      expect(new Set(names).size, id).toBe(names.length);
    }
  });
});

describe('component-guides', () => {
  const pages = Object.keys(COMPONENT_GUIDES);

  it('글이 있는 컴포넌트의 문서가 그림을 불러와요', () => {
    for (const id of pages) expect(readFileSync(new URL(`../content/components/${id}.mdx`, import.meta.url), 'utf8'), id).toContain(`<DoDont id="${id}" />`);
  });

  it('key가 겹치지 않아요', () => {
    const keys = Object.values(COMPONENT_GUIDES).flatMap((pairs) => pairs.map((p) => p.key));
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('MCP 설명에 같은 글이 들어가요', () => {
    const data = mcpData();
    for (const id of pages) expect(data.components.find((c) => c.id === id)!.guide, id).toContain(guideMarkdown(id));
  });
});

describe('컴포넌트 문서', () => {
  it('커밋 번호와 앱의 소스 파일 이름을 적지 않아요', () => {
    for (const { id } of listComponents()) {
      const text = readFileSync(new URL(`../content/components/${id}.mdx`, import.meta.url), 'utf8');
      expect(text, id).not.toMatch(/`[0-9a-f]{7,40}`|\.swift`|\.kt`|origin\/main/);
    }
  });
});
