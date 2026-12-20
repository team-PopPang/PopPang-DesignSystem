// MCP 서버(mcp/server.mjs)가 읽는 데이터예요. 문서를 배포할 때마다 새로 만들어서 서버를 다시 설치하지 않아도 최신이에요.
import { mcpData } from '../../lib/mcp-data';

export function GET() {
  return new Response(JSON.stringify(mcpData()), { headers: { 'content-type': 'application/json' } });
}
