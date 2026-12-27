// 루트 CHANGELOG.md를 빌드 때 읽어 버전별 항목으로 바꾼다(D-70). STATUS.md를 읽는 status.ts와 같은 방식이다.
import raw from '../../CHANGELOG.md?raw';

export interface ChangelogEntry {
  version: string;
  items: string[];
}

const SEMVER = /^(\d+)\.(\d+)\.(\d+)$/;
/** X.Y.Z 두 버전을 견줘요. a가 새 버전이면 양수예요. */
export const compareVersions = (a: string, b: string) => {
  const pa = a.match(SEMVER)!.slice(1).map(Number);
  const pb = b.match(SEMVER)!.slice(1).map(Number);
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] - pb[i];
  return 0;
};

/** `## X.Y.Z` 절마다 `- ` 항목을 모은다. 절이 없거나, 항목이 없거나, 새 버전부터가 아니면 throw. */
export function parseChangelog(md: string): ChangelogEntry[] {
  const entries: ChangelogEntry[] = [];
  for (const line of md.split('\n')) {
    const head = line.match(/^## (\d+\.\d+\.\d+)\s*$/);
    if (head) {
      entries.push({ version: head[1], items: [] });
      continue;
    }
    const item = line.match(/^- (.+)$/);
    if (item && entries.length) entries.at(-1)!.items.push(item[1].trim());
  }
  if (!entries.length) throw new Error('CHANGELOG.md에 "## X.Y.Z" 절이 없어요');
  for (const e of entries) if (!e.items.length) throw new Error(`CHANGELOG.md ${e.version}: 항목이 없어요`);
  for (let i = 1; i < entries.length; i++) {
    if (compareVersions(entries[i - 1].version, entries[i].version) <= 0) {
      throw new Error(`CHANGELOG.md는 새 버전부터 적어요: ${entries[i - 1].version} 다음에 ${entries[i].version}`);
    }
  }
  return entries;
}

export function getChangelog(): ChangelogEntry[] {
  return parseChangelog(raw);
}
