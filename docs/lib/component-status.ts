// 컴포넌트 구현 현황(8차). 스펙이 지원한다고 적은 플랫폼과 실제 구현 코드 파일을 견줘 상태를 내는 순수 함수예요.
import { componentPlatforms, getComponent } from './components';
import { registrySources } from './examples';

export type StatusState = 'code' | 'spec' | 'none';

export const STATUS_PLATFORMS = [
  { id: 'ios', label: 'iOS' },
  { id: 'android', label: 'Android' },
  { id: 'react-native', label: 'React Native' },
  { id: 'web', label: '웹' },
  { id: 'typescript', label: 'TypeScript' },
] as const;

/** `code` 구현 코드가 있음, `spec` 스펙 값만 있음, `none` 없음. 웹 코드는 React 패키지(웹 세트가 있는 컴포넌트)예요. */
export function componentStatus(id: string): { platform: string; state: StatusState }[] {
  const supported = new Set(componentPlatforms(id).map((p) => p.platform));
  const code = new Set<string>(registrySources(id).map((s) => s.platform));
  if (getComponent(id)?.sets.web) code.add('web');
  return STATUS_PLATFORMS.map(({ id: platform }) => ({ platform, state: code.has(platform) ? 'code' : supported.has(platform) ? 'spec' : 'none' }));
}
