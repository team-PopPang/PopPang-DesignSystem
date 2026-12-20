import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { createReadStream, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { OUT, BASE, readOut } from './out.mjs';

// 배포할 MCP 서버(docs/out/mcp.tgz)를 풀어 실제 MCP 클라이언트로 불러 봐요. 데이터는 빌드한 docs/out/mcp.json이에요.
let dir, site, url;
const clients = [];

beforeAll(async () => {
  dir = mkdtempSync(path.join(os.tmpdir(), 'pp-mcp-check-'));
  execFileSync('tar', ['xzf', path.join(OUT, 'mcp.tgz'), '-C', dir]);
  site = createServer((req, res) => (req.url === `${BASE}/mcp.json` ? createReadStream(path.join(OUT, 'mcp.json')).pipe(res) : res.writeHead(404).end()));
  await new Promise((ready) => site.listen(0, '127.0.0.1', ready));
  url = `http://127.0.0.1:${site.address().port}${BASE}`;
});

afterAll(async () => {
  await Promise.all(clients.map((c) => c.close()));
  await new Promise((done) => site.close(done));
  rmSync(dir, { recursive: true, force: true });
});

async function connect(env) {
  const client = new Client({ name: 'docs-check', version: '1.0.0' });
  clients.push(client);
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [path.join(dir, 'package/server.mjs')], env: { ...env } }));
  return client;
}

describe('mcp', () => {
  it('패키지에 서버와 라이선스 글만 있고 더 내려받을 의존성이 없어요', () => {
    const files = execFileSync('tar', ['tzf', path.join(OUT, 'mcp.tgz')], { encoding: 'utf8' }).trim().split('\n').sort();
    expect(files).toEqual(['package/LICENSES.txt', 'package/package.json', 'package/server.mjs']);
    const pkg = JSON.parse(readFileSync(path.join(dir, 'package/package.json'), 'utf8'));
    expect(pkg.dependencies).toBeUndefined();
    expect(Object.keys(pkg.bin)).toHaveLength(1);
  });

  it('연결하면 도구 네 개가 읽기 전용으로 보여요', async () => {
    const client = await connect({ POPPANG_DESIGN_URL: url });
    const { tools } = await client.listTools();
    expect(tools.map((t) => t.name)).toEqual(['list_components', 'get_component', 'get_tokens', 'get_install_guide']);
    for (const t of tools) expect(t.annotations?.readOnlyHint, t.name).toBe(true);
  });

  it('도구가 빌드한 데이터로 답해요', async () => {
    const client = await connect({ POPPANG_DESIGN_URL: url });
    const call = async (name, args) => {
      const r = await client.callTool({ name, arguments: args });
      return { text: r.content[0].text, isError: r.isError ?? false };
    };
    expect((await call('list_components', {})).text).toContain('- Switch: ');
    expect((await call('get_component', { name: 'Switch', platform: 'ios' })).text).toContain('PopPangSwitch("키워드 알림", isOn: $isKeywordOn)');
    expect((await call('get_tokens', { platform: 'android', query: 'brand' })).text).toContain('PPColor.brand');
    expect((await call('get_install_guide', { platform: 'web' })).text).toContain('.npmrc');
    expect(await call('get_component', { name: 'Carousel', platform: 'ios' })).toMatchObject({ isError: true });
  });

  it('데이터 모양이 바뀌었으면 서버를 새로 받으라고 알려요', async () => {
    const old = createServer((_, res) => res.end(JSON.stringify({ schema: 0 })));
    await new Promise((ready) => old.listen(0, '127.0.0.1', ready));
    const client = await connect({ POPPANG_DESIGN_URL: `http://127.0.0.1:${old.address().port}` });
    const r = await client.callTool({ name: 'list_components', arguments: {} });
    await new Promise((done) => old.close(done));
    expect(r.isError).toBe(true);
    expect(r.content[0].text).toContain('/get-started/mcp/');
  });

  it('안내 쪽에 적은 주소가 실제로 배포하는 파일이에요', () => {
    const html = readOut('get-started/mcp/index.html');
    const addresses = new Set(html.match(/https:\/\/team-poppang\.github\.io\/PopPang-DesignSystem\/mcp\.\w+/g));
    expect([...addresses].sort().map((a) => path.basename(a))).toEqual(['mcp.json', 'mcp.tgz']);
    for (const a of addresses) expect(existsSync(path.join(OUT, path.basename(a))), a).toBe(true);
  });

  it('문서 사이트를 못 읽어도 멈추지 않고 이유를 알려요', async () => {
    const client = await connect({ POPPANG_DESIGN_URL: `${url}/none` });
    const r = await client.callTool({ name: 'list_components', arguments: {} });
    expect(r.isError).toBe(true);
    expect(r.content[0].text).toContain('HTTP 404');
  });
});
