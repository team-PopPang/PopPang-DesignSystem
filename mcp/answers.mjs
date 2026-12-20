// MCP 도구의 답을 만드는 순수 함수예요. 데이터 모양은 docs/lib/mcp-data.ts의 McpData예요.
/** 데이터 모양의 번호예요. 전에 받은 서버가 읽을 수 없게 모양을 바꿀 때만 올려요. */
export const SCHEMA = 1;
export const PLATFORMS = ['ios', 'android', 'react-native', 'web'];
const LABEL = { ios: 'iOS', android: 'Android', 'react-native': 'React Native', web: '웹' };
const LANG = { ios: 'swift', android: 'kotlin', 'react-native': 'tsx', web: 'tsx' };
const KIND = {
  color: '색',
  dimension: '간격',
  radius: '모서리 둥글기',
  'font-family': '글꼴',
  'font-size': '글자 크기',
  'font-weight': '글자 굵기',
  'line-height': '줄 높이',
  'letter-spacing': '자간',
};

/** 사용자가 고칠 수 있는 잘못이에요. 서버가 오류 답으로 돌려줘요. */
export class AnswerError extends Error {}

const fence = (platform, code) => `\`\`\`${LANG[platform]}\n${code}\n\`\`\``;
const plain = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

export function listComponents(data) {
  const kinds = [...new Set(data.components.map((c) => c.kind))];
  const groups = kinds.map((kind) => `## ${kind}\n${data.components.filter((c) => c.kind === kind).map((c) => `- ${c.name}: ${c.description}`).join('\n')}`);
  return `# Poppang Design 컴포넌트 ${data.components.length}개 (버전 ${data.version})\n\n${groups.join('\n\n')}\n\n쓰는 법은 get_component로 확인하세요.`;
}

export function findComponent(data, name) {
  const want = plain(name).replace(/^poppang/, '');
  const found = data.components.find((c) => plain(c.name) === want);
  if (found) return found;
  const near = want ? data.components.filter((c) => plain(c.name).includes(want) || want.includes(plain(c.name))) : [];
  const hint = near.length ? `비슷한 컴포넌트: ${near.map((c) => c.name).join(', ')}` : `있는 컴포넌트: ${data.components.map((c) => c.name).join(', ')}`;
  throw new AnswerError(`"${name}" 컴포넌트는 Poppang Design에 없어요. ${hint}`);
}

export function getComponent(data, { name, platform, include_source: includeSource = false }) {
  const c = findComponent(data, name);
  const parts = [`# ${c.name} (${LABEL[platform]})`, c.description, `문서: ${c.url}`];
  const examples = c.examples.filter((e) => e.code[platform]);
  if (examples.length) parts.push('## 예제 코드', ...examples.map((e) => fence(platform, e.code[platform])));
  if (c.api[platform]) parts.push('## 선언', ...(platform === 'web' ? [] : ['인자 이름은 이 선언을 따르세요. 아래 Props 표는 웹의 이름이에요.']), fence(platform, c.api[platform]));
  parts.push(c.guide);
  if (includeSource) {
    const rows = c.spec[platform] ?? [];
    parts.push('## 사양 값', ['| 변형:상태 | 속성 | 값 | 토큰 |', '| --- | --- | --- | --- |', ...rows.map((r) => `| ${r.definition}:${r.state} | ${r.property} | ${r.value} | ${r.ref ?? ''} |`)].join('\n'));
    if (c.source[platform]) parts.push('## 구현 코드', '이 파일을 앱에 복사하면 컴포넌트 패키지 없이 쓸 수 있어요. 한 앱에서 패키지와 섞지 않아요.', fence(platform, c.source[platform]));
    else parts.push('이 플랫폼은 복사할 구현 코드가 없어요. 패키지를 설치해 쓰세요.');
  }
  parts.push(`패키지 설치 방법은 get_install_guide로 확인하세요(버전 ${data.version}).`);
  return parts.join('\n\n');
}

export function getTokens(data, { platform, query = '' }) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const tokens = data.tokens.filter((t) => {
    const name = t.names[platform];
    if (!name) return false;
    const text = `${t.id} ${name} ${t.value} ${t.description ?? ''} ${KIND[t.kind] ?? t.kind}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
  if (!tokens.length) throw new AnswerError(`${LABEL[platform]} 토큰에서 "${query}"를 찾지 못했어요. query를 빼면 모든 토큰을 볼 수 있어요.`);
  const kinds = [...new Set(tokens.map((t) => t.kind))];
  const groups = kinds.map((kind) => `## ${KIND[kind] ?? kind}\n${tokens.filter((t) => t.kind === kind).map((t) => `- \`${t.names[platform]}\` = ${t.value}${t.description ? ` (${t.description})` : ''}`).join('\n')}`);
  return `# ${LABEL[platform]} 토큰 ${tokens.length}개 (버전 ${data.version})\n\n${groups.join('\n\n')}`;
}

export function getInstallGuide(data, { platform }) {
  return data.install[platform];
}
