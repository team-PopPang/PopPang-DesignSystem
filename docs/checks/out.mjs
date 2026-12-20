// 빌드 결과(docs/out)를 읽는 도우미예요.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const OUT = fileURLToPath(new URL('../out/', import.meta.url));
export const BASE = '/PopPang-DesignSystem';

export function readOut(rel) {
  const file = path.join(OUT, rel);
  if (!existsSync(file)) throw new Error(`빌드 결과가 없어요: docs/out/${rel} (먼저 npm run docs:build)`);
  return readFileSync(file, 'utf8');
}
