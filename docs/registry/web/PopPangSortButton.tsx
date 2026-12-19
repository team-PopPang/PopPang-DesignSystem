import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design SortButton(앱 세트). 값은 PopPang-DesignSystem `components/app/sort-button.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 고른 정렬을 보여 주고, 누르면 정렬 시트(SelectSheet)를 열어요.
 */
export function PopPangSortButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        boxSizing: 'border-box',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ppTokens.spacing.s8,
        minWidth: 80,
        paddingBlock: ppTokens.spacing.s8,
        paddingInline: ppTokens.spacing.s10,
        border: 0,
        borderRadius: 17,
        boxShadow: `0 0 0 1px ${ppTokens.palette.mainGray5}`,
        background: ppTokens.palette.subWhite,
        color: ppTokens.palette.mainGray,
        fontFamily,
        fontSize: ppTokens.fontSize.caption2,
        fontWeight: 300,
        lineHeight: 1.551,
        letterSpacing: `${ppTokens.letterSpacingRatio}em`,
        whiteSpace: 'nowrap',
        cursor: 'pointer',
      }}
    >
      {label}
      <ChevronIcon size={10} />
    </button>
  );
}

/** 아래 화살표 아이콘. 색은 부모의 글자색을 따라요. */
const ChevronIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 0.9 6.1 L 12 17.2 L 23.1 6.1" strokeWidth="1.6" />
  </svg>
);
