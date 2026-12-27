// content collection → fumadocs loader. 사이드바(page tree)와 검색 색인이 여기서 나와요.
import { getCollection } from 'astro:content';
import { loader } from 'fumadocs-core/source';
import type { AdvancedIndex } from 'fumadocs-core/search/server';
import { toFumadocsSource } from '@fumadocs/astro/source';
import { BASE, withSlash } from '../url';
import { COMPONENT_ALIASES } from '../../lib/component-aliases';
import { COMPONENT_GUIDES } from '../../lib/component-guides';
import { ALIAS_PREFIX } from '../../lib/search-rows';
import { anchorId, getTokens } from '../../lib/tokens';

async function createSource() {
  const [pages, meta] = await Promise.all([getCollection('docs'), getCollection('docs-meta')]);
  return loader(toFumadocsSource(pages, meta), { baseUrl: BASE || '/' });
}

let cached: ReturnType<typeof createSource> | undefined;
export function getSource() {
  return (cached ??= createSource());
}

export async function listPages() {
  return (await getSource()).getPages();
}

export async function getPageTree() {
  return (await getSource()).getPageTree();
}

/** 본문에 없는 말(한글 이름 · 비슷한 말, 좋은 예와 나쁜 예의 글)을 컴포넌트 쪽 색인에 더해요. */
function extraContents(slugs: string[]) {
  const [section, id] = slugs;
  if (section !== 'components' || !id) return [];
  const aliases = COMPONENT_ALIASES[id];
  const guides = COMPONENT_GUIDES[id] ?? [];
  return [...(aliases ? [`${ALIAS_PREFIX}${aliases.join(', ')}`] : []), ...guides.flatMap((g) => [g.do, g.dont])].map((content) => ({ heading: undefined, content }));
}

/** 쪽 색인 + 토큰 83개 색인(D-45). 토큰은 레퍼런스 쪽 해당 행 앵커로 가요. */
export async function getSearchIndexes(): Promise<AdvancedIndex[]> {
  const pages = await listPages();
  const pageIndexes = await Promise.all(
    pages.map(async (page) => {
      const { structuredData } = await page.data.load();
      return {
        id: page.url,
        title: page.data.title ?? '',
        description: page.data.description,
        url: withSlash(page.url),
        structuredData: { ...structuredData, contents: [...extraContents(page.slugs), ...structuredData.contents] },
      } satisfies AdvancedIndex;
    }),
  );
  const tokenIndexes = getTokens().map(
    (token) =>
      ({
        id: `token:${token.set}:${token.id}`,
        title: token.id,
        description: token.description ?? undefined,
        breadcrumbs: ['토큰 레퍼런스', token.set === 'app' ? '앱 세트' : '웹 세트'],
        url: `${BASE}/foundations/tokens/#${anchorId(token)}`,
        structuredData: {
          headings: [],
          contents: [
            {
              heading: undefined,
              content: Object.values(token.names)
                .filter((name): name is string => Boolean(name))
                .join(' '),
            },
          ],
        },
      }) satisfies AdvancedIndex,
  );
  return [...pageIndexes, ...tokenIndexes];
}
