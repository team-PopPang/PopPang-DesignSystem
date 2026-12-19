import { describe, expect, it } from 'vitest';
import { exampleNames, exampleSources, hasPreview, hasWebExample, PLATFORMS, registrySources } from '../lib/examples';
import { componentStatus } from '../lib/component-status';
import { SHARED } from '../../test/helpers/home-components.mjs';

// 예제 파일 docs/examples/<플랫폼>/<컴포넌트>/<이름>.<확장자>를 이름으로 찾아 코드 탭 원문을 내요(R11 · R12, D-89).
describe('examples-lib', () => {
  it('플랫폼 탭 순서는 SwiftUI · Compose · React Native · 웹 · TypeScript예요', () => {
    expect(PLATFORMS.map((p) => p.label)).toEqual(['SwiftUI', 'Compose', 'React Native', '웹', 'TypeScript']);
  });

  it('컴포넌트마다 웹 예제가 있고 preview를 포함해요', () => {
    for (const id of ['button', 'chip']) {
      const names = exampleNames(id);
      expect(names, id).toContain(`${id}/preview`);
      for (const name of names) expect(hasWebExample(name), name).toBe(true);
    }
    expect(exampleNames('button')).toEqual(['button/disabled', 'button/preview', 'button/sizes', 'button/variants']);
    expect(exampleNames('chip')).toEqual(['chip/group', 'chip/preview']);
  });

  it('없는 예제 이름은 웹 예제가 아니에요', () => {
    expect(hasWebExample('button/nothing')).toBe(false);
  });

  it('코드 탭 원문은 예제 파일이 있는 플랫폼만 정해진 순서로 내요', () => {
    const sources = exampleSources('button/preview');
    expect(sources.map((s) => s.platform)).toEqual(sources.map((s) => s.platform).sort((a, b) => PLATFORMS.findIndex((p) => p.id === a) - PLATFORMS.findIndex((p) => p.id === b)));
    const web = sources.find((s) => s.platform === 'web');
    expect(web?.lang).toBe('tsx');
    expect(web?.code).toContain("from '@team-poppang/poppang-design-react'");
    expect(web?.code).toMatch(/export default function/);
  });

  it('웹 예제는 패키지에서 Button · Chip을 가져오고 hex · px 값을 쓰지 않아요', () => {
    for (const name of [...exampleNames('button'), ...exampleNames('chip')]) {
      const code = exampleSources(name).find((s) => s.platform === 'web')!.code;
      expect(code, name).toContain("from '@team-poppang/poppang-design-react'");
      expect(code, name).not.toMatch(/#[0-9a-f]{3,8}\b|\d+px/i);
    }
  });

  it('설치 절 구현 코드는 앱 3개 플랫폼의 registry 파일이에요', () => {
    expect(registrySources('button').map((s) => s.file)).toEqual([
      'registry/ios/PopPangButtonStyle.swift',
      'registry/android/PopPangButton.kt',
      'registry/react-native/PopPangButton.tsx',
    ]);
    expect(registrySources('chip').map((s) => s.platform)).toEqual(['ios', 'android', 'react-native']);
    expect(registrySources('nothing')).toEqual([]);
  });

  it('공용 컴포넌트(8차)는 예제와 구현 코드가 iOS · Android · TypeScript 세 벌이에요', () => {
    for (const id of SHARED) {
      expect(hasPreview(`${id}/preview`), id).toBe(true);
      expect(exampleSources(`${id}/preview`).map((s) => s.platform), id).toEqual(['ios', 'android', 'typescript']);
      expect(registrySources(id).map((s) => s.platform), id).toEqual(['ios', 'android', 'typescript']);
      // 예제는 앱에 복사한 파일을 부르는 모양으로 보여요.
      const code = exampleSources(`${id}/preview`).at(-1)!.code;
      expect(code, id).toContain("from './PopPang");
      expect(code, id).not.toContain('registry/');
    }
  });

  it('구현 현황은 코드가 있으면 code, 스펙만 있으면 spec, 없으면 none이에요', () => {
    const states = (id: string) => componentStatus(id).map((s) => s.state);
    expect(states('button')).toEqual(['code', 'code', 'code', 'code', 'none']);
    expect(states('sort-button')).toEqual(['spec', 'none', 'none', 'none', 'none']);
    expect(states('tab-bar')).toEqual(['code', 'code', 'none', 'none', 'code']);
  });
});
