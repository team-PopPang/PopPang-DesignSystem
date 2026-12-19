// 예제 파일 docs/examples/<플랫폼>/<컴포넌트>/<이름>.<확장자>를 이름(`<컴포넌트>/<이름>`)으로 찾는다(R11 · R12).
// 원문은 import.meta.glob `?raw`로 빌드 때 읽는다(D-89). astro를 import하지 않아 루트 vitest로 검사한다.
export const PLATFORMS = [
  { id: 'ios', label: 'SwiftUI', ext: 'swift', lang: 'swift' },
  { id: 'android', label: 'Compose', ext: 'kt', lang: 'kotlin' },
  { id: 'react-native', label: 'React Native', ext: 'tsx', lang: 'tsx' },
  { id: 'web', label: '웹', ext: 'tsx', lang: 'tsx' },
] as const;

export type PlatformId = (typeof PLATFORMS)[number]['id'];

export interface ExampleSource {
  platform: PlatformId;
  label: string;
  lang: string;
  file: string;
  code: string;
}

const RAW = import.meta.glob<string>('../examples/*/*/*.{tsx,swift,kt}', { query: '?raw', import: 'default', eager: true });
// 복사해 쓰는 구현 코드(D-85). 설치 절의 플랫폼 탭에 보여요(D-106).
const REGISTRY = import.meta.glob<string>('../registry/*/*.{tsx,swift,kt}', { query: '?raw', import: 'default', eager: true });

// '../examples/web/button/preview.tsx' → { platform: 'web', name: 'button/preview' }
const FILES = Object.entries(RAW).map(([path, code]) => {
  const [platform, component, file] = path.slice('../examples/'.length).split('/');
  return { platform, name: `${component}/${file.replace(/\.[^.]+$/, '')}`, file: `${platform}/${component}/${file}`, code };
});

export function hasWebExample(name: string): boolean {
  return FILES.some((f) => f.platform === 'web' && f.name === name);
}

/** 컴포넌트의 웹 예제 이름(사전순). */
export function exampleNames(component: string): string[] {
  return FILES.filter((f) => f.platform === 'web' && f.name.startsWith(`${component}/`))
    .map((f) => f.name)
    .sort();
}

/** 설치 절의 구현 코드. `PopPang<컴포넌트>`로 시작하는 registry 파일을 플랫폼 순서로. Button · Chip의 웹 코드는 React 패키지(packages/react)라 여기 없어요. */
export function registrySources(component: string): ExampleSource[] {
  const prefix = `PopPang${component.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('')}`;
  return PLATFORMS.flatMap((p) =>
    Object.entries(REGISTRY)
      .filter(([path]) => path.startsWith(`../registry/${p.id}/${prefix}`) && path.endsWith(`.${p.ext}`))
      .map(([path, code]) => ({ platform: p.id, label: p.label, lang: p.lang, file: path.slice('../'.length), code: code.replace(/\n+$/, '') })),
  );
}

/** 코드 탭 원문. 그 예제 파일이 있는 플랫폼만 SwiftUI · Compose · React Native · 웹 순서로. */
export function exampleSources(name: string): ExampleSource[] {
  return PLATFORMS.flatMap((p) => {
    const f = FILES.find((x) => x.platform === p.id && x.name === name && x.file.endsWith(`.${p.ext}`));
    return f ? [{ platform: p.id, label: p.label, lang: p.lang, file: f.file, code: f.code.replace(/\n+$/, '') }] : [];
  });
}
