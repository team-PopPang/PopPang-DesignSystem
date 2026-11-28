import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

// 한 세트(tokens/app/ 또는 tokens/web/)의 YAML을 읽어 원천 모델을 만든다.
// collections: 컬렉션 이름 → 모드 id 목록
// tokens: 토큰 id → { id, collection, values, platforms, set, file }
export function loadSet(dir, set) {
  const collections = new Map();
  const tokens = new Map();
  const files = [];

  for (const name of readdirSync(dir).filter((f) => f.endsWith('.yaml')).sort()) {
    const doc = parse(readFileSync(path.join(dir, name), 'utf8'));
    if (doc?.kind === 'TokenCollections') {
      for (const c of doc.data ?? []) collections.set(c.name, (c.modes ?? []).map((m) => m.id));
      continue;
    }
    if (doc?.kind !== 'Tokens') continue;
    const meta = doc.metadata ?? {};
    files.push({ file: name, set: meta.set, platforms: meta.platforms ?? [] });
    for (const [id, token] of Object.entries(doc.data?.tokens ?? {})) {
      tokens.set(id, {
        id,
        collection: doc.data.collection,
        values: token?.values ?? {},
        description: token?.description,
        platforms: meta.platforms ?? [],
        set: meta.set,
        file: name,
      });
    }
  }
  return { set, collections, tokens, files };
}
