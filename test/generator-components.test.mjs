import { describe, expect, it } from 'vitest';
import { generateComponentCss } from '../src/generators/component-css.mjs';
import { generateComponentsJson } from '../src/generators/components-json.mjs';
import { loadComponents } from '../src/model/component.mjs';
import { expected, sourceVersion } from './helpers/app-model.mjs';
import { HOME, SHARED } from './helpers/home-components.mjs';

const root = new URL('../', import.meta.url).pathname;
const model = () => loadComponents(root);
const BASE = ['button', 'chip'];

describe('generator-components · components.json', () => {
  const out = generateComponentsJson(model(), { version: sourceVersion() });
  const json = JSON.parse(out);

  it('기대한 components.json을 그대로 만든다', () => {
    expect(out).toBe(expected('components.json'));
  });

  it('머리에 원천 버전이 있고 컴포넌트마다 세트별 platforms · schema · definitions가 있다', () => {
    expect(JSON.parse(generateComponentsJson(model(), { version: '9.9.9' })).$generated.sourceVersion).toBe('9.9.9');
    expect(json.components.map((c) => c.id)).toEqual([...BASE, ...HOME, ...SHARED].sort());
    for (const c of json.components) {
      if (SHARED.includes(c.id)) {
        // 공용 컴포넌트는 iOS · Android가 같이 쓰는 앱 세트 스펙이에요(8차).
        expect(Object.keys(c.sets)).toEqual(['app']);
        expect(c.sets.app.platforms).toEqual(['ios', 'android']);
        continue;
      }
      if (HOME.includes(c.id)) {
        // 홈 화면 컴포넌트는 iOS 값만 있는 앱 세트 스펙이에요(6차 D-7).
        expect(Object.keys(c.sets)).toEqual(['app']);
        expect(c.sets.app.platforms).toEqual(['ios']);
        expect(Object.keys(c.sets.app.schema.slots).length).toBeGreaterThan(0);
        continue;
      } else {
        expect(Object.keys(c.sets)).toEqual(['app', 'web']);
        expect(c.sets.app.platforms).toEqual(['ios', 'android', 'react-native']);
        expect(c.sets.web.platforms).toEqual(['web']);
      }
      expect(c.sets.app.schema.slots.root).toBeDefined();
    }
  });

  it('토큰 참조는 ref와 같은 세트에서 푼 value를 함께 낸다', () => {
    const button = json.components.find((c) => c.id === 'button');
    expect(button.sets.app.definitions['variant=primary'].enabled.root.color).toEqual({ ref: '$color.role.brand', value: '#FF7A00' });
    expect(button.sets.web.definitions['variant=primary'].enabled.root.color).toEqual({ ref: '$color.role.brand-strong', value: '#BC3A28' });
    expect(button.sets.app.definitions.base.disabled.root.opacity).toEqual({ value: 0.4 });
  });
});

describe('generator-components · poppang-components.css', () => {
  const out = generateComponentCss(model(), { version: sourceVersion() });

  it('기대한 poppang-components.css를 그대로 만든다', () => {
    expect(out).toBe(expected('poppang-components.css'));
  });

  it('머리 주석에 생성 파일 안내와 원천 버전이 있다', () => {
    const v = generateComponentCss(model(), { version: '9.9.9' });
    expect(v).toContain('생성 파일. 직접 고치지 않는다');
    expect(v).toContain('원천 버전 9.9.9');
  });

  it('recipe 클래스와 상태 selector를 쓴다', () => {
    for (const s of ['.pp-button {', '.pp-button--variant_primary {', '.pp-button--size_large {', '.pp-button__label {', '.pp-chip {', '.pp-chip__label {']) expect(out).toContain(s);
    expect(out).toContain('.pp-button:is(:disabled,[disabled]) {');
    expect(out).toContain('.pp-button--variant_primary:is(:active,[data-active]) {');
    expect(out).toContain('.pp-chip[aria-pressed=true] {');
    expect(out).toContain('.pp-chip[aria-pressed=true] .pp-chip__label {');
    expect(out).toContain('.pp-button:focus-visible {');
  });

  it('색은 --pp-color-role-* 변수, 치수는 rem이고 hex · 앱 세트 값을 쓰지 않는다', () => {
    expect(out).toContain('background-color: var(--pp-color-role-brand-strong);');
    expect(out).toContain('min-height: 2.75rem;');
    expect(out).toContain('padding-inline: 1.25rem;');
    expect(out).not.toMatch(/#[0-9a-f]{3,6}\b/i);
    expect(out).not.toContain('text-on-brand');
  });

  it('컴포넌트 안에서 비활성 규칙은 눌림보다, 선택 규칙은 눌림보다 뒤에 있다', () => {
    const button = out.slice(0, out.indexOf('.pp-chip {'));
    expect(button.lastIndexOf('.pp-button:is(:disabled,[disabled])')).toBeGreaterThan(button.lastIndexOf(':is(:active,[data-active])'));
    const chip = out.slice(out.indexOf('.pp-chip {'));
    expect(chip.indexOf('.pp-chip[aria-pressed=true]')).toBeGreaterThan(chip.lastIndexOf(':is(:active,[data-active])'));
  });
});
