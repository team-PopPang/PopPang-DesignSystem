import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// 원천 버전을 올려요(R19, D-64 · D-66). 릴리스 워크플로(release.yml)가 부르고, 손으로도 쓸 수 있어요.
//   node scripts/bump-version.mjs <patch|minor|major|X.Y.Z> [--root <저장소>]
// 바꾸는 것: 루트 · packages/* package.json version, 같은 저장소 패키지를 가리키는 peer 범위(웹 · RN 토큰), package-lock.json,
// dist 8파일(npm run generate), test/expected/ 버전 줄. docs/package.json은 건드리지 않아요.
// CHANGELOG.md에 "## X.Y.Z" 절이 없으면 아무것도 바꾸지 않고 종료 코드 1이에요.
const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const rootIndex = args.indexOf('--root');
const root = rootIndex === -1 ? path.resolve(here, '..') : path.resolve(args[rootIndex + 1]);
// --root 값 자리는 빼고, 처음 나오는 -- 없는 인자가 버전이에요.
const arg = args.find((a, i) => !a.startsWith('--') && !(rootIndex !== -1 && i === rootIndex + 1));

const PACKAGES = ['web', 'tailwind4-theme', 'react-native', 'react', 'react-native-components'];
// 다른 패키지가 peer로 가리키는 이 저장소 패키지. 버전을 올리면 peer 범위도 ^X.Y.Z로 맞춰요(D-117).
const PEERS = ['@team-poppang/poppang-design-web', '@team-poppang/poppang-design-react-native'];
const bumpPeers = (deps) => {
  for (const name of PEERS) if (deps?.[name]) deps[name] = `^${next}`;
};
const fail = (message) => {
  console.error(message);
  process.exit(1);
};
const readJson = (f) => JSON.parse(readFileSync(path.join(root, f), 'utf8'));
const writeJson = (f, v) => writeFileSync(path.join(root, f), `${JSON.stringify(v, null, 2)}\n`);

const current = readJson('package.json').version;
const SEMVER = /^(\d+)\.(\d+)\.(\d+)$/;
const [, maj, min, pat] = current.match(SEMVER) ?? fail(`지금 버전이 X.Y.Z 꼴이 아니에요: ${current}`);
const next =
  arg === 'major' ? `${+maj + 1}.0.0`
  : arg === 'minor' ? `${maj}.${+min + 1}.0`
  : arg === 'patch' ? `${maj}.${min}.${+pat + 1}`
  : arg;
if (!next || !SEMVER.test(next)) fail(`버전은 patch · minor · major · X.Y.Z 중 하나예요: ${arg ?? '(없음)'}`);
if (next === current) fail(`지금 버전과 같아요: ${current}`);

const changelog = (() => {
  try {
    return readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8');
  } catch {
    return '';
  }
})();
const escaped = next.replace(/\./g, '\\.');
if (!new RegExp(`^## ${escaped}(\\s|$)`, 'm').test(changelog)) fail(`CHANGELOG.md에 "## ${next}" 절이 없어요. 먼저 변경 내용을 적어요.`);

// package.json · lock
const rootPkg = readJson('package.json');
rootPkg.version = next;
writeJson('package.json', rootPkg);
for (const name of PACKAGES) {
  const f = `packages/${name}/package.json`;
  const pkg = readJson(f);
  pkg.version = next;
  bumpPeers(pkg.peerDependencies);
  writeJson(f, pkg);
}
const lock = readJson('package-lock.json');
lock.version = next;
lock.packages[''].version = next;
for (const name of PACKAGES) {
  const entry = lock.packages[`packages/${name}`];
  if (!entry) fail(`package-lock.json에 packages/${name}이 없어요. npm install을 먼저 해요.`);
  entry.version = next;
  bumpPeers(entry.peerDependencies);
}
writeJson('package-lock.json', lock);

// dist 8파일(토큰 6 + 컴포넌트 2)
const gen = spawnSync(process.execPath, [path.join(here, 'generate.mjs'), root], { encoding: 'utf8' });
if (gen.status !== 0) fail(`npm run generate 실패\n${gen.stdout}${gen.stderr}`);

// test/expected 버전 줄(생성 파일 머리 주석 · 상수와 같은 자리만)
const from = current.replace(/\./g, '\\.');
const LINES = [
  [new RegExp(`원천 버전 ${from}`, 'g'), `원천 버전 ${next}`],
  [new RegExp(`sourceVersion: '${from}'`, 'g'), `sourceVersion: '${next}'`],
  [new RegExp(`sourceVersion = "${from}"`, 'g'), `sourceVersion = "${next}"`],
  [new RegExp(`PP_TOKENS_SOURCE_VERSION = "${from}"`, 'g'), `PP_TOKENS_SOURCE_VERSION = "${next}"`],
  [new RegExp(`"sourceVersion": "${from}"`, 'g'), `"sourceVersion": "${next}"`],
];
const expectedDir = path.join(root, 'test/expected');
for (const name of readdirSync(expectedDir)) {
  const file = path.join(expectedDir, name);
  let text = readFileSync(file, 'utf8');
  for (const [re, to] of LINES) text = text.replace(re, to);
  writeFileSync(file, text);
}
console.log(`버전을 ${current} → ${next}로 올렸어요.`);
