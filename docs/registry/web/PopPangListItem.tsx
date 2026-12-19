import { type CSSProperties, type ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design ListItem(앱 세트). 값은 PopPang-DesignSystem `components/app/list-item.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 누르는 동작을 넘기면 오른쪽에 화살표가 보여요. 스위치처럼 따로 누르는 것을 오른쪽에 둘 때는 줄 전체의 동작을 넘기지 않아요.
 */
export function PopPangListItem({
  title,
  description,
  size = 'medium',
  onClick,
  trailing,
}: {
  title: string;
  description?: string;
  size?: PopPangListItemSize;
  onClick?: () => void;
  /** 화살표 대신 오른쪽에 둘 것이에요. */
  trailing?: ReactNode;
}) {
  const large = size === 'large';
  const row: CSSProperties = {
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: ppTokens.spacing.s8,
    width: '100%',
    paddingBlock: ppTokens.spacing.s10,
    paddingInline: ppTokens.spacing.s24,
    color: ppTokens.color.textStrong,
    fontFamily,
    lineHeight: 1.551,
    letterSpacing: `${ppTokens.letterSpacingRatio}em`,
    textAlign: 'left',
  };
  const content = (
    <>
      <span style={{ display: 'flex', flex: 1, flexDirection: 'column', minWidth: 0 }}>
        <span style={{ fontSize: large ? ppTokens.fontSize.body1 : ppTokens.fontSize.body4, fontWeight: large ? 600 : 400 }}>{title}</span>
        {description && <span style={{ fontSize: ppTokens.fontSize.caption2, fontWeight: 300 }}>{description}</span>}
      </span>
      {trailing ?? (onClick && (
        <span style={{ display: 'flex', flex: 'none', color: ppTokens.color.textTertiary }}>
          <MoreIcon size={16} />
        </span>
      ))}
    </>
  );
  if (!onClick) return <div style={row}>{content}</div>;
  return (
    <button type="button" onClick={onClick} style={{ ...row, border: 0, background: 'none', cursor: 'pointer' }}>
      {content}
    </button>
  );
}

export type PopPangListItemSize = 'medium' | 'large';

/** 더보기 화살표 아이콘. 색은 부모의 글자색을 따라요. */
const MoreIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 49" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 2.3 4.2 L 22.6 25.8 L 2.3 47.4" strokeWidth="3.6" />
  </svg>
);
