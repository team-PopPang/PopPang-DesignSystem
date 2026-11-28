// 정적 검색 색인 하나(R15). 클라이언트는 useStaticSearch로 받아 브라우저에서 찾아요.
import { createSearchAPI } from 'fumadocs-core/search/server';
import { getSearchIndexes } from '../../content/source';

export async function GET() {
  const api = createSearchAPI('advanced', { indexes: await getSearchIndexes() });
  return api.staticGET();
}
