import { mkdtempSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

// 문서 코드 탭의 TypeScript 코드가 컴파일되는지 봐요(R14 · R16, D-94). tsc만 해요.
//   - 웹 예제(docs/examples/web): React 패키지 원본(packages/react/src)으로 풀어요.
//   - React Native 구현 · 예제(docs/registry/react-native · docs/examples/react-native): react-native 0.86 타입,
//     ppTokens는 dist/react-native/tokens.ts로 풀어요. 예제의 './PopPangButton'은 rootDirs로 registry를 봐요.
// Swift는 macOS에서만 돌아서 여기 넣지 않아요(README의 swiftc 명령, release.yml swift job). Kotlin은 Gradle :snippets예요.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tsc = createRequire(path.join(root, 'packages/react/package.json')).resolve('typescript/bin/tsc');
const r = (p) => path.join(root, p);

const common = {
  strict: true,
  noEmit: true,
  skipLibCheck: true,
  target: 'es2022',
  module: 'esnext',
  moduleResolution: 'bundler',
  jsx: 'react-jsx',
  esModuleInterop: true,
  allowImportingTsExtensions: true,
};

const PROJECTS = {
  web: {
    compilerOptions: {
      ...common,
      lib: ['es2022', 'dom'],
      types: [],
      paths: { '@team-poppang/poppang-design-react': [r('packages/react/src/index.ts')] },
    },
    include: [r('docs/examples/web/**/*.tsx')],
  },
  'react-native': {
    compilerOptions: {
      ...common,
      lib: ['es2022'],
      types: ['react-native'],
      typeRoots: [r('node_modules/@types'), r('node_modules')],
      rootDirs: [r('docs/registry/react-native'), r('docs/examples/react-native/button'), r('docs/examples/react-native/chip')],
      paths: { '@team-poppang/poppang-design-react-native': [r('dist/react-native/tokens.ts')] },
    },
    include: [r('docs/registry/react-native/**/*.tsx'), r('docs/examples/react-native/**/*.tsx')],
  },
};

const dir = mkdtempSync(path.join(os.tmpdir(), 'pp-snippets-'));
let failed = false;
for (const [name, config] of Object.entries(PROJECTS)) {
  const file = path.join(dir, `tsconfig.${name}.json`);
  writeFileSync(file, JSON.stringify(config, null, 2));
  const out = spawnSync(process.execPath, [tsc, '-p', file], { cwd: root, encoding: 'utf8' });
  if (out.status === 0) {
    console.log(`${name}: tsc 통과`);
  } else {
    failed = true;
    process.stderr.write(`${name}: tsc 실패\n${out.stdout}${out.stderr}`);
  }
}
process.exit(failed ? 1 : 0);
