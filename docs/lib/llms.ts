// AI가 읽는 글(llms.txt와 컴포넌트마다 하나씩 있는 .md)이에요. MCP와 같은 데이터로 만들어요.
import { SITE, type McpComponent, type McpData } from './mcp-data';
import { PLATFORMS } from './examples';

const fence = (lang: string, code: string) => `\`\`\`${lang}\n${code}\n\`\`\``;

export const componentMarkdownUrl = (id: string) => `${SITE}/components/${id}.md`;

/** 컴포넌트 하나의 설명 · 플랫폼별 대표 예제와 선언. */
export function componentMarkdown(c: McpComponent): string {
  const platforms = PLATFORMS.flatMap(({ id, label, lang }) => {
    const example = c.examples[0]?.code[id];
    if (!example) return [];
    return [`## ${label}`, '예제:', fence(lang, example), ...(c.api[id] ? ['선언:', fence(lang, c.api[id])] : [])];
  });
  return `${[`# ${c.name}`, c.description, `문서: ${c.url}`, c.guide, ...platforms].join('\n\n')}\n`;
}

/** 사이트의 차례(https://llmstxt.org 형식). */
export function llmsTxt(data: McpData, pages: { title: string; description?: string; url: string }[]): string {
  const line = (title: string, url: string, text?: string) => `- [${title}](${url})${text ? `: ${text}` : ''}`;
  const kinds = [...new Set(data.components.map((c) => c.kind))];
  return `${[
    '# PDS (PopPang Design System)',
    `> 팝팡의 iOS · Android · React Native · 웹 화면을 만드는 디자인 시스템이에요. 컴포넌트 ${data.components.length}개와 토큰 ${data.tokens.length}개가 있어요. 지금 버전은 ${data.version}이에요.`,
    '컴포넌트 이름과 인자를 지어내지 말고 아래 문서에서 확인하세요. "다음 버전" 표시가 있는 컴포넌트는 아직 패키지에 없어요. MCP를 쓸 수 있으면 `npx -y https://team-poppang.github.io/PopPang-DesignSystem/mcp.tgz`를 연결해 찾아보세요.',
    '## 안내',
    pages.map((p) => line(p.title, p.url, p.description)).join('\n'),
    ...kinds.flatMap((kind) => [`## 컴포넌트: ${kind}`, data.components.filter((c) => c.kind === kind).map((c) => line(c.name, componentMarkdownUrl(c.id), c.description)).join('\n')]),
    '## 데이터',
    [line('tokens.json', `${SITE}/tokens/tokens.json`, '모든 토큰의 값과 플랫폼별 이름'), line('mcp.json', `${SITE}/mcp.json`, '모든 컴포넌트의 설명 · 예제 · 구현 코드 · 사양')].join('\n'),
  ].join('\n\n')}\n`;
}
