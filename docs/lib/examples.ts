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

/** 코드 탭 원문. 그 예제 파일이 있는 플랫폼만 SwiftUI · Compose · React Native · 웹 순서로. */
export function exampleSources(name: string): ExampleSource[] {
  return PLATFORMS.flatMap((p) => {
    const f = FILES.find((x) => x.platform === p.id && x.name === name && x.file.endsWith(`.${p.ext}`));
    return f ? [{ platform: p.id, label: p.label, lang: p.lang, file: f.file, code: f.code.replace(/\n+$/, '') }] : [];
  });
}
