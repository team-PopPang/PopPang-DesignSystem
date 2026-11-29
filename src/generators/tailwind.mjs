// 웹 세트에서 Tailwind CSS v4 테마를 만든다. seed @seed-design/tailwind4-theme과 같은 형식이에요(D-77).
// @theme 블록에 토큰 경로 이름(접두 없음)을 두고 값은 poppang-tokens.css의 --pp-* 변수를 가리켜요.
// 예: $color.role.brand → --color-role-brand: var(--pp-color-role-brand) → bg-role-brand
const path = (id) => id.slice(1).replace(/\./g, '-');

export function generateTailwindTheme(model, { version }) {
  const L = [];
  L.push('/* 생성 파일. 직접 고치지 않는다. PopPang-DesignSystem의 tokens/web/에서 만든다. */');
  L.push(`/* 원천 버전 ${version} */`);
  L.push('/* Tailwind CSS v4 테마. poppang-tokens.css(--pp-*)를 먼저 불러와야 해요. */');
  L.push('');
  L.push('@theme {');
  for (const id of model.tokens.keys()) L.push(`  --${path(id)}: var(--pp-${path(id)});`);
  L.push('}');
  return `${L.join('\n')}\n`;
}
