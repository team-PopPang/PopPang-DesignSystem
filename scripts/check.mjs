import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { build, rootFromArgs } from './generate.mjs';

// dist 파일(토큰 6개 + 컴포넌트 2개)이 원천에서 다시 만든 결과와 같은지 본다. 머리 주석 · $generated의 원천 버전도 비교한다.
const root = rootFromArgs();
const { errors, files } = build(root);
if (errors.length) {
  for (const e of errors) console.error(`${e.set} ${e.code} ${e.id}: ${e.message}`);
  console.error('원천 검사 실패');
  process.exit(1);
}
const stale = [];
for (const [rel, content] of Object.entries(files)) {
  const file = path.join(root, rel);
  if (!existsSync(file)) stale.push(`${rel} (없음)`);
  else if (readFileSync(file, 'utf8') !== content) stale.push(`${rel} (다름)`);
}
if (stale.length) {
  for (const s of stale) console.error(`원천과 다른 생성 파일: ${s}`);
  console.error('npm run generate로 다시 만들어요. 생성 파일은 직접 고치지 않아요.');
  process.exit(1);
}
console.log(`dist 파일 ${Object.keys(files).length}개가 원천과 같아요.`);
