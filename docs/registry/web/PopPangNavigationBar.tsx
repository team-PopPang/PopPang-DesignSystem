import type { ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

/**
 * Poppang Design NavigationBar(앱 세트). 값은 PopPang-DesignSystem `components/app/navigation-bar.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * `trailing`에는 오른쪽에 둘 동작을, `separator`는 아래 구분선을 켜요.
 */
export function PopPangNavigationBar({ title, onBack, trailing, separator = false }: { title: string; onBack: () => void; trailing?: ReactNode; separator?: boolean }) {
  return (
    <header
      style={{
        position: 'relative',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        height: 44,
        paddingInline: ppTokens.spacing.screenHorizontal,
        background: ppTokens.color.background,
      }}
    >
      <button type="button" aria-label="뒤로" onClick={onBack} style={{ display: 'flex', alignItems: 'center', width: 32, height: 44, padding: 0, border: 0, background: 'none', cursor: 'pointer' }}>
        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 18, height: 18, fill: 'none', stroke: ppTokens.color.textStrong, strokeWidth: 2 }}>
          <path d="M12 1 1 12l11 11M1 12h22" />
        </svg>
      </button>
      <h1
        style={{
          position: 'absolute',
          left: '50%',
          margin: 0,
          transform: 'translateX(-50%)',
          color: ppTokens.color.textPrimary,
          fontFamily: `'${ppTokens.fontFamily}', system-ui, sans-serif`,
          fontSize: ppTokens.fontSize.title3,
          fontWeight: 500,
          whiteSpace: 'nowrap',
        }}
      >
        {title}
      </h1>
      {trailing}
      {separator && <span aria-hidden="true" style={{ position: 'absolute', insetInline: 0, top: '100%', height: 1, background: ppTokens.color.divider }} />}
    </header>
  );
}
