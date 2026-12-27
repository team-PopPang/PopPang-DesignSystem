// Poppang Design MCP 서버예요. AI 도구가 이 컴퓨터에서 실행하고 표준 입출력으로 이야기해요. 따로 열어 두는 서버가 아니에요.
// 데이터는 공개 문서 사이트의 mcp.json에서 읽어요. 보내는 정보는 없고, 파일을 읽거나 고치지 않아요.
import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { z } from 'zod';
import { AnswerError, getComponent, getInstallGuide, getTokens, listComponents, PLATFORMS, SCHEMA } from './answers.mjs';

/* global __VERSION__ */
const version = typeof __VERSION__ === 'undefined' ? '0.0.0' : __VERSION__;
const site = (process.env.POPPANG_DESIGN_URL ?? 'https://team-poppang.github.io/PopPang-DesignSystem').replace(/\/$/, '');

let loading;
/** 처음 한 번만 받아요. 실패하면 다음 호출에서 다시 받아요. */
function load() {
  loading ??= fetch(`${site}/mcp.json`, { signal: AbortSignal.timeout(15_000) })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .catch((error) => {
      loading = undefined;
      throw new AnswerError(`문서 사이트(${site})를 읽지 못했어요. 인터넷 연결을 확인하세요. (${error.message})`);
    })
    .then((data) => {
      // npx는 주소가 같으면 전에 받은 서버를 계속 써요. 데이터 모양이 바뀌었으면 다시 받게 해요.
      if (data.schema !== SCHEMA) throw new AnswerError(`이 MCP 서버는 오래돼서 지금 문서를 읽을 수 없어요. 새로 받는 방법: ${site}/get-started/mcp/`);
      return data;
    });
  return loading;
}

const answer = (make) => async (input) => {
  try {
    return { content: [{ type: 'text', text: make(await load(), input) }] };
  } catch (error) {
    if (!(error instanceof AnswerError)) throw error;
    return { content: [{ type: 'text', text: error.message }], isError: true };
  }
};

const platform = z.enum(PLATFORMS).describe('화면을 만드는 플랫폼');
const annotations = { readOnlyHint: true, openWorldHint: false };

serveStdio(() => {
  const server = new McpServer(
    { name: 'poppang-design', version },
    {
      instructions: [
        '팝팡의 디자인 시스템 PDS(PopPang Design System)다. 팝팡의 iOS · Android · React Native · 웹 화면을 만들거나 고칠 때 쓴다.',
        '1. list_components로 맞는 컴포넌트가 있는지 본다.',
        '2. get_component로 그 플랫폼의 예제와 선언을 읽고 그대로 쓴다.',
        '3. 색 · 글자 크기 · 간격은 숫자로 쓰지 않고 get_tokens의 이름으로 쓴다.',
        '4. 없는 컴포넌트나 속성은 지어내지 않고 사용자에게 묻는다.',
      ].join('\n'),
    },
  );
  server.registerTool(
    'list_components',
    { title: '컴포넌트 목록', description: 'PDS(PopPang Design System) 컴포넌트의 이름과 쓰임새를 종류별로 보여 준다. 화면을 만들기 전에 먼저 부른다.', inputSchema: z.object({}), annotations },
    answer(listComponents),
  );
  server.registerTool(
    'get_component',
    {
      title: '컴포넌트 쓰는 법',
      description: '컴포넌트 하나의 예제 코드, 선언, 쓰는 때, 속성을 보여 준다.',
      inputSchema: z.object({
        name: z.string().describe('컴포넌트 이름. 예: Switch, ListItem'),
        platform,
        include_source: z.boolean().optional().describe('true면 사양 값과 복사해 쓸 구현 코드도 보여 준다. 패키지를 쓰면 필요 없다'),
      }),
      annotations,
    },
    answer(getComponent),
  );
  server.registerTool(
    'get_tokens',
    {
      title: '토큰 찾기',
      description: '색 · 간격 · 글자 크기 · 모서리 둥글기 토큰의 코드 이름과 값을 보여 준다.',
      inputSchema: z.object({ platform, query: z.string().optional().describe('찾을 말. 예: 색, brand, 본문, #FF7A00. 빼면 모두 보여 준다') }),
      annotations,
    },
    answer(getTokens),
  );
  server.registerTool(
    'get_install_guide',
    { title: '설치 방법', description: 'PDS(PopPang Design System) 패키지를 앱에 설치하는 방법을 플랫폼별로 보여 준다.', inputSchema: z.object({ platform }), annotations },
    answer(getInstallGuide),
  );
  return server;
});
