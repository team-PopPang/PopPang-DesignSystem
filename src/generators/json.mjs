import { resolve } from '../model/validate.mjs';
import { camel } from './names.mjs';

// 앱 세트와 웹 세트를 합쳐 tokens.json을 만든다. 2차 문서 사이트와 4차 MCP가 같이 읽는다.
const pascal = (s) => s.replace(/^./, (c) => c.toUpperCase());

// 앱 세트 토큰의 Swift · Kotlin 이름. swift.mjs · kotlin.mjs가 내는 이름과 같아야 한다(테스트가 본다).
function appNames(id) {
  const parts = id.slice(1).split('.');
  const [kind, category] = parts;
  const name = camel(id);
  if (kind === 'color' && category === 'palette') return { swift: `PPTokens.Palette.${name}`, kotlin: `PPPalette.${name}` };
  if (kind === 'color' && category === 'role') return { swift: `PPTokens.Role.${name}`, kotlin: `PPColor.${name}` };
  if (kind === 'dimension') return { swift: `PPTokens.Spacing.${name}`, kotlin: `PPSpacing.${name}` };
  if (kind === 'radius') return { swift: `PPTokens.Radius.${name}`, kotlin: `PPRadius.${name}` };
  if (kind === 'font-size') return { swift: `PPTokens.FontSize.${name}`, kotlin: `PPFontSize.${name}` };
  if (kind === 'line-height') return { swift: 'PPTokens.lineHeightRatio', kotlin: 'PPTypography.LINE_HEIGHT_RATIO' };
  if (kind === 'letter-spacing') return { swift: 'PPTokens.letterSpacingRatio', kotlin: 'PPTypography.LETTER_SPACING_RATIO' };
  if (kind === 'font-family') return { swift: 'PPTokens.fontFamily', kotlin: 'PPTypography.FONT_FAMILY' };
  if (kind === 'font-weight' && category === 'default') return { swift: `PPTokens.DefaultWeight.${name}`, kotlin: `PPDefaultWeight.${name}` };
  if (kind === 'font-weight') return { swift: `PPTokens.FontWeight.${name}`, kotlin: `PPFontWeight.${pascal(name)}` };
  return { swift: null, kotlin: null };
}

const cssName = (id) => `--pp-${id.slice(1).replace(/\./g, '-')}`;

// 앱 세트 토큰의 React Native 이름. react-native.mjs가 내는 ppTokens 경로와 같아야 한다(테스트가 본다).
function reactNativeName(id) {
  const [kind, category] = id.slice(1).split('.');
  const name = camel(id);
  const group = {
    color: category === 'palette' ? 'palette' : 'color',
    dimension: 'spacing',
    radius: 'radius',
    'font-size': 'fontSize',
    'font-weight': category === 'default' ? 'defaultWeight' : 'fontWeight',
  }[kind];
  if (group) return `ppTokens.${group}.${name}`;
  return { 'line-height': 'ppTokens.lineHeightRatio', 'letter-spacing': 'ppTokens.letterSpacingRatio', 'font-family': 'ppTokens.fontFamily' }[kind] ?? null;
}

function entry(model, token) {
  const parts = token.id.slice(1).split('.');
  const resolved = {};
  let aliasChain = [token.id];
  for (const mode of Object.keys(token.values)) {
    const r = resolve(model, token.id, mode);
    resolved[mode] = r.value;
    if (r.chain.length > aliasChain.length) aliasChain = r.chain;
  }
  const names = model.set === 'web'
    ? { swift: null, kotlin: null, reactNative: null, css: cssName(token.id) }
    : { ...appNames(token.id), reactNative: reactNativeName(token.id), css: null };
  return {
    id: token.id,
    set: model.set,
    kind: parts[0],
    category: parts.length > 2 ? parts[1] : null,
    collection: token.collection,
    description: token.description ?? null,
    values: token.values,
    resolved,
    aliasChain,
    platforms: token.platforms,
    names,
  };
}

export function generateJson({ app, web }, { version }) {
  const doc = {
    $generated: {
      note: '생성 파일. 직접 고치지 않는다. PopPang-DesignSystem의 tokens/app/ · tokens/web/에서 만든다.',
      sourceVersion: version,
    },
    sets: {
      app: { platforms: ['ios', 'android', 'react-native'], description: '앱 세트(iOS · Android · React Native 공통)' },
      web: { platforms: ['web'], description: '웹 세트(앱 세트와 값 독립)' },
    },
    tokens: [...[...app.tokens.values()].map((t) => entry(app, t)), ...[...web.tokens.values()].map((t) => entry(web, t))],
  };
  return `${JSON.stringify(doc, null, 2)}\n`;
}
