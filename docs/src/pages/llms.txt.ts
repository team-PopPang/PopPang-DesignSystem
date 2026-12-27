// AI 도구가 사이트를 읽을 때 먼저 보는 차례예요.
import type { APIContext } from 'astro';
import { listPages } from '../content/source';
import { llmsTxt } from '../../lib/llms';
import { mcpData } from '../../lib/mcp-data';
import { withSlash } from '../url';

export async function GET({ site }: APIContext) {
  const data = mcpData();
  const ids = new Set(data.components.map((c) => c.id));
  // 컴포넌트는 종류별로 따로 적어요.
  const pages = (await listPages())
    .filter((p) => !(p.slugs[0] === 'components' && ids.has(p.slugs[1] ?? '')))
    .map((p) => ({ title: p.data.title ?? '', description: p.data.description, url: new URL(withSlash(p.url), site).href }))
    .sort((a, b) => a.url.localeCompare(b.url));
  return new Response(llmsTxt(data, pages), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
