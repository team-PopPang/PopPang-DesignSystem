import { appGroups, num } from './names.mjs';

// 앱 세트에서 React Native용 tokens.ts를 만든다. RN 화면은 iOS · Android 앱 안에 들어가므로 앱 세트를 쓴다(D-32).
export function generateReactNative(model, { version }) {
  const g = appGroups(model);
  const hexOf = Object.fromEntries(g.palette.map((p) => [p.name, p.hex]));
  const weightFile = Object.fromEntries(g.weights.map((w) => [w.name, `scdream${w.step}`]));
  const block = (name, comment, entries) => [`  /** ${comment} */`, `  ${name}: {`, ...entries.map((e) => `    ${e},`), '  },'];
  const L = [];
  L.push('// 생성 파일. 직접 고치지 않는다. PopPang-DesignSystem의 tokens/app/에서 만든다.');
  L.push(`// 원천 버전 ${version}`);
  L.push('');
  L.push('/** Poppang Design 앱 세트 토큰(iOS · Android · React Native 공통) */');
  L.push('export const ppTokens = {');
  L.push(`  sourceVersion: '${version}',`);
  L.push(...block('palette', '팔레트: 역할 색이 가리키는 원래 색', g.palette.map((p) => `${p.name}: '${p.hex}'`)));
  L.push(...block('color', '역할 색: 화면은 이 이름만 쓴다', g.roles.map((r) => `${r.name}: '${r.ref ? hexOf[r.ref] : r.hex}'`)));
  L.push(...block('spacing', '여백과 간격(dp)', g.spacing.map((s) => `${s.name}: ${num(s.value)}`)));
  L.push(...block('radius', '모서리 둥글기(dp)', g.radius.map((s) => `${s.name}: ${num(s.value)}`)));
  L.push(...block('fontSize', '글자 크기', g.fontSize.map((s) => `${s.name}: ${num(s.value)}`)));
  L.push('  /** 글자 크기 대비 행간 배수 */');
  L.push(`  lineHeightRatio: ${num(g.lineHeightRatio)},`);
  L.push('  /** 글자 크기 대비 자간 비율 */');
  L.push(`  letterSpacingRatio: ${num(g.letterSpacingRatio)},`);
  L.push('  /** 글꼴 패밀리 */');
  L.push(`  fontFamily: '${g.fontFamily}',`);
  L.push(...block('fontWeight', '굵기 → 글꼴 파일 이름(S-CoreDream 번호)', g.weights.map((w) => `${w.name}: '${weightFile[w.name]}'`)));
  L.push(...block('defaultWeight', '글자 스타일마다 기본 굵기(fontWeight의 이름)', g.defaultWeights.map((d) => `${d.name}: '${d.weight}'`)));
  L.push('} as const;');
  L.push('');
  L.push('export type PPTokens = typeof ppTokens;');
  return `${L.join('\n')}\n`;
}
