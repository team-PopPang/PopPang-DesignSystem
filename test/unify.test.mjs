import { describe, expect, it } from 'vitest';
import { resolve } from '../src/model/validate.mjs';
import { generateKotlin } from '../src/generators/kotlin.mjs';
import { generateReactNative } from '../src/generators/react-native.mjs';
import { evalReactNative } from './helpers/rn-eval.mjs';
import { generateSwift } from '../src/generators/swift.mjs';
import { appModel, webModel } from './helpers/app-model.mjs';

// R15: Swift · Kotlin 출력의 이름 · 값이 앱 세트와 하나하나 같고 둘이 서로 같다. 웹 세트 값은 없다.
const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const hex = (n) => n.toString(16).toUpperCase().padStart(2, '0');

function swiftValues(out) {
  const colors = {};
  const sizes = {};
  for (const m of out.matchAll(/static let (\w+) = Color\(red: 0x(\w\w) \/ 255, green: 0x(\w\w) \/ 255, blue: 0x(\w\w) \/ 255\)/g)) colors[m[1]] = `#${m[2]}${m[3]}${m[4]}`;
  const palette = { ...colors };
  for (const m of out.matchAll(/static let (\w+) = Palette\.(\w+)/g)) colors[m[1]] = palette[m[2]];
  for (const m of out.matchAll(/static let (\w+): CGFloat = ([\d.]+)/g)) sizes[m[1]] = Number(m[2]);
  return { colors, sizes };
}

function kotlinValues(out) {
  const colors = {};
  const sizes = {};
  for (const m of out.matchAll(/val (\w+) = Color\(0xFF(\w{6})\)/g)) colors[m[1]] = `#${m[2]}`;
  const palette = { ...colors };
  for (const m of out.matchAll(/val (\w+) = PPPalette\.(\w+)/g)) colors[m[1]] = palette[m[2]];
  for (const m of out.matchAll(/val (\w+) = ([\d.]+)\.(dp|sp)/g)) sizes[m[1]] = Number(m[2]);
  return { colors, sizes };
}

function expectedValues(model) {
  const colors = {};
  const sizes = {};
  for (const t of model.tokens.values()) {
    const mode = Object.keys(t.values)[0];
    const { value } = resolve(model, t.id, mode);
    const name = camel(t.id.split('.').pop());
    if (t.id.startsWith('$color.')) colors[name] = String(value).toUpperCase();
    if (/^\$(dimension|radius|font-size)\./.test(t.id)) sizes[name] = parseFloat(value);
  }
  return { colors, sizes };
}

function rnValues(tokens) {
  return {
    colors: { ...tokens.palette, ...tokens.color },
    sizes: { ...tokens.spacing, ...tokens.radius, ...tokens.fontSize },
  };
}

describe('unify', () => {
  const model = appModel();
  const rnSource = generateReactNative(model, { version: '0.1.0' });
  const swift = generateSwift(model, { version: '0.1.0' });
  const kotlin = generateKotlin(model, { version: '0.1.0' });

  it('Swift 출력이 앱 세트 값과 같다', () => {
    expect(swiftValues(swift)).toEqual(expectedValues(model));
  });

  it('Kotlin 출력이 앱 세트 값과 같다', () => {
    expect(kotlinValues(kotlin)).toEqual(expectedValues(model));
  });

  it('Swift와 Kotlin 출력이 서로 같다', () => {
    expect(swiftValues(swift)).toEqual(kotlinValues(kotlin));
  });

  it('React Native 출력이 앱 세트 값과 같고 Swift와도 같다', async () => {
    const rn = rnValues(await evalReactNative(rnSource));
    expect(rn).toEqual(expectedValues(model));
    expect(rn).toEqual(swiftValues(swift));
  });

  it('웹 세트에만 있는 값이 앱 출력에 없다', () => {
    const appHex = new Set(Object.values(expectedValues(model).colors));
    const webOnly = [...webModel().tokens.values()]
      .map((t) => String(Object.values(t.values)[0]).toUpperCase())
      .filter((v) => v.startsWith('#') && !appHex.has(v));
    expect(webOnly.length).toBeGreaterThan(0);
    const swiftHex = Object.values(swiftValues(swift).colors);
    const kotlinHex = Object.values(kotlinValues(kotlin).colors);
    for (const v of webOnly) {
      expect(swiftHex).not.toContain(v);
      expect(kotlinHex).not.toContain(v);
    }
    expect(swift).not.toContain('Pretendard');
    expect(rnSource).not.toContain('Pretendard');
    for (const v of webOnly) expect(rnSource.toUpperCase()).not.toContain(v);
    expect(kotlin).not.toContain('Pretendard');
  });
});
