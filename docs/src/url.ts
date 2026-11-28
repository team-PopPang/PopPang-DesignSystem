// 사이트가 하위 경로(base)에 걸려서 내부 링크마다 base를 붙여요(R22).
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** fumadocs는 URL 끝 '/'를 지워요. trailingSlash: 'always'(D-53)에 맞춰 다시 붙여요. */
export function withSlash(url: string): string {
  const [path, hash] = url.split('#');
  const slashed = path.endsWith('/') ? path : `${path}/`;
  return hash === undefined ? slashed : `${slashed}#${hash}`;
}

export function withBase(path: string): string {
  if (/^[a-z]+:\/\//i.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return clean === '/' ? `${BASE}/` : `${BASE}${clean}`;
}
