import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { loadSet } from './load.mjs';
import { isAlias, resolve } from './validate.mjs';

// 컴포넌트 스펙(seed rootage `kind: ComponentSpec` 형식)을 읽고 검사한다.
// 세트마다 components/<세트>/*.yaml이 있고, 값의 `$` 참조는 같은 세트 토큰(tokens/<세트>/)에서 푼다.
// code: component-ref-unknown · component-ref-cross-set · component-color-literal
//       component-slot-unknown · component-variant-unknown · component-platform-invalid
export const SETS = ['app', 'web'];
// 앱 세트의 web은 웹 스펙이 따로 없는 컴포넌트예요. 웹 코드도 앱 세트 값으로 그려서 네 플랫폼이 같은 모습이에요(9차).
export const SET_PLATFORMS = { app: ['ios', 'android', 'react-native', 'web'], web: ['web'] };
export const STATES = ['enabled', 'pressed', 'disabled', 'selected'];

// dirs: 세트 → 컴포넌트 폴더. 없으면 <root>/components/<세트>/를 읽는다. 폴더가 없으면 그 세트는 비어 있다.
export function loadComponents(root, { dirs } = {}) {
  const tokens = Object.fromEntries(SETS.map((set) => [set, loadSet(path.join(root, 'tokens', set), set)]));
  const folders = dirs ?? Object.fromEntries(SETS.map((set) => [set, path.join(root, 'components', set)]));
  const components = [];
  const errors = [];

  for (const [set, dir] of Object.entries(folders)) {
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir).filter((f) => f.endsWith('.yaml')).sort()) {
      const doc = parse(readFileSync(path.join(dir, file), 'utf8'));
      if (doc?.kind !== 'ComponentSpec') continue;
      const meta = doc.metadata ?? {};
      const component = {
        id: meta.id,
        name: meta.name,
        description: meta.description,
        set,
        platforms: meta.platforms ?? [],
        schema: { slots: doc.data?.schema?.slots ?? {}, variants: doc.data?.schema?.variants ?? {} },
        definitions: doc.data?.definitions ?? {},
        file: `${set}/${file}`,
      };
      components.push(component);
      errors.push(...validateComponent(component, meta.set, tokens));
    }
  }
  // 웹 스펙이 있으면 웹 값은 거기서만 나와요. 두 곳이 다 web을 가지면 어느 값인지 알 수 없어요.
  for (const c of components) {
    if (c.set === 'app' && c.platforms.includes('web') && components.some((x) => x.set === 'web' && x.id === c.id)) {
      errors.push({ code: 'component-platform-invalid', id: `${c.file} metadata.platforms`, message: `${c.id}는 웹 스펙이 따로 있어서 앱 세트에 web을 적을 수 없어요` });
    }
  }
  return { components, errors, tokens };
}

function validateComponent(c, metaSet, tokens) {
  const errors = [];
  const add = (code, where, message) => errors.push({ code, id: `${c.file} ${where}`.trim(), message });

  const allowed = SET_PLATFORMS[c.set] ?? [];
  if (metaSet !== c.set) add('component-platform-invalid', 'metadata.set', `metadata.set이 ${metaSet}인데 ${c.set} 폴더에 있어요`);
  if (!c.platforms.length) add('component-platform-invalid', 'metadata.platforms', 'metadata.platforms가 비어 있어요');
  for (const p of c.platforms) {
    if (!allowed.includes(p)) add('component-platform-invalid', 'metadata.platforms', `${c.set} 세트가 지원하지 않는 플랫폼이에요: ${p}`);
  }

  const other = SETS.find((s) => s !== c.set);
  for (const [key, states] of Object.entries(c.definitions)) {
    if (!definitionKnown(c.schema.variants, key)) add('component-variant-unknown', key, `schema.variants에 없는 정의 키예요: ${key}`);
    for (const [state, slots] of Object.entries(states ?? {})) {
      if (!STATES.includes(state)) add('component-variant-unknown', `${key}:${state}`, `상태가 아니에요: ${state} (${STATES.join(' · ')})`);
      for (const [slot, props] of Object.entries(slots ?? {})) {
        const known = c.schema.slots[slot]?.properties;
        if (!known) {
          add('component-slot-unknown', `${key}:${state} ${slot}`, `schema.slots에 없는 슬롯이에요: ${slot}`);
          continue;
        }
        for (const [prop, value] of Object.entries(props ?? {})) {
          const where = `${key}:${state} ${slot}.${prop}`;
          const type = known[prop]?.type;
          if (!type) {
            add('component-slot-unknown', where, `${slot} 슬롯에 없는 속성이에요: ${prop}`);
            continue;
          }
          if (isAlias(value)) {
            if (tokens[c.set]?.tokens.has(value)) continue;
            if (tokens[other]?.tokens.has(value)) add('component-ref-cross-set', where, `${other} 세트 토큰이에요: ${value}`);
            else add('component-ref-unknown', where, `없는 토큰이에요: ${value}`);
          } else if (type === 'color') {
            add('component-color-literal', where, `색은 $color.* 참조만 써요: ${value}`);
          }
        }
      }
    }
  }
  return errors;
}

// `base` 또는 `<축>=<값>`(쉼표로 여러 축)이 schema.variants에 있는지 본다.
function definitionKnown(variants, key) {
  if (key === 'base') return true;
  return key.split(',').every((part) => {
    const [axis, value] = part.split('=');
    return Boolean(variants[axis]?.values && value in variants[axis].values);
  });
}

// 정의의 값을 같은 세트 토큰으로 푼다. 참조는 { ref, value }, 값은 { value }.
export function resolveComponent(c, model) {
  const out = {};
  for (const [key, states] of Object.entries(c.definitions)) {
    out[key] = {};
    for (const [state, slots] of Object.entries(states ?? {})) {
      out[key][state] = {};
      for (const [slot, props] of Object.entries(slots ?? {})) {
        out[key][state][slot] = {};
        for (const [prop, value] of Object.entries(props ?? {})) {
          out[key][state][slot][prop] = isAlias(value) ? { ref: value, value: resolveToken(model, value) } : { value };
        }
      }
    }
  }
  return out;
}

function resolveToken(model, id) {
  const token = model.tokens.get(id);
  const mode = model.collections.get(token.collection)?.[0] ?? Object.keys(token.values)[0];
  return resolve(model, id, mode).value;
}
