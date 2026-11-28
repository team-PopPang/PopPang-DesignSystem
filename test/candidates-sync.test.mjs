import { describe, expect, it } from 'vitest';
import { loadSet } from '../src/model/load.mjs';
import { parseCandidates } from './helpers/candidates.mjs';

const root = new URL('../', import.meta.url).pathname;
const rows = parseCandidates(`${root}analysis/candidates.md`);

// 원천은 후보 표에서 채택 · 수정한 행과 하나하나 같고, 제외한 행은 원천에 없다(R17).
function check(set) {
  const model = loadSet(`${root}tokens/${set}/`, set);
  const mine = rows.filter((r) => r.set === set);
  const taken = mine.filter((r) => r.verdict === '채택' || r.verdict === '수정');
  const dropped = mine.filter((r) => r.verdict === '제외');

  expect(taken.length).toBeGreaterThan(0);
  for (const r of taken) {
    const token = model.tokens.get(r.token);
    expect(token, `원천에 없음: ${r.token}`).toBeDefined();
    expect(Object.values(token.values).map(String), `값이 다름: ${r.token}`).toContain(r.proposed);
  }
  for (const r of dropped) expect(model.tokens.has(r.token), `제외했는데 원천에 있음: ${r.token}`).toBe(false);
  const listed = new Set(taken.map((r) => r.token));
  for (const id of model.tokens.keys()) expect(listed.has(id), `후보 표에 채택 행이 없음: ${id}`).toBe(true);
  for (const r of mine) expect(['채택', '수정', '제외'], `판정 값: ${r.token}`).toContain(r.verdict);
}

describe('candidates-sync', () => {
  it('앱 세트 원천이 후보 표와 같다', () => check('app'));
  it('웹 세트 원천이 후보 표와 같다', () => check('web'));
});
