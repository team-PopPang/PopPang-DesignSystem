// 아직 배포하지 않은 컴포넌트를 찾아요. 문서 쪽의 "패키지로는 X.Y.Z부터"와 지금 원천 버전을 견줘서,
// 그 버전을 배포하면 "다음 버전" 표시가 저절로 사라져요. 그 문구가 없는 Button · Chip은 이미 패키지에 있어요.
import { compareVersions } from './changelog';
import { listComponents } from './components';
import { sourceVersion } from './tokens';

const PAGES = import.meta.glob<string>('../content/components/*.mdx', { query: '?raw', import: 'default', eager: true });

/** 컴포넌트가 패키지에 처음 들어간(들어갈) 버전. */
export function packagedSince(id: string): string | null {
  return PAGES[`../content/components/${id}.mdx`]?.match(/패키지로는 (\d+\.\d+\.\d+)부터/)?.[1] ?? null;
}

/** 아직 배포하지 않았으면 들어갈 버전, 이미 배포했으면 null. */
export function nextVersion(id: string, current = sourceVersion()): string | null {
  const since = packagedSince(id);
  return since && compareVersions(since, current) > 0 ? since : null;
}

/** 다음 버전에 들어갈 컴포넌트를 버전별로 묶어요. */
export function upcomingComponents(current = sourceVersion()): { version: string; names: string[] }[] {
  const groups = new Map<string, string[]>();
  for (const c of listComponents()) {
    const version = nextVersion(c.id, current);
    if (version) groups.set(version, [...(groups.get(version) ?? []), c.name]);
  }
  return [...groups].sort(([a], [b]) => compareVersions(a, b)).map(([version, names]) => ({ version, names }));
}
