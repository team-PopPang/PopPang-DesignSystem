import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { loadComponents } from '../src/model/component.mjs';
import { parseComponentCandidates } from './helpers/component-candidates.mjs';

const root = new URL('../', import.meta.url).pathname;
const path = `${root}analysis/component-candidates.md`;

// 스펙 값은 후보 표에서 채택 · 수정한 행과 하나하나 같고, 제외한 행은 스펙에 없다(R4).
describe('component-candidates-sync', () => {
  const text = readFileSync(path, 'utf8');
  const rows = parseComponentCandidates(path);
  const { components } = loadComponents(root);
  const valueAt = (r) => {
    const c = components.find((x) => x.set === r.set && x.id === r.component);
    const [key, state] = r.definition.split(':');
    const [slot, prop] = r.property.split('.');
    return c?.definitions?.[key]?.[state]?.[slot]?.[prop];
  };

  it('머리에 사용자 판정 상태 줄이 있다', () => {
    expect(text).toMatch(/^- 판정 상태: 사용자 승인\(\d{4}-\d{2}-\d{2}\)/m);
  });

  it('판정 칸이 비거나 다른 값인 행이 없다', () => {
    expect(rows.length).toBeGreaterThan(0);
    for (const r of rows) expect(['채택', '수정', '제외'], `판정 값: ${r.id}`).toContain(r.verdict);
  });

  it('채택 · 수정 행은 스펙 값과 같고, 제외 행은 스펙에 없다', () => {
    for (const r of rows) {
      const v = valueAt(r);
      if (r.verdict === '제외') expect(v, `제외했는데 스펙에 있음: ${r.id}`).toBeUndefined();
      else expect(v === undefined ? undefined : String(v), `값이 다름: ${r.id}`).toBe(r.proposed);
    }
  });

  it('스펙의 모든 값에 채택 · 수정 행이 있다', () => {
    const listed = new Set(rows.filter((r) => r.verdict !== '제외').map((r) => r.id));
    for (const c of components) {
      for (const [key, states] of Object.entries(c.definitions)) {
        for (const [state, slots] of Object.entries(states)) {
          for (const [slot, props] of Object.entries(slots)) {
            for (const prop of Object.keys(props)) {
              const id = `${c.set}/${c.id} ${key}:${state} ${slot}.${prop}`;
              expect(listed.has(id), `후보 표에 행이 없음: ${id}`).toBe(true);
            }
          }
        }
      }
    }
  });
});
