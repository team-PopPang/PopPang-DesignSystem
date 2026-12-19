import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

/**
 * Poppang Design Tag(앱 세트). 값은 PopPang-DesignSystem `components/app/tag.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 보여 주기만 해요. 눌러서 고르는 것은 Chip을 써요.
 */
export function PopPangTag({ text }: { text: string }) {
  return (
    <span
      style={{
        display: 'inline-block',
        paddingBlock: ppTokens.spacing.s5,
        paddingInline: ppTokens.spacing.s10,
        borderRadius: ppTokens.radius.medium,
        background: ppTokens.color.brandSubtle,
        color: ppTokens.color.brand,
        fontFamily: `'${ppTokens.fontFamily}', system-ui, sans-serif`,
        fontSize: ppTokens.fontSize.caption1,
        fontWeight: 400,
        lineHeight: ppTokens.lineHeightRatio,
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </span>
  );
}
