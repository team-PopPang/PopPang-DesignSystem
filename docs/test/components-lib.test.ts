import { describe, expect, it } from 'vitest';
import { componentPlatforms, getComponent, specRows } from '../lib/components';

// dist/json/components.json을 사양 표 · 플랫폼 지원으로 바꾸는 순수 함수(R13, D-83).
describe('components-lib', () => {
  it('Button · Chip을 읽어요', () => {
    expect(getComponent('button')?.name).toBe('Button');
    expect(getComponent('chip')?.name).toBe('Chip');
    expect(getComponent('nothing')).toBeUndefined();
  });

  it('플랫폼 지원은 앱 세트 3개와 웹 세트 1개예요', () => {
    expect(componentPlatforms('button')).toEqual([
      { platform: 'ios', label: 'iOS', set: 'app' },
      { platform: 'android', label: 'Android', set: 'app' },
      { platform: 'react-native', label: 'React Native', set: 'app' },
      { platform: 'web', label: '웹', set: 'web' },
    ]);
  });

  it('사양 표 행은 정의 · 상태 · 슬롯.속성마다 하나이고 토큰 이름과 푼 값을 가져요', () => {
    const rows = specRows('button', 'app');
    const primary = rows.find((r) => r.definition === 'variant=primary' && r.state === 'enabled' && r.property === 'root.color');
    expect(primary).toEqual({ definition: 'variant=primary', state: 'enabled', property: 'root.color', ref: '$color.role.brand', value: '#FF7A00' });
    const opacity = rows.find((r) => r.definition === 'base' && r.state === 'disabled');
    expect(opacity).toEqual({ definition: 'base', state: 'disabled', property: 'root.opacity', ref: null, value: '0.4' });
    expect(specRows('button', 'app')).toHaveLength(21);
    expect(specRows('button', 'web')).toHaveLength(22);
    expect(specRows('chip', 'app')).toHaveLength(16);
    expect(specRows('chip', 'web')).toHaveLength(15);
  });
});
