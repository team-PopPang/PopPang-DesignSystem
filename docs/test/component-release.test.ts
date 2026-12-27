// "다음 버전" 표시: 문서의 "패키지로는 X.Y.Z부터"가 지금 버전보다 새것인 컴포넌트에만 붙고, 배포하면 사라져요.
import { describe, it, expect } from 'vitest';
import { listComponents } from '../lib/components';
import { nextVersion, packagedSince, upcomingComponents } from '../lib/component-release';

describe('component-release', () => {
  it('Button · Chip 말고는 모든 문서 쪽에 패키지에 들어간 버전이 있어요', () => {
    const missing = listComponents().filter((c) => !packagedSince(c.id)).map((c) => c.id);
    expect(missing).toEqual(['button', 'chip']);
  });

  it('0.9.0에서는 0.10.0에 들어갈 10개에만 표시가 붙어요', () => {
    expect(upcomingComponents('0.9.0')).toEqual([
      {
        version: '0.10.0',
        names: ['Badge', 'BottomActionBar', 'Dialog', 'DropdownMenu', 'FilterChip', 'FloatingButton', 'InfoList', 'PopupPreviewCard', 'RelatedPopupCell', 'StepHeader'],
      },
    ]);
    expect(nextVersion('dialog', '0.9.0')).toBe('0.10.0');
    expect(nextVersion('toast', '0.9.0')).toBeNull();
    expect(nextVersion('button', '0.9.0')).toBeNull();
  });

  it('0.10.0을 배포하면 그 표시가 사라져요', () => {
    expect(nextVersion('dialog', '0.10.0')).toBeNull();
    expect(upcomingComponents('0.10.0').some((g) => g.version === '0.10.0')).toBe(false);
  });
});
