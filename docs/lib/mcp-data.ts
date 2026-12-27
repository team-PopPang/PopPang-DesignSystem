// MCP 서버(mcp/)가 읽는 데이터예요. 문서 쪽과 같은 원본(스펙 · 예제 · 구현 코드 · MDX · 토큰)으로 만들어서 따로 관리하지 않아요.
// 공개 문서 사이트에 이미 보이는 내용만 넣어요. 후보 표와 기획 문서는 넣지 않아요.
import { guideMarkdown } from './component-guides';
import { COMPONENT_KINDS } from './component-kinds';
import { nextVersion } from './component-release';
import { componentPlatforms, getComponent, specRows, type ComponentSet, type SpecRow } from './components';
import { exampleNames, exampleSources, registrySources, type PlatformId } from './examples';
import { SNIPPETS, type SnippetKind } from './install-snippets';
import { displayValue, getTokens, sourceVersion } from './tokens';
import { SCHEMA } from '../../mcp/answers.mjs';
import installation from '../content/get-started/installation.mdx?raw';

export const SITE = 'https://team-poppang.github.io/PopPang-DesignSystem';

type ByPlatform<T> = Partial<Record<PlatformId, T>>;

export interface McpComponent {
  id: string;
  name: string;
  kind: string;
  description: string;
  url: string;
  /** 쓰는 때 · Props · 사양 설명(마크다운). */
  guide: string;
  examples: { name: string; code: ByPlatform<string> }[];
  /** 공개 선언(초기화 함수 · 함수 인자 · 타입). */
  api: ByPlatform<string>;
  source: ByPlatform<string>;
  spec: ByPlatform<SpecRow[]>;
}

export interface McpToken {
  id: string;
  kind: string;
  description: string | null;
  value: string;
  names: ByPlatform<string>;
}

export interface McpData {
  /** 서버와 데이터가 맞는지 보는 번호(mcp/answers.mjs의 SCHEMA). */
  schema: number;
  version: string;
  site: string;
  components: McpComponent[];
  tokens: McpToken[];
  install: Record<PlatformId, string>;
}

const PAGES = import.meta.glob<string>('../content/components/*.mdx', { query: '?raw', import: 'default', eager: true });

const body = (mdx: string) => mdx.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^import .*\n/gm, '');
/** `## 제목` 절로 나눠요. 첫 항목은 절 앞의 글이에요. */
const sections = (md: string) => md.split(/^(?=## )/m);
const tidy = (md: string) => md.replace(/\n{3,}/g, '\n\n').trim();

/** 문서 쪽에서 컴포넌트 태그와 설치 절을 빼고 글만 남겨요. 상대 링크는 사이트 주소로 바꿔요. */
export function guideText(mdx: string, url: string): string {
  let md = sections(body(mdx))
    .filter((s) => !/^## (설치|구현 코드)\n/.test(s))
    .join('')
    // 좋은 예와 나쁜 예는 그림 대신 글로 전해요.
    .replace(/^<DoDont id="([^"]+)" \/>$/gm, (_, id: string) => guideMarkdown(id))
    .replace(/^<[A-Z][^\n]*\/>$/gm, '')
    .replace(/\]\((\.\.?\/[^)]*)\)/g, (_, href: string) => `](${new URL(href, url)})`);
  // 태그를 빼서 내용이 없어진 제목을 지워요(낮은 제목부터).
  for (const level of ['###', '##']) md = md.replace(new RegExp(`^${level} .*\\n\\s*(?=^#{2,${level.length}} |$(?![\\s\\S]))`, 'gm'), '');
  return tidy(md);
}

/** 아직 배포하지 않은 컴포넌트면 AI가 패키지에서 불러오지 않게 알려요. */
const releaseNote = (id: string) => {
  const next = nextVersion(id);
  return next ? `**다음 버전 ${next}부터 패키지에 있어요.** 지금 버전 ${sourceVersion()} 패키지에는 없으니, 구현 코드(include_source)를 앱에 복사해 쓰세요.\n\n` : '';
};

/** 짝이 맞는 닫는 괄호까지 잘라요. */
function until(code: string, from: number, open: string, close: string): number {
  let depth = 0;
  for (let i = from; i < code.length; i++) {
    if (code[i] === open) depth++;
    else if (code[i] === close && --depth === 0) return i + 1;
  }
  throw new Error('괄호 짝이 맞지 않아요.');
}

const DECLARATIONS: Record<PlatformId, RegExp> = {
  ios: /^(?: {0,4}public enum \w+|public (?:struct|extension) [^\n{]+|(?: {4}public |public | {4})(?:init|func popPang\w+)(?=\())/gm,
  android: /^(?:(?:enum|data) class|class|fun(?: <[^>]+>)?) PopPang\w+/gm,
  'react-native': /^export (?:function|type|interface) PopPang\w+/gm,
  web: /^export (?:function|type|interface) PopPang\w+/gm,
};

/** 구현 코드에서 부르는 쪽이 알아야 하는 선언만 꺼내요. */
export function publicApi(platform: PlatformId, code: string): string {
  return [...code.matchAll(DECLARATIONS[platform])]
    .map((m) => {
      const start = m.index;
      if (/^ *(public enum|enum class|export interface)/.test(m[0])) return code.slice(start, until(code, code.indexOf('{', start), '{', '}'));
      if (/^public (struct|extension)/.test(m[0])) return `// ${m[0].trim()}`;
      if (/^export type/.test(m[0])) return code.slice(start, code.indexOf(';', start) + 1);
      return code.slice(start, until(code, code.indexOf('(', start), '(', ')'));
    })
    .join('\n');
}

/** 설치 안내 쪽의 플랫폼 절을 마크다운으로 바꿔요. */
export function installGuide(heading: string): string {
  const [intro, ...rest] = sections(body(installation));
  const section = rest.find((s) => s.startsWith(`## ${heading}\n`));
  if (!section) throw new Error(`설치 안내에 "${heading}" 절이 없어요.`);
  return tidy(
    `${intro}\n${section}`
      .replace(/<InstallSnippet kind="([^"]+)" \/>/g, (_, kind: SnippetKind) => `${SNIPPETS[kind].title}:\n\n\`\`\`\n${SNIPPETS[kind].code}\n\`\`\``)
      .replace(/^<[A-Z][^\n]*\/>$/gm, '')
      .replace(/\]\((\.\.?\/[^)]*)\)/g, (_, href: string) => `](${new URL(href, `${SITE}/get-started/installation/`)})`),
  );
}

export function mcpData(): McpData {
  return {
    schema: SCHEMA,
    version: sourceVersion(),
    site: SITE,
    // 문서 사이드바와 같은 종류 순서예요.
    components: COMPONENT_KINDS.flatMap((kind) => kind.ids.map((id) => ({ kind, c: getComponent(id) }))).map(({ kind, c }) => {
      const page = c && PAGES[`../content/components/${c.id}.mdx`];
      if (!c || !page) throw new Error('MCP 데이터: 스펙이나 문서가 없는 컴포넌트가 있어요(component-kinds.ts).');
      const url = `${SITE}/components/${c.id}/`;
      const sources = registrySources(c.id);
      return {
        id: c.id,
        name: c.name,
        kind: kind.title,
        description: c.description ?? '',
        url,
        guide: `${releaseNote(c.id)}${guideText(page, url)}`,
        // 대표 예제(preview)를 맨 앞에 둬요.
        examples: exampleNames(c.id).sort((a, b) => Number(b.endsWith('/preview')) - Number(a.endsWith('/preview'))).map((name) => ({ name: name.split('/')[1]!, code: Object.fromEntries(exampleSources(name).map((s) => [s.platform, s.code])) })),
        api: Object.fromEntries(sources.map((s) => [s.platform, publicApi(s.platform, s.code)])),
        source: Object.fromEntries(sources.map((s) => [s.platform, s.code])),
        spec: Object.fromEntries(componentPlatforms(c.id).map(({ platform, set }) => [platform, specRows(c.id, set as ComponentSet)])),
      };
    }),
    tokens: getTokens().map((t) => ({
      id: t.id,
      kind: t.kind,
      description: t.description,
      value: displayValue(t),
      names: Object.fromEntries(
        Object.entries({ ios: t.names.swift, android: t.names.kotlin, 'react-native': t.names.reactNative, web: t.names.css }).filter(([, name]) => name),
      ),
    })),
    install: { ios: installGuide('iOS'), android: installGuide('Android'), 'react-native': installGuide('React Native'), web: installGuide('웹') },
  };
}
