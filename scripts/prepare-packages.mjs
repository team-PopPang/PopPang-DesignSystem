import { copyFileSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

// npm 패키지 5개를 dist와 docs/registry에서 채워요(D-63 · D-86 · D-107). dist가 정본이고 복사본 · lib/은 git에 넣지 않아요.
//   node scripts/prepare-packages.mjs              → packages/* 안에 만들어요
//   node scripts/prepare-packages.mjs --out <폴더>  → <폴더>/<패키지>에 package.json과 함께 만들어요(테스트용)
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outIndex = process.argv.indexOf('--out');
const outRoot = outIndex === -1 ? path.join(root, 'packages') : path.resolve(process.argv[outIndex + 1]);
const inPlace = outIndex === -1;

const COPIES = {
  web: [
    ['dist/web/poppang-tokens.css', 'poppang-tokens.css'],
    ['dist/web/poppang-components.css', 'poppang-components.css'],
    ['dist/json/tokens.json', 'tokens.json'],
  ],
  'tailwind4-theme': [['dist/web/poppang-tailwind4-theme.css', 'index.css']],
  'react-native': [],
  react: [],
  'react-native-components': [],
};

for (const [name, copies] of Object.entries(COPIES)) {
  const dir = path.join(outRoot, name);
  mkdirSync(dir, { recursive: true });
  if (!inPlace) copyFileSync(path.join(root, 'packages', name, 'package.json'), path.join(dir, 'package.json'));
  for (const [from, to] of copies) copyFileSync(path.join(root, from), path.join(dir, to));
}

// RN: dist/react-native/tokens.ts → CommonJS lib/tokens.js + lib/tokens.d.ts (D-65)
// typescript는 RN 패키지의 devDependency(5.9)를 써요. 루트 node_modules의 tsc는 docs 쪽 의존성이 가져온 다른 버전일 수 있어요.
// React: packages/react/src/*.tsx → ESM lib/*.js + lib/*.d.ts (D-86)
// RN 컴포넌트: docs/registry/react-native(직접 코딩 원문) → CommonJS lib/*.js + lib/*.d.ts (D-110).
//   토큰 패키지 타입은 방금 만든 <outRoot>/react-native/lib/tokens.d.ts로 풀어요. npm test가 packages:build보다 먼저 돌아도 돼요.
const tmp = mkdtempSync(path.join(os.tmpdir(), 'pp-prepare-'));
const project = (name) => {
  if (name !== 'react-native-components') return path.join(root, 'packages', name, 'tsconfig.json');
  const file = path.join(tmp, 'tsconfig.react-native-components.json');
  writeFileSync(
    file,
    JSON.stringify({
      extends: path.join(root, 'packages', name, 'tsconfig.json'),
      compilerOptions: { paths: { '@team-poppang/poppang-design-react-native': [path.join(outRoot, 'react-native', 'lib', 'tokens.d.ts')] } },
    }),
  );
  return file;
};
for (const name of ['react-native', 'react', 'react-native-components']) {
  const tsc = createRequire(path.join(root, 'packages', name, 'package.json')).resolve('typescript/bin/tsc');
  const r = spawnSync(process.execPath, [tsc, '-p', project(name), '--outDir', path.join(outRoot, name, 'lib')], {
    encoding: 'utf8',
  });
  if (r.status !== 0) {
    process.stderr.write(r.stdout + r.stderr);
    process.exit(r.status ?? 1);
  }
}
console.log(`패키지 5개를 ${path.relative(root, outRoot) || outRoot}에 채웠어요.`);
