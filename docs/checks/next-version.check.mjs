import { describe, it, expect } from 'vitest';
import { readOut } from './out.mjs';
import { listComponents } from '../lib/components.ts';
import { nextVersion, upcomingComponents } from '../lib/component-release.ts';

// 아직 배포하지 않은 컴포넌트에만 "다음 버전" 표시가 붙어요. 배포하면(원천 버전이 오르면) 모두 사라져요.
const upcoming = listComponents().filter((c) => nextVersion(c.id)).map((c) => c.id).sort();
const marked = (html, attr, tag) => [...html.matchAll(new RegExp(`<${tag} [^>]*${attr}="([^"]+)"[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))].filter((m) => m[2].includes('data-next-version=')).map((m) => m[1]).sort();

describe('next-version', () => {
  it('컴포넌트 쪽 머리의 표시가 아직 배포하지 않은 것에만 있고, 링크한 구현 코드 절이 있어요', () => {
    for (const { id } of listComponents()) {
      const html = readOut(`components/${id}/index.html`);
      expect(/data-next-version="([^"]+)"/.exec(html)?.[1] ?? null, id).toBe(nextVersion(id));
      if (nextVersion(id)) expect(html, id).toContain('id="구현-코드"');
    }
  });

  it('전체 보기와 구현 현황에도 같은 것에만 표시가 있어요', () => {
    expect(marked(readOut('components/overview/index.html'), 'data-overview-card', 'a')).toEqual(upcoming);
    expect(marked(readOut('components/status/index.html'), 'data-status-row', 'tr')).toEqual(upcoming);
  });

  it('설치 안내가 다음 버전마다 컴포넌트 이름을 알려요', () => {
    const html = readOut('get-started/installation/index.html');
    expect((html.match(/data-next-version=/g) ?? []).length).toBe(upcomingComponents().length);
    for (const { names } of upcomingComponents()) expect(html).toContain(names.join(' · '));
  });

  it('MCP 데이터가 아직 패키지에 없는 것을 AI에게 알려요', () => {
    const { components } = JSON.parse(readOut('mcp.json'));
    for (const c of components) expect(c.guide.startsWith('**다음 버전 '), c.id).toBe(Boolean(nextVersion(c.id)));
  });
});
