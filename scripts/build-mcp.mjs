// MCP 서버(mcp/server.mjs)를 파일 하나로 묶어 docs/out/mcp.tgz로 만들어요. 문서 빌드 뒤에 돌아요(docs/package.json build).
// 사용자는 `npx -y https://team-poppang.github.io/PopPang-DesignSystem/mcp.tgz`로 실행해요. 의존성을 안에 묶어서 더 내려받을 것이 없어요.
// npx는 주소가 같으면 전에 받은 것을 계속 써요. 그래서 바뀌는 내용은 서버가 아니라 mcp.json에 둬요.
import { mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

/** 묶은 오픈소스의 이름 · 버전 · 라이선스 글이에요. 파일을 공개로 나눠 주니 함께 넣어요. */
function licenses(inputs) {
  const dirs = new Set(inputs.map((f) => f.match(/^(.*node_modules\/(?:@[^/]+\/)?[^/]+)\//)?.[1]).filter(Boolean));
  return [...dirs]
    .sort()
    .map((d) => {
      const pkg = JSON.parse(readFileSync(path.join(root, d, 'package.json'), 'utf8'));
      const file = readdirSync(path.join(root, d)).find((f) => /^licen[sc]e/i.test(f));
      if (!file) throw new Error(`${pkg.name}의 라이선스 파일이 없어요.`);
      return `${pkg.name} ${pkg.version} (${pkg.license})\n\n${readFileSync(path.join(root, d, file), 'utf8').trim()}\n`;
    })
    .join('\n----------------------------------------\n\n');
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'docs/out');
const { version } = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const dir = mkdtempSync(path.join(os.tmpdir(), 'pp-mcp-'));
try {
  const result = await build({
    entryPoints: [path.join(root, 'mcp/server.mjs')],
    absWorkingDir: root,
    bundle: true,
    minify: true,
    platform: 'node',
    format: 'esm',
    target: 'node20',
    define: { __VERSION__: JSON.stringify(version) },
    // 묶인 CommonJS 코드가 Node 기본 모듈을 부를 수 있게 해요.
    banner: { js: "#!/usr/bin/env node\nimport { createRequire } from 'node:module';\nconst require = createRequire(import.meta.url);" },
    legalComments: 'inline',
    write: false,
    metafile: true,
    logLevel: 'error',
  });
  const code = result.outputFiles[0].text;
  writeFileSync(path.join(dir, 'LICENSES.txt'), licenses(Object.keys(result.metafile.inputs)));
  writeFileSync(path.join(dir, 'server.mjs'), code, { mode: 0o755 });
  writeFileSync(
    path.join(dir, 'package.json'),
    JSON.stringify({ name: 'poppang-design-mcp', version, description: 'Poppang Design MCP 서버', type: 'module', bin: { 'poppang-design-mcp': 'server.mjs' }, engines: { node: '>=20' } }, null, 2),
  );
  const [packed] = JSON.parse(execFileSync('npm', ['pack', '--json', '--ignore-scripts', '--pack-destination', dir], { cwd: dir, encoding: 'utf8' }));
  renameSync(path.join(dir, packed.filename), path.join(out, 'mcp.tgz'));
  console.log(`docs/out/mcp.tgz를 만들었어요(${version}, ${Math.round(packed.size / 1024)}KB).`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
