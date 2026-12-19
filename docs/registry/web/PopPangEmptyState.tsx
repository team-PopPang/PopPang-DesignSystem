import { useState, type ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design EmptyState(앱 세트). 값은 PopPang-DesignSystem `components/app/empty-state.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 할 수 있는 일이 있을 때만 버튼을 둬요. 그림을 넘기지 않으면 안내 그림이 나와요.
 */
export function PopPangEmptyState({
  title,
  actionLabel,
  onAction,
  icon = <NoticeIcon size={50} />,
}: {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  /** 안내 그림 대신 보일 그림이에요. */
  icon?: ReactNode;
}) {
  const [pressed, setPressed] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', color: ppTokens.color.textTertiary, fontFamily, fontSize: ppTokens.fontSize.body2, fontWeight: 500, textAlign: 'center' }}>
      {icon}
      <span style={{ marginTop: ppTokens.spacing.s10, color: ppTokens.color.textPrimary, lineHeight: 1.551, letterSpacing: `${ppTokens.letterSpacingRatio}em` }}>{title}</span>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          onPointerDown={() => setPressed(true)}
          onPointerUp={() => setPressed(false)}
          onPointerLeave={() => setPressed(false)}
          style={{
            height: 40,
            marginTop: 16,
            paddingInline: ppTokens.spacing.s20,
            border: 0,
            borderRadius: 40,
            background: ppTokens.color.brand,
            color: ppTokens.color.background,
            font: 'inherit',
            cursor: 'pointer',
            opacity: pressed ? 0.85 : 1,
            transform: `scale(${pressed ? 0.95 : 1})`,
            transition: 'transform 100ms ease-in-out, opacity 100ms ease-in-out',
          }}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

/** 안내 아이콘. 색은 부모의 글자색을 따라요. */
const NoticeIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 200 200" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 100 25 C 141.4 25 175 58.6 175 100 C 175 141.4 141.4 175 100 175 C 58.6 175 25 141.4 25 100 C 25 58.6 58.6 25 100 25 Z" strokeWidth="12.5" />
    <path d="M 97 56.2 C 102.2 56.2 106.4 60.4 106.4 65.6 C 106.4 70.8 102.2 75 97 75 C 91.8 75 87.6 70.8 87.6 65.6 C 87.6 60.4 91.8 56.2 97 56.2 Z" fill="currentColor" stroke="none" />
    <path d="M 93.6 93.6 C 97.2 93.6 100 96.6 100 100.4 L 100 129.6 C 100 134 102.6 137.2 106.8 137.2" strokeWidth="12.5" />
  </svg>
);
