// 사이트가 하위 경로(base)에 걸려서 내부 링크마다 base를 붙여요(R22).
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  if (/^[a-z]+:\/\//i.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return clean === '/' ? `${BASE}/` : `${BASE}${clean}`;
}
