import { readFileSync } from 'node:fs';

// analysis/component-candidates.md의 후보 표를 읽는다.
// 머리 줄이 `| 컴포넌트 | 세트 | 정의 키 |`로 시작하는 표만 읽는다.
export function parseComponentCandidates(path) {
  const rows = [];
  let header = null;
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    if (!line.startsWith('|')) {
      header = null;
      continue;
    }
    const cells = line.slice(1, -1).split('|').map((c) => c.trim());
    if (cells[0] === '컴포넌트' && cells[1] === '세트' && cells[2] === '정의 키') {
      header = cells;
      continue;
    }
    if (!header || /^-+$/.test(cells[0])) continue;
    const row = Object.fromEntries(header.map((h, i) => [h, cells[i] ?? '']));
    const r = {
      component: unquote(row['컴포넌트']),
      set: row['세트'],
      definition: unquote(row['정의 키']),
      property: unquote(row['슬롯.속성']),
      proposed: unquote(row['제안 값']),
      verdict: row['판정'],
    };
    r.id = `${r.set}/${r.component} ${r.definition} ${r.property}`;
    rows.push(r);
  }
  return rows;
}

function unquote(cell) {
  const m = /^`(.*)`$/.exec(cell);
  return m ? m[1] : cell;
}
