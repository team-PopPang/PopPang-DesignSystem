import { describe, expect, it } from 'vitest';
import { loadComponents, resolveComponent } from '../src/model/component.mjs';
import { DETAIL, FOUR, FOUR_PLATFORMS, HOME, SCREEN, SHARED } from './helpers/home-components.mjs';

const root = new URL('../', import.meta.url).pathname;
const fixture = (name) => new URL(`./fixtures/components/${name}/`, import.meta.url).pathname;
const codes = (name, set = 'app') => loadComponents(root, { dirs: { [set]: fixture(name) } }).errors.map((e) => e.code);

describe('component-spec', () => {
  it('원천 컴포넌트 스펙은 오류가 없다', () => {
    const { errors, components } = loadComponents(root);
    expect(errors).toEqual([]);
    expect(components.map((c) => `${c.set}/${c.id}`).sort()).toEqual(['app/button', 'app/chip', ...FOUR.map((id) => `app/${id}`), 'web/button', 'web/chip'].sort());
  });

  it('앱 세트는 ios · android · react-native, 웹 세트는 web을 지원한다. 홈 · 공용 컴포넌트는 앱 세트 값으로 네 플랫폼을 모두 지원한다', () => {
    for (const c of loadComponents(root).components) {
      if (FOUR.includes(c.id)) expect(c.platforms).toEqual(FOUR_PLATFORMS);
      else expect(c.platforms).toEqual(c.set === 'app' ? ['ios', 'android', 'react-native'] : ['web']);
    }
  });

  it('Button 상태는 enabled · pressed · disabled, Chip 상태는 enabled · pressed · selected다', () => {
    const states = (c) => [...new Set(Object.values(c.definitions).flatMap((d) => Object.keys(d)))].sort();
    for (const c of loadComponents(root).components.filter((x) => !FOUR.includes(x.id))) {
      expect(states(c)).toEqual(c.id === 'button' ? ['disabled', 'enabled', 'pressed'] : ['enabled', 'pressed', 'selected']);
    }
  });

  it('홈 화면 컴포넌트 상태는 enabled를 가지고, pressed · selected는 iOS에 있는 것만 둔다', () => {
    const states = (c) => [...new Set(Object.values(c.definitions).flatMap((d) => Object.keys(d)))].sort();
    const want = { 'grid-popup-cell': ['enabled', 'selected'], 'home-navigation-bar': ['enabled', 'pressed'] };
    for (const c of loadComponents(root).components.filter((x) => HOME.includes(x.id))) {
      expect(states(c), c.id).toEqual(want[c.id] ?? ['enabled']);
    }
  });

  it('공용 컴포넌트 상태는 enabled를 가지고, selected는 고르는 컴포넌트에만 둔다', () => {
    const states = (c) => [...new Set(Object.values(c.definitions).flatMap((d) => Object.keys(d)))].sort();
    for (const c of loadComponents(root).components.filter((x) => SHARED.includes(x.id))) {
      expect(states(c), c.id).toEqual(['segmented-control', 'select-sheet', 'tab-bar'].includes(c.id) ? ['enabled', 'selected'] : ['enabled']);
    }
  });

  it('화면에서 뽑은 컴포넌트 상태는 enabled를 가지고, 누르거나 고르거나 막는 것만 상태를 더 둔다', () => {
    const states = (c) => [...new Set(Object.values(c.definitions).flatMap((d) => Object.keys(d)))].sort();
    const want = {
      'icon-button': ['enabled', 'pressed'],
      'empty-state': ['enabled', 'pressed'],
      switch: ['disabled', 'enabled', 'selected'],
      calendar: ['enabled', 'selected'],
      'list-popup-cell': ['enabled', 'selected'],
      'page-indicator': ['enabled', 'selected'],
      'bottom-action-bar': ['enabled', 'pressed', 'selected'],
      'dropdown-menu': ['enabled', 'selected'],
      'filter-chip': ['enabled', 'selected'],
      'popup-preview-card': ['enabled', 'selected'],
    };
    for (const c of loadComponents(root).components.filter((x) => [...SCREEN, ...DETAIL].includes(x.id))) {
      expect(states(c), c.id).toEqual(want[c.id] ?? ['enabled']);
    }
  });

  it('토큰 참조를 같은 세트 값으로 푼다', () => {
    const { components, tokens } = loadComponents(root);
    const button = components.find((c) => c.set === 'app' && c.id === 'button');
    const resolved = resolveComponent(button, tokens.app);
    expect(resolved['variant=primary'].enabled.root.color).toEqual({ ref: '$color.role.brand', value: '#FF7A00' });
  });

  it('없는 토큰을 가리키면 오류다', () => expect(codes('ref-unknown')).toContain('component-ref-unknown'));
  it('다른 세트 토큰을 가리키면 오류다', () => expect(codes('ref-cross-set', 'web')).toContain('component-ref-cross-set'));
  it('색에 hex를 쓰면 오류다', () => expect(codes('color-literal')).toContain('component-color-literal'));
  it('schema에 없는 슬롯 · 속성을 쓰면 오류다', () => expect(codes('slot-unknown')).toContain('component-slot-unknown'));
  it('schema에 없는 변형 · 상태를 쓰면 오류다', () => expect(codes('variant-unknown')).toContain('component-variant-unknown'));
  it('세트와 platforms가 맞지 않으면 오류다', () => expect(codes('platform-invalid', 'web')).toContain('component-platform-invalid'));
});
