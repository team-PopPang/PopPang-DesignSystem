import { isAlias } from '../model/validate.mjs';

// 웹 세트 컴포넌트 스펙에서 dist/web/poppang-components.css를 만든다(seed qvism recipe 방식).
// 클래스: .pp-<id>(루트), .pp-<id>__<슬롯>(root 밖 슬롯), .pp-<id>--<축>_<값>(변형).
// 상태: pressed :is(:active,[data-active]), selected [aria-pressed=true], disabled :is(:disabled,[disabled]).
// 값: 토큰 참조는 var(--pp-…)(poppang-tokens.css), px는 rem(÷16). 알약 반경 9999px만 px 그대로 둬요.
const STATE_SELECTOR = {
  enabled: '',
  pressed: ':is(:active,[data-active])',
  selected: '[aria-pressed=true]',
  disabled: ':is(:disabled,[disabled])',
};
// 뒤에 오는 규칙이 이겨요. 비활성은 눌림 · 선택보다 뒤에 둬요.
const STATE_ORDER = ['enabled', 'pressed', 'selected', 'disabled'];

const PROPERTY = {
  color: (slot) => (slot === 'root' ? 'background-color' : 'color'),
  strokeColor: () => 'border-color',
  strokeWidth: () => 'border-width',
  minHeight: () => 'min-height',
  paddingX: () => 'padding-inline',
  cornerRadius: () => 'border-radius',
  opacity: () => 'opacity',
  fontSize: () => 'font-size',
  fontWeight: () => 'font-weight',
};

const varName = (id) => `var(--pp-${id.slice(1).replace(/\./g, '-')})`;

function cssValue(value) {
  if (isAlias(value)) return varName(value);
  if (typeof value === 'string' && value.endsWith('px')) {
    const px = parseFloat(value);
    return px >= 9999 ? '9999px' : px === 0 ? '0' : `${px / 16}rem`;
  }
  return String(value);
}

// 루트 · 슬롯의 구조 규칙. 값이 아니라 모양을 잡는 것이라 스펙에 두지 않아요.
const ROOT_BASE = [
  'box-sizing: border-box',
  'display: inline-flex',
  'align-items: center',
  'justify-content: center',
  'margin: 0',
  'border: 0 solid transparent',
  'background-color: transparent',
  'font-family: var(--pp-font-family-base)',
  'cursor: pointer',
  'user-select: none',
  '-webkit-tap-highlight-color: transparent',
];
const LABEL_BASE = ['line-height: 1', 'white-space: nowrap'];

export function generateComponentCss({ components }, { version }) {
  const L = [];
  L.push('/* 생성 파일. 직접 고치지 않는다. PopPang-DesignSystem의 components/web/에서 만든다. */');
  L.push(`/* 원천 버전 ${version} */`);
  L.push('/* poppang-tokens.css를 먼저 불러와요. 값은 --pp-* 변수를 가리켜요. */');
  const rule = (selector, decls) => {
    if (!decls.length) return;
    L.push('', `${selector} {`, ...decls.map((d) => `  ${d};`), '}');
  };

  for (const c of components.filter((x) => x.set === 'web').sort((a, b) => a.id.localeCompare(b.id))) {
    const root = `.pp-${c.id}`;
    const slots = Object.keys(c.schema.slots);
    rule(root, ROOT_BASE);
    if (slots.includes('label')) rule(`${root}__label`, LABEL_BASE);

    const keys = Object.keys(c.definitions);
    for (const state of STATE_ORDER) {
      for (const key of keys) {
        const values = c.definitions[key]?.[state];
        if (!values) continue;
        const host = key === 'base' ? root : key.split(',').map((p) => `${root}--${p.replace('=', '_')}`).join('');
        const sel = `${host}${STATE_SELECTOR[state]}`;
        for (const slot of slots) {
          const props = values[slot];
          if (!props) continue;
          const decls = Object.entries(props)
            .filter(([prop]) => PROPERTY[prop])
            .map(([prop, value]) => `${PROPERTY[prop](slot)}: ${cssValue(value)}`);
          rule(slot === 'root' ? sel : `${sel} ${root}__${slot}`, decls);
          if (slot === 'root' && props.focusColor) {
            rule(`${host}:focus-visible`, [`outline: 2px solid ${cssValue(props.focusColor)}`, 'outline-offset: 2px']);
          }
        }
      }
    }
  }
  return `${L.join('\n')}\n`;
}
