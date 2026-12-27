// 검색 결과 줄의 순서를 정하는 순수 함수예요. 검색 상자와 검사가 같이 써요.
export interface SearchRow {
  id: string;
  url: string;
  type: string;
  content: string;
}

/** 색인에 넣는 한글 이름 줄의 앞말이에요. */
export const ALIAS_PREFIX = '다른 이름: ';

const plain = (text: string) => text.toLowerCase().replace(/\s+/g, '');

/** 제목이나 다른 이름이 찾는 말과 똑같은 쪽을 맨 앞으로 옮겨요. 나머지 순서는 그대로예요. */
export function exactFirst(rows: SearchRow[], query: string): SearchRow[] {
  const want = plain(query);
  const groups: SearchRow[][] = [];
  for (const row of rows) {
    if (row.type === 'page' || groups.length === 0) groups.push([row]);
    else groups.at(-1)!.push(row);
  }
  const names = (row: SearchRow) => (row.type === 'page' ? [row.content] : row.content.startsWith(ALIAS_PREFIX) ? row.content.slice(ALIAS_PREFIX.length).split(', ') : []);
  const exact = (group: SearchRow[]) => group.some((row) => names(row).some((name) => plain(name) === want));
  return [...groups.filter(exact), ...groups.filter((g) => !exact(g))].flat();
}
