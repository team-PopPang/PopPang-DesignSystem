import { resolve } from '../model/validate.mjs';

// 웹 세트에서 :root CSS 변수를 만든다. 이름은 --pp-<종류>-<분류>-<이름>, 크기는 rem(÷16).
const varName = (id) => `--pp-${id.slice(1).replace(/\./g, '-')}`;

function cssValue(id, value) {
  if (id.startsWith('$font-family.')) return `"${value}"`;
  if (typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)) return value.toLowerCase();
  if (typeof value === 'string' && value.endsWith('px')) return `${parseFloat(value) / 16}rem`;
  return String(value);
}

export function generateCss(model, { version }) {
  const L = [];
  L.push('/* 생성 파일. 직접 고치지 않는다. PopPang-DesignSystem의 tokens/web/에서 만든다. */');
  L.push(`/* 원천 버전 ${version} */`);
  L.push('');
  L.push(':root {');
  for (const t of model.tokens.values()) {
    const mode = Object.keys(t.values)[0];
    const { value } = resolve(model, t.id, mode);
    L.push(`  ${varName(t.id)}: ${cssValue(t.id, value)};`);
  }
  L.push('}');
  return `${L.join('\n')}\n`;
}
