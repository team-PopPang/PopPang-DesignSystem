import { type ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

export type PopPangFloatingButtonLayout = 'label' | 'icon';
export type PopPangFloatingButtonTone = 'light' | 'dark';

/**
 * Poppang Design FloatingButton(앱 세트). 값은 PopPang-DesignSystem `components/app/floating-button.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * `label`은 그림과 글자를 함께, `icon`은 그림만 보여요. 그림만 보일 때도 글자는 화면 읽기 이름으로 쓰여요.
 */
export function PopPangFloatingButton({
  label,
  layout = 'label',
  tone = 'light',
  onClick,
  children,
}: {
  label: string;
  layout?: PopPangFloatingButtonLayout;
  tone?: PopPangFloatingButtonTone;
  onClick: () => void;
  /** 그림이에요. 자리를 꽉 채우게 그리고, 색은 `currentColor`를 써요. */
  children: ReactNode;
}) {
  const round = layout === 'icon';
  const icon = round ? ppTokens.spacing.s24 : 16;
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      style={{
        display: 'inline-flex',
        flex: 'none',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        boxSizing: 'border-box',
        width: round ? 42 : undefined,
        height: round ? 42 : 38,
        padding: round ? 0 : '0 18px',
        border: 0,
        borderRadius: 9999,
        background: tone === 'dark' ? ppTokens.palette.mainBlack : ppTokens.color.background,
        boxShadow: `0 2px ${round ? ppTokens.spacing.s12 : 16}px color-mix(in srgb, ${ppTokens.color.textStrong} 15%, transparent)`,
        color: tone === 'dark' ? ppTokens.color.background : ppTokens.color.textPrimary,
        cursor: 'pointer',
        fontFamily,
        fontSize: ppTokens.fontSize.body2,
        fontWeight: 600,
        lineHeight: 1,
        whiteSpace: 'nowrap',
      }}
    >
      <span aria-hidden="true" style={{ display: 'flex', width: icon, height: icon }}>
        {children}
      </span>
      {!round && label}
    </button>
  );
}
