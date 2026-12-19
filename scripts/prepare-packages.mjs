import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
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

// 웹: dist/react-native/tokens.ts(의존성 없는 앱 세트 값 객체) → ESM app-tokens.mjs + app-tokens.d.mts (9차)
// RN: dist/react-native/tokens.ts → CommonJS lib/tokens.js + lib/tokens.d.ts (D-65)
// typescript는 RN 패키지의 devDependency(5.9)를 써요. 루트 node_modules의 tsc는 docs 쪽 의존성이 가져온 다른 버전일 수 있어요.
// React: packages/react/src/*.tsx → ESM lib/*.js + lib/*.d.ts (D-86)
// RN 컴포넌트: docs/registry/react-native(직접 코딩 원문) → CommonJS lib/*.js + lib/*.d.ts (D-110).
// React ./app: docs/registry/web(직접 코딩 원문) → ESM lib/app/*.js + *.d.ts (9차)
//   토큰 패키지 타입은 방금 만든 <outRoot>/react-native/lib/tokens.d.ts로 풀어요. npm test가 packages:build보다 먼저 돌아도 돼요.
const tmp = mkdtempSync(path.join(os.tmpdir(), 'pp-prepare-'));
const write = (name, config) => {
  const file = path.join(tmp, `tsconfig.${name}.json`);
  writeFileSync(file, JSON.stringify(config));
  return file;
};
const project = (name) => {
  if (name === 'web') {
    copyFileSync(path.join(root, 'dist/react-native/tokens.ts'), path.join(tmp, 'app-tokens.mts'));
    return write('web', { compilerOptions: { module: 'esnext', moduleResolution: 'bundler', target: 'es2020', strict: true, declaration: true, types: [], rootDir: tmp }, files: [path.join(tmp, 'app-tokens.mts')] });
  }
  if (name === 'react/app') {
    return write('react-app', {
      extends: path.join(root, 'packages/react/tsconfig.json'),
      compilerOptions: {
        rootDir: path.join(root, 'docs/registry/web'),
        types: [],
        paths: { '@team-poppang/poppang-design-web/app-tokens.mjs': [path.join(outRoot, 'web', 'app-tokens.d.mts')] },
      },
      include: [],
      files: [path.join(root, 'docs/registry/web/index.ts')],
    });
  }
  if (name !== 'react-native-components') return path.join(root, 'packages', name, 'tsconfig.json');
  return write(name, {
    extends: path.join(root, 'packages', name, 'tsconfig.json'),
    compilerOptions: { paths: { '@team-poppang/poppang-design-react-native': [path.join(outRoot, 'react-native', 'lib', 'tokens.d.ts')] } },
  });
};
const OUT_DIR = { web: 'web', 'react/app': 'react/lib/app' };
const run = promisify(execFile);
const build = async (name) => {
  const owner = { web: 'react', 'react/app': 'react' }[name] ?? name;
  const tsc = createRequire(path.join(root, 'packages', owner, 'package.json')).resolve('typescript/bin/tsc');
  await run(process.execPath, [tsc, '-p', project(name), '--outDir', path.join(outRoot, OUT_DIR[name] ?? `${name}/lib`)]);
};
// 서로 기대지 않는 것끼리 함께 돌려요. 둘째 묶음은 첫째 묶음이 만든 토큰 타입(web · react-native)을 읽어요.
for (const names of [['web', 'react-native', 'react'], ['react/app', 'react-native-components']]) {
  for (const r of await Promise.allSettled(names.map(build))) {
    if (r.status === 'fulfilled') continue;
    process.stderr.write(`${r.reason.stdout ?? ''}${r.reason.stderr || r.reason.message}`);
    process.exitCode = r.reason.code || 1;
  }
  if (process.exitCode) process.exit();
}
// ESM 패키지 안의 상대 경로에는 확장자가 있어야 해요. 원문은 앱에 복사하기 쉽게 확장자 없이 둬요.
const appLib = path.join(outRoot, 'react', 'lib', 'app');
for (const file of readdirSync(appLib)) {
  const text = readFileSync(path.join(appLib, file), 'utf8');
  writeFileSync(path.join(appLib, file), text.replace(/(from ['"])(\.\/[^'".]+)(['"])/g, '$1$2.js$3'));
}
console.log(`패키지 5개를 ${path.relative(root, outRoot) || outRoot}에 채웠어요.`);
