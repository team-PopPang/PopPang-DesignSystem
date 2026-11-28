// dist/json/tokens.json을 빌드 때 읽어 거르고 묶는 순수 함수.
// astro · fumadocs를 import하지 않아 루트 vitest로 검사한다.
import data from '../../dist/json/tokens.json';

export type TokenSet = 'app' | 'web';

export interface Token {
  id: string;
  set: TokenSet;
  kind: string;
  category: string | null;
  collection: string;
  description: string | null;
  values: Record<string, unknown>;
  resolved: Record<string, unknown>;
  aliasChain: string[];
  platforms: string[];
  names: { swift: string | null; kotlin: string | null; reactNative: string | null; css: string | null };
}

export interface TokenFilter {
  set?: TokenSet;
  kind?: string;
  category?: string | null;
  idPrefix?: string;
}

const tokens = data.tokens as Token[];

export function getTokens(filter: TokenFilter = {}): Token[] {
  return tokens.filter(
    (t) =>
      (filter.set === undefined || t.set === filter.set) &&
      (filter.kind === undefined || t.kind === filter.kind) &&
      (filter.category === undefined || t.category === filter.category) &&
      (filter.idPrefix === undefined || t.id.startsWith(filter.idPrefix)),
  );
}

export function getToken(set: TokenSet, id: string): Token | undefined {
  return tokens.find((t) => t.set === set && t.id === id);
}

/** 모드가 하나뿐이라 첫 모드의 푼 값을 보여 준다. */
export function displayValue(token: Token): string {
  return String(Object.values(token.resolved)[0]);
}

/** 토큰 레퍼런스 행 앵커. 세트가 달라 같은 id가 두 번 나와도 겹치지 않는다. */
export function anchorId(token: Token): string {
  return `token-${token.set}-${token.id.slice(1).replace(/[^a-z0-9]+/gi, '-')}`;
}

/** 두 세트에 같은 id로 있는 토큰. 값은 서로 독립이다(1차 D-29). */
export function sameNameTokens(): { id: string; app: Token; web: Token }[] {
  return getTokens({ set: 'app' })
    .map((app) => ({ id: app.id, app, web: getToken('web', app.id) }))
    .filter((p): p is { id: string; app: Token; web: Token } => p.web !== undefined);
}

export interface TypographyStyle {
  style: string;
  sizePx: number;
  weight: number;
  weightName: string;
  lineHeightPx: number;
  letterSpacingPx: number;
  token: Token;
}

/** 앱 세트 글자 스타일 11개: 크기 · 기본 굵기 · 행간 · 자간. */
export function typographyStyles(): TypographyStyle[] {
  const ratio = (id: string) => Number(displayValue(getToken('app', id)!));
  const lineHeight = ratio('$line-height.ratio');
  const letterSpacing = ratio('$letter-spacing.ratio');
  return getTokens({ set: 'app', kind: 'font-size' }).map((token) => {
    const style = token.id.split('.').pop()!;
    const weightToken = getToken('app', `$font-weight.default.${style}`)!;
    const sizePx = parseFloat(displayValue(token));
    return {
      style,
      sizePx,
      weight: Number(displayValue(weightToken)),
      weightName: weightToken.aliasChain.at(-1)!.split('.').pop()!,
      lineHeightPx: sizePx * lineHeight,
      letterSpacingPx: sizePx * letterSpacing,
      token,
    };
  });
}

export function sourceVersion(): string {
  return data.$generated.sourceVersion;
}
