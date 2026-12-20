import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

export interface PopPangInfoListItem {
  label: string;
  value: string;
  /** 넘기면 값 뒤에 복사 버튼이 보여요. */
  onCopy?: () => void;
}

/**
 * Poppang Design InfoList(앱 세트). 값은 PopPang-DesignSystem `components/app/info-list.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 복사하는 동작을 넘긴 줄에만 복사 버튼이 보여요. 이름은 글자 수를 맞춰야 값이 나란히 놓여요.
 */
export function PopPangInfoList({ items }: { items: PopPangInfoListItem[] }) {
  return (
    <dl style={{ display: 'grid', gap: ppTokens.spacing.s8, margin: 0, fontFamily, fontSize: ppTokens.fontSize.body1, fontWeight: 400, lineHeight: ppTokens.lineHeightRatio }}>
      {items.map((item) => (
        <div key={item.label} style={{ display: 'flex', alignItems: 'flex-start' }}>
          <dt style={{ flex: 'none', margin: 0, color: ppTokens.color.textSecondary, fontWeight: 400 }}>{item.label}</dt>
          <dd style={{ display: 'flex', alignItems: 'flex-start', gap: ppTokens.spacing.s5, minWidth: 0, margin: `0 0 0 ${ppTokens.spacing.s20}px`, color: ppTokens.color.textPrimary }}>
            <span style={{ minWidth: 0, whiteSpace: 'pre-line' }}>{item.value}</span>
            {item.onCopy && (
              <button
                type="button"
                aria-label={`${item.label} 복사`}
                onClick={item.onCopy}
                style={{ display: 'flex', flex: 'none', padding: 0, border: 0, background: 'none', color: ppTokens.color.textTertiary, cursor: 'pointer' }}
              >
                <CopyIcon size={ppTokens.spacing.s20} />
              </button>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** 복사 아이콘. 색은 부모의 글자색을 따라요. */
const CopyIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 8.4 8.4 L 8.4 4 C 8.4 3.3 8.9 2.8 9.6 2.8 L 20 2.8 C 20.7 2.8 21.2 3.3 21.2 4 L 21.2 14.4 C 21.2 15.1 20.7 15.6 20 15.6 L 15.6 15.6 M 4 8.4 L 14.4 8.4 C 15.1 8.4 15.6 8.9 15.6 9.6 L 15.6 20 C 15.6 20.7 15.1 21.2 14.4 21.2 L 4 21.2 C 3.3 21.2 2.8 20.7 2.8 20 L 2.8 9.6 C 2.8 8.9 3.3 8.4 4 8.4 Z" strokeWidth="1.3" />
  </svg>
);
