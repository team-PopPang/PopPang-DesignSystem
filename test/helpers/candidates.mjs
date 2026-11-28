import { readFileSync } from 'node:fs';

// analysis/candidates.md의 후보 표를 읽는다.
// 머리 줄이 `| 세트 | 토큰 |`로 시작하는 표만 읽고, 칸의 `값`을 꺼낸다.
export function parseCandidates(path) {
  const rows = [];
  let header = null;
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    if (!line.startsWith('|')) {
      header = null;
      continue;
    }
    const cells = line.slice(1, -1).split('|').map((c) => c.trim());
    if (cells[0] === '세트' && cells[1] === '토큰') {
      header = cells;
      continue;
    }
    if (!header || /^-+$/.test(cells[0])) continue;
    const row = Object.fromEntries(header.map((h, i) => [h, cells[i] ?? '']));
    rows.push({
      set: row['세트'],
      token: unquote(row['토큰']),
      proposed: unquote(row['제안 값']),
      verdict: row['판정'],
    });
  }
  return rows;
}

function unquote(cell) {
  const m = /^`(.*)`$/.exec(cell);
  return m ? m[1] : cell;
}
