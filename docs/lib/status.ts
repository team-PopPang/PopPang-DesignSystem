// STATUS.md를 읽어 플랫폼 지원 표로 바꾼다. 규칙은 test/docs-tables.test.mjs와 같다(6칸 · 행 이름 10개).
import raw from '../../STATUS.md?raw';

export const STATES = ['ready', 'in-progress', 'not-ready', 'deprecated', 'not-planned'] as const;
export const ROWS = ['토큰 원천', '앱 세트', '웹 세트', 'iOS 패키지', 'Android 패키지', 'React Native 패키지', 'npm 패키지', '문서 사이트', '컴포넌트', 'MCP'] as const;

export interface StatusRow {
  item: string;
  ios: string;
  android: string;
  reactNative: string;
  web: string;
  memo: string;
}

export function parseStatus(md: string): StatusRow[] {
  const rows: StatusRow[] = [];
  for (const line of md.split('\n')) {
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length !== 6 || !(ROWS as readonly string[]).includes(cells[0])) continue;
    const [item, ios, android, reactNative, web, memo] = cells;
    for (const v of [ios, android, reactNative, web]) {
      if (!(STATES as readonly string[]).includes(v)) throw new Error(`STATUS.md ${item}: 상태 값이 아니에요: ${v}`);
    }
    rows.push({ item, ios, android, reactNative, web, memo });
  }
  const missing = ROWS.filter((r) => !rows.some((row) => row.item === r));
  if (missing.length) throw new Error(`STATUS.md 행이 없어요: ${missing.join(', ')}`);
  return ROWS.map((r) => rows.find((row) => row.item === r)!);
}

export function getStatus(): StatusRow[] {
  return parseStatus(raw);
}
