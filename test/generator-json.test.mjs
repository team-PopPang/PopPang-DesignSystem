import { describe, expect, it } from 'vitest';
import { generateCss } from '../src/generators/css.mjs';
import { generateJson } from '../src/generators/json.mjs';
import { generateKotlin } from '../src/generators/kotlin.mjs';
import { generateReactNative } from '../src/generators/react-native.mjs';
import { generateSwift } from '../src/generators/swift.mjs';
import { appModel, expected, sourceVersion, webModel } from './helpers/app-model.mjs';

describe('generator-json', () => {
  const app = appModel();
  const web = webModel();
  const out = generateJson({ app, web }, { version: sourceVersion() });
  const doc = JSON.parse(out);
  const byId = (set, id) => doc.tokens.find((t) => t.set === set && t.id === id);

  it('두 세트에서 기대한 tokens.json을 그대로 만든다', () => {
    expect(out).toBe(expected('tokens.json'));
  });

  it('$generated에 안내와 원천 버전이 있다', () => {
    const v = JSON.parse(generateJson({ app, web }, { version: '9.9.9' }));
    expect(v.$generated.sourceVersion).toBe('9.9.9');
    expect(v.$generated.note).toContain('생성 파일. 직접 고치지 않는다');
  });

  it('두 세트의 토큰을 모두 담는다', () => {
    expect(doc.tokens.filter((t) => t.set === 'app')).toHaveLength(app.tokens.size);
    expect(doc.tokens.filter((t) => t.set === 'web')).toHaveLength(web.tokens.size);
  });

  it('토큰마다 세트 · 종류 · 컬렉션 · 값 · alias 체인 · 지원 플랫폼 · 세 이름이 있다', () => {
    const brand = byId('app', '$color.role.brand');
    expect(brand).toMatchObject({
      set: 'app',
      kind: 'color',
      category: 'role',
      collection: 'color',
      values: { 'theme-light': '$color.palette.main-orange' },
      resolved: { 'theme-light': '#FF7A00' },
      aliasChain: ['$color.role.brand', '$color.palette.main-orange'],
      platforms: ['ios', 'android', 'react-native'],
      names: { swift: 'PPTokens.Role.brand', kotlin: 'PPColor.brand', reactNative: 'ppTokens.color.brand', css: null },
    });
    const webBrand = byId('web', '$color.role.brand');
    expect(webBrand).toMatchObject({
      resolved: { 'theme-light': '#E8503C' },
      platforms: ['web'],
      names: { swift: null, kotlin: null, reactNative: null, css: '--pp-color-role-brand' },
    });
  });

  it('적힌 이름이 실제 생성 파일에 있다', () => {
    const swift = generateSwift(app, { version: '0.1.0' });
    const kotlin = generateKotlin(app, { version: '0.1.0' });
    const css = generateCss(web, { version: '0.1.0' });
    const rn = generateReactNative(app, { version: '0.1.0' });
    const last = (n) => n.split('.').pop();
    for (const t of doc.tokens) {
      if (t.names.swift) expect(swift, t.id).toMatch(new RegExp(`(let|case) ${last(t.names.swift)}\\b`));
      if (t.names.kotlin) expect(kotlin, t.id).toMatch(new RegExp(`(val |\\n    )${last(t.names.kotlin)}\\b`));
      if (t.names.css) expect(css, t.id).toContain(`${t.names.css}:`);
      if (t.names.reactNative) expect(rn, t.id).toMatch(new RegExp(`\\b${last(t.names.reactNative)}:`));
    }
  });
});
