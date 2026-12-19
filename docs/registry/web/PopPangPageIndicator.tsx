import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

/**
 * Poppang Design PageIndicator(앱 세트). 값은 PopPang-DesignSystem `components/app/page-indicator.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 보여 주기만 해요. 넘기는 동작은 화면 쪽에 둬요. `current`는 0부터 세요.
 */
export function PopPangPageIndicator({ count, current }: { count: number; current: number }) {
  return (
    <div role="img" aria-label={`${count}쪽 중 ${current + 1}쪽`} style={{ display: 'flex', justifyContent: 'center', gap: ppTokens.spacing.s10 }}>
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          style={{
            width: index === current ? 17 : ppTokens.spacing.s8,
            height: ppTokens.spacing.s8,
            borderRadius: ppTokens.spacing.s8,
            background: index === current ? ppTokens.color.textPrimary : ppTokens.color.border,
            transition: 'width 500ms ease-in-out, background-color 500ms ease-in-out',
          }}
        />
      ))}
    </div>
  );
}
