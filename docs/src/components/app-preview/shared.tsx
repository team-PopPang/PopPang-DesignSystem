// 앱 컴포넌트 미리보기 공통(6차 D-6 · D-12 · Q4). 값은 appVars()가 낸 --pp-app-* 변수로만 받아요.
import type { CSSProperties } from 'react';
import { appVars } from '../../../lib/app-preview';
import './shared.css';

export const vars = (id: string, opts?: { state?: 'selected' }) => appVars(id, opts) as CSSProperties;

export { SfIcon as SfSymbol } from './sf-icons';
