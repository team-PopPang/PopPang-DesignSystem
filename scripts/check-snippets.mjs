import { mkdtempSync, readdirSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

// 문서 코드 탭의 앱 · 웹 코드가 컴파일되는지 봐요(R14 · R16, D-94).
//   node scripts/check-snippets.mjs          → 웹 · RN tsc (npm run snippets:check, CI ubuntu)
//   node scripts/check-snippets.mjs --swift  → SwiftUI typecheck (macOS 전용, 로컬 · release.yml swift job)
//   - 웹 예제(docs/examples/web): React 패키지 원본(packages/react/src)으로 풀어요.
//   - React Native 구현 · 예제(docs/registry/react-native · docs/examples/react-native): react-native 0.86 타입,
//     ppTokens는 dist/react-native/tokens.ts로 풀어요. 예제의 './PopPangButton'은 rootDirs로 registry를 봐요.
// --swift: dist/ios/PPTokens.swift를 PopPangDesign 모듈로 먼저 만들고(앱처럼 `import PopPangDesign`), 컴포넌트마다
//   registry + 그 컴포넌트 예제를 typecheck해요. 예제 파일 이름(preview.swift)이 컴포넌트끼리 같아서 한 번에 넣지 않아요(D-104).
// Kotlin은 Gradle :snippets 모듈이에요.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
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

if (process.argv.includes('--swift')) {
  if (process.platform !== 'darwin') {
    console.error('--swift는 macOS(Xcode)에서만 돌아요.');
    process.exit(1);
  }
  const sdk = spawnSync('xcrun', ['--sdk', 'iphonesimulator', '--show-sdk-path'], { encoding: 'utf8' }).stdout.trim();
  const base = ['-sdk', sdk, '-target', 'arm64-apple-ios17.0-simulator', '-swift-version', '5'];
  const run = (label, args) => {
    const out = spawnSync('xcrun', ['swiftc', ...base, ...args], { cwd: root, encoding: 'utf8' });
    if (out.status === 0) return console.log(`${label}: 통과`);
    failed = true;
    process.stderr.write(`${label}: 실패\n${out.stdout}${out.stderr}`);
  };
  run('PopPangDesign 모듈', ['-emit-module', '-module-name', 'PopPangDesign', '-emit-module-path', path.join(dir, 'PopPangDesign.swiftmodule'), r('dist/ios/PPTokens.swift')]);
  const registry = readdirSync(r('docs/registry/ios')).filter((f) => f.endsWith('.swift')).map((f) => r(`docs/registry/ios/${f}`));
  for (const component of readdirSync(r('docs/examples/ios')).sort()) {
    const examples = readdirSync(r(`docs/examples/ios/${component}`)).filter((f) => f.endsWith('.swift')).map((f) => r(`docs/examples/ios/${component}/${f}`));
    if (!failed) run(`swift ${component}`, ['-typecheck', '-I', dir, ...registry, ...examples]);
  }
  process.exit(failed ? 1 : 0);
}

// --swift는 npm 의존성 없이 돌아요(release.yml swift job). tsc는 여기서부터 찾아요.
const tsc = createRequire(path.join(root, 'packages/react/package.json')).resolve('typescript/bin/tsc');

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
