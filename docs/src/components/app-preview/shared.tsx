// 앱 컴포넌트 미리보기 공통(6차 D-6 · D-12 · Q4). 값은 appVars()가 낸 --pp-app-* 변수로만 받아요.
import type { CSSProperties } from 'react';
import { appVars } from '../../../lib/app-preview';
import './shared.css';

export const vars = (id: string, opts?: { state?: 'selected' }) => appVars(id, opts) as CSSProperties;

/** SF Symbol 자리표시. 웹에서 SF Symbol을 쓸 수 있는지 확인하지 못해 같은 크기의 빈 상자와 이름으로 둬요(Q4). */
export function SfSymbol({ name, className }: { name: string; className: string }) {
  return <span className={`pp-app-sf ${className}`} data-sf-symbol={name} role="img" aria-label={`SF Symbol ${name}`} />;
}
