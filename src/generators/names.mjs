import { resolve } from '../model/validate.mjs';

// 토큰 id의 마지막 조각을 플랫폼 이름으로 바꾼다. `$color.palette.main-orange` → mainOrange
export const camel = (id) => id.split('.').pop().replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
export const pascal = (id) => camel(id).replace(/^./, (c) => c.toUpperCase());

// 원천 모델을 생성기가 쓰기 좋은 묶음으로 나눈다. 앱 세트만 넣는다.
export function appGroups(model) {
  const list = (prefix) => [...model.tokens.values()].filter((t) => t.id.startsWith(prefix));
  const value = (t) => resolve(model, t.id, Object.keys(t.values)[0]).value;
  const raw = (t) => Object.values(t.values)[0];
  const px = (t) => parseFloat(value(t));
  const weightOf = (t) => {
    const target = raw(t);
    return typeof target === 'string' && target.startsWith('$') ? model.tokens.get(target) : t;
  };
  return {
    palette: list('$color.palette.').map((t) => ({ name: camel(t.id), hex: String(value(t)).toUpperCase(), description: t.description })),
    roles: list('$color.role.').map((t) => {
      const target = raw(t);
      const isRef = typeof target === 'string' && target.startsWith('$color.palette.');
      return { name: camel(t.id), ref: isRef ? camel(target) : null, hex: String(value(t)).toUpperCase(), description: t.description };
    }),
    spacing: list('$dimension.').map((t) => ({ name: camel(t.id), value: px(t), description: t.description })),
    radius: list('$radius.').map((t) => ({ name: camel(t.id), value: px(t), description: t.description })),
    fontSize: list('$font-size.').map((t) => ({ name: camel(t.id), value: px(t) })),
    weights: list('$font-weight.').filter((t) => t.id.split('.').length === 2).map((t) => ({ name: camel(t.id), step: Number(value(t)) })),
    defaultWeights: list('$font-weight.default.').map((t) => ({ name: camel(t.id), weight: camel(weightOf(t).id) })),
    lineHeightRatio: Number(value(model.tokens.get('$line-height.ratio'))),
    letterSpacingRatio: Number(value(model.tokens.get('$letter-spacing.ratio'))),
    fontFamily: String(value(model.tokens.get('$font-family.base'))),
  };
}

export const num = (n) => (Number.isInteger(n) ? String(n) : String(n));
export const bytes = (hex) => [hex.slice(1, 3), hex.slice(3, 5), hex.slice(5, 7)];
