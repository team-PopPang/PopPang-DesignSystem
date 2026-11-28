// 공통 데이터 게시(R5, 1차 D-23). dist/json/tokens.json을 바이트 그대로 내보내요.
import raw from '../../../../dist/json/tokens.json?raw';

export function GET() {
  return new Response(raw, { headers: { 'content-type': 'application/json' } });
}
