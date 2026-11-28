// 원천 모델을 검사한다. 오류가 없으면 빈 배열을 돌려준다.
// code: name-invalid · collection-missing · mode-missing · alias-missing · alias-cycle · platform-invalid · set-mismatch
export const PLATFORMS = ['ios', 'android', 'react-native', 'web'];
const NAME = /^\$[a-z][a-z0-9-]*(\.[a-z0-9][a-z0-9_-]*)+$/;

export const isAlias = (value) => typeof value === 'string' && value.startsWith('$');

export function validateSet(model) {
  const errors = [];
  const add = (code, id, message) => errors.push({ code, id, message });

  for (const f of model.files) {
    if (f.set !== model.set) add('set-mismatch', f.file, `metadata.set이 ${f.set}인데 ${model.set} 세트에 있어요`);
    if (!f.platforms.length) add('platform-invalid', f.file, 'metadata.platforms가 비어 있어요');
    for (const p of f.platforms) if (!PLATFORMS.includes(p)) add('platform-invalid', f.file, `지원 플랫폼이 아니에요: ${p}`);
  }

  for (const token of model.tokens.values()) {
    if (!NAME.test(token.id)) add('name-invalid', token.id, '$<종류>.<이름> 형식이 아니에요');
    const modes = model.collections.get(token.collection);
    if (!modes) {
      add('collection-missing', token.id, `컬렉션이 없어요: ${token.collection}`);
      continue;
    }
    for (const mode of modes) {
      if (!(mode in token.values)) add('mode-missing', token.id, `모드 값이 없어요: ${mode}`);
    }
    for (const [mode, value] of Object.entries(token.values)) {
      if (!isAlias(value)) continue;
      const result = resolve(model, token.id, mode);
      if (result.error) add(result.error, token.id, result.message);
    }
  }
  return errors;
}

// 토큰 하나의 모드 값을 alias를 따라 끝까지 푼다.
export function resolve(model, id, mode) {
  const chain = [id];
  let current = model.tokens.get(id);
  let value = current?.values?.[mode];
  while (isAlias(value)) {
    if (chain.includes(value)) return { error: 'alias-cycle', message: `alias가 돌아요: ${[...chain, value].join(' → ')}`, chain };
    const next = model.tokens.get(value);
    if (!next) return { error: 'alias-missing', message: `같은 세트에 없는 토큰이에요: ${value}`, chain };
    chain.push(value);
    current = next;
    value = next.values[mode] ?? next.values.default;
  }
  return { value, chain };
}
