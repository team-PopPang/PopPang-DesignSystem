import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

export type PopPangBadgeTone = 'brand' | 'neutral';

/**
 * Poppang Design Badge(앱 세트). 값은 PopPang-DesignSystem `components/app/badge.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 보여 주기만 해요. 카드 안에서 쓰고, 한 줄에 두 개까지만 둬요.
 */
export function PopPangBadge({ text, tone = 'brand' }: { text: string; tone?: PopPangBadgeTone }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        flex: 'none',
        alignItems: 'center',
        height: 17,
        paddingInline: 6,
        borderRadius: ppTokens.radius.small,
        background: tone === 'brand' ? ppTokens.color.brandSubtle : ppTokens.palette.mainWhite,
        color: tone === 'brand' ? ppTokens.color.brand : ppTokens.color.textTertiary,
        fontFamily,
        fontSize: ppTokens.fontSize.caption1,
        fontWeight: 500,
        lineHeight: 1,
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </span>
  );
}
