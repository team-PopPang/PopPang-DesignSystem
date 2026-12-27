// 검색 엔진이 읽는 쪽 목록이에요.
import type { APIContext } from 'astro';
import { listPages } from '../content/source';
import { withSlash } from '../url';

export async function GET({ site }: APIContext) {
  const urls = (await listPages()).map((page) => new URL(withSlash(page.url), site).href).sort();
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'content-type': 'application/xml' } });
}
