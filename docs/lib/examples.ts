// 예제 파일 docs/examples/<플랫폼>/<컴포넌트>/<이름>.<확장자>를 이름(`<컴포넌트>/<이름>`)으로 찾는다(R11 · R12).
// 원문은 import.meta.glob `?raw`로 빌드 때 읽는다(D-89). astro를 import하지 않아 루트 vitest로 검사한다.
export const PLATFORMS = [
  { id: 'ios', label: 'SwiftUI', ext: 'swift', lang: 'swift' },
  { id: 'android', label: 'Compose', ext: 'kt', lang: 'kotlin' },
  { id: 'react-native', label: 'React Native', ext: 'tsx', lang: 'tsx' },
  { id: 'web', label: '웹', ext: 'tsx', lang: 'tsx' },
  // 문서 미리보기를 그리는 React 코드예요. 값은 앱 세트(ppTokens)라 앱과 같은 모습이에요(8차).
  { id: 'typescript', label: 'TypeScript', ext: 'tsx', lang: 'tsx' },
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
// 앱이 복사해 두는 구현 코드(D-85). 설치 절의 플랫폼 탭에 보여요(D-106).
const REGISTRY = import.meta.glob<string>('../registry/*/*.{tsx,swift,kt}', { query: '?raw', import: 'default', eager: true });

// '../examples/web/button/preview.tsx' → { platform: 'web', name: 'button/preview' }
const FILES = Object.entries(RAW).map(([path, code]) => {
  const [platform, component, file] = path.slice('../examples/'.length).split('/');
  return { platform, name: `${component}/${file.replace(/\.[^.]+$/, '')}`, file: `${platform}/${component}/${file}`, code };
});

export function hasWebExample(name: string): boolean {
  return FILES.some((f) => f.platform === 'web' && f.name === name);
}

/** 브라우저에서 그릴 수 있는 예제인지. 웹(React 패키지)이나 TypeScript 예제가 있으면 돼요. */
export function hasPreview(name: string): boolean {
  return hasWebExample(name) || FILES.some((f) => f.platform === 'typescript' && f.name === name);
}

/** 컴포넌트의 웹 예제 이름(사전순). */
export function exampleNames(component: string): string[] {
  return FILES.filter((f) => f.platform === 'web' && f.name.startsWith(`${component}/`))
    .map((f) => f.name)
    .sort();
}

/** 설치 절의 구현 코드. `PopPang<컴포넌트>`로 시작하는 registry 파일을 앱 플랫폼 순서로. */
export function registrySources(component: string): ExampleSource[] {
  const prefix = `PopPang${component.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('')}`;
  return PLATFORMS.flatMap((p) =>
    Object.entries(REGISTRY)
      .filter(([path]) => path.startsWith(`../registry/${p.id}/${prefix}`) && path.endsWith(`.${p.ext}`))
      .map(([path, code]) => ({ platform: p.id, label: p.label, lang: p.lang, file: path.slice('../'.length), code: code.replace(/\n+$/, '') })),
  );
}

/** 저장소 안 경로로 불러온 구현 코드를, 앱에 복사한 파일처럼 보여요. */
const shown = (code: string) => code.replace(/\n+$/, '').replaceAll("'../../../registry/typescript/", "'./");

/** 코드 탭 원문. 그 예제 파일이 있는 플랫폼만 SwiftUI · Compose · React Native · 웹 · TypeScript 순서로. */
export function exampleSources(name: string): ExampleSource[] {
  return PLATFORMS.flatMap((p) => {
    const f = FILES.find((x) => x.platform === p.id && x.name === name && x.file.endsWith(`.${p.ext}`));
    return f ? [{ platform: p.id, label: p.label, lang: p.lang, file: f.file, code: shown(f.code) }] : [];
  });
}
