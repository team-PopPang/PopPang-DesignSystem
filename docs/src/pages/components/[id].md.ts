// 컴포넌트 설명을 마크다운으로 내보내요. 예: components/button.md
import { componentMarkdown } from '../../../lib/llms';
import { mcpData, type McpComponent } from '../../../lib/mcp-data';

export function getStaticPaths() {
  return mcpData().components.map((component) => ({ params: { id: component.id }, props: { component } }));
}

export function GET({ props }: { props: { component: McpComponent } }) {
  return new Response(componentMarkdown(props.component), { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
}
