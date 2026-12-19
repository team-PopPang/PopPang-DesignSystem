import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design KeywordChip(앱 세트). 값은 PopPang-DesignSystem `components/app/keyword-chip.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 글자와 지우기가 따로 눌려요. 여러 개는 부르는 쪽에서 줄을 바꿔 놓아요.
 */
export function PopPangKeywordChip({ label, onClick, onRemove }: { label: string; onClick: () => void; onRemove: () => void }) {
  const button = { padding: 0, border: 0, background: 'none', color: 'inherit', cursor: 'pointer' };
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        borderRadius: 20,
        // 테두리는 iOS처럼 크기에 더하지 않아요.
        boxShadow: `0 0 0 0.75px ${ppTokens.color.divider}, inset 0 0 0 0.75px ${ppTokens.color.divider}`,
        color: ppTokens.color.textPrimary,
      }}
    >
      <button
        type="button"
        onClick={onClick}
        style={{ ...button, alignSelf: 'stretch', paddingLeft: 14, paddingRight: ppTokens.spacing.s20, fontFamily, fontSize: ppTokens.fontSize.caption3, fontWeight: 400, lineHeight: 1.151, whiteSpace: 'nowrap' }}
      >
        {label}
      </button>
      <button type="button" aria-label={`${label} 지우기`} onClick={onRemove} style={{ ...button, display: 'flex', padding: ppTokens.spacing.s5 }}>
        <RemoveIcon size={25} />
      </button>
    </span>
  );
}

/** 지우기 아이콘. 색은 부모의 글자색을 따라요. */
const RemoveIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 80 80" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 28 29.8 L 48.4 50.2 M 48.4 29.8 L 28 50.2" strokeWidth="2.2" />
  </svg>
);
