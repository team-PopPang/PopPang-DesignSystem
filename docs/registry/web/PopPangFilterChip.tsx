import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

export type PopPangFilterChipType = 'menu' | 'icon';

/**
 * Poppang Design FilterChip(앱 세트). 값은 PopPang-DesignSystem `components/app/filter-chip.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 고른 값은 부르는 쪽이 가져요. `icon`은 글자 없이 필터 그림만 보여요.
 */
export function PopPangFilterChip({
  label,
  type = 'menu',
  selected = false,
  expanded = false,
  onClick,
}: {
  /** `icon`에서는 화면 읽기 이름으로 쓰여요. */
  label: string;
  type?: PopPangFilterChipType;
  /** 거르는 값이 있는지예요. */
  selected?: boolean;
  /** 메뉴나 시트가 열려 있는지예요. */
  expanded?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={selected ? `${label}, 적용됨` : label}
      aria-expanded={expanded}
      onClick={onClick}
      style={{
        display: 'inline-flex',
        flex: 'none',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ppTokens.spacing.s4,
        boxSizing: 'border-box',
        width: type === 'icon' ? 35 : undefined,
        height: 30,
        padding: type === 'icon' ? 0 : `0 ${ppTokens.spacing.s12}px`,
        border: 0,
        borderRadius: 9999,
        background: selected ? ppTokens.color.brandSubtle : ppTokens.color.background,
        // 테두리는 iOS처럼 크기에 더하지 않아요.
        boxShadow: `0 1px ${ppTokens.spacing.s8}px color-mix(in srgb, ${ppTokens.color.textStrong} 6%, transparent)${selected ? `, inset 0 0 0 1px ${ppTokens.color.brand}` : ''}`,
        color: selected ? ppTokens.color.brand : ppTokens.color.textPrimary,
        cursor: 'pointer',
        fontFamily,
        fontSize: ppTokens.fontSize.body3,
        fontWeight: 500,
        lineHeight: 1,
        whiteSpace: 'nowrap',
      }}
    >
      {type === 'icon' ? (
        <FilterIcon size={16} />
      ) : (
        <>
          {label}
          {expanded ? <ChevronUpIcon size={ppTokens.spacing.s10} /> : <ChevronDownIcon size={ppTokens.spacing.s10} />}
        </>
      )}
    </button>
  );
}

/** 아래 화살표 아이콘. 색은 부모의 글자색을 따라요. */
const ChevronDownIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 2.6 7.4 L 12 16.6 L 21.4 7.4" strokeWidth="3.2" />
  </svg>
);

/** 위 화살표 아이콘. 색은 부모의 글자색을 따라요. */
const ChevronUpIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 2.6 16.6 L 12 7.4 L 21.4 16.6" strokeWidth="3.2" />
  </svg>
);

/** 필터 아이콘. 색은 부모의 글자색을 따라요. */
const FilterIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 2.5 5.2 L 12.9 5.2 M 18.7 5.2 L 21.5 5.2 M 2.5 12 L 5.3 12 M 11.1 12 L 21.5 12 M 2.5 18.8 L 12.9 18.8 M 18.7 18.8 L 21.5 18.8" strokeWidth="2.2" />
    <path d="M 15.8 3.1 C 17 3.1 17.9 4 17.9 5.2 C 17.9 6.4 17 7.3 15.8 7.3 C 14.6 7.3 13.7 6.4 13.7 5.2 C 13.7 4 14.6 3.1 15.8 3.1 Z M 8.2 9.9 C 9.4 9.9 10.3 10.8 10.3 12 C 10.3 13.2 9.4 14.1 8.2 14.1 C 7 14.1 6.1 13.2 6.1 12 C 6.1 10.8 7 9.9 8.2 9.9 Z M 15.8 16.7 C 17 16.7 17.9 17.6 17.9 18.8 C 17.9 20 17 20.9 15.8 20.9 C 14.6 20.9 13.7 20 13.7 18.8 C 13.7 17.6 14.6 16.7 15.8 16.7 Z" strokeWidth="1.4" />
  </svg>
);
