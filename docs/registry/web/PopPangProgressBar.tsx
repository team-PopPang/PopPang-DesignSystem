import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

/**
 * Poppang Design ProgressBar(앱 세트). 값은 PopPang-DesignSystem `components/app/progress-bar.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 놓인 자리의 폭을 채워요. 몇 번째인지는 글로도 함께 보여 줘요.
 */
export function PopPangProgressBar({
  label,
  value,
  total,
}: {
  /** 화면 읽기 이름이에요. */
  label: string;
  value: number;
  total: number;
}) {
  const ratio = Math.min(Math.max(value / total, 0), 1);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={value}
      style={{ width: '100%', height: ppTokens.spacing.s4, overflow: 'hidden', borderRadius: ppTokens.spacing.s4, background: ppTokens.color.divider }}
    >
      <div style={{ width: `calc(100% * ${ratio})`, height: '100%', borderRadius: 'inherit', background: ppTokens.color.brand, transition: 'width 300ms ease-in-out' }} />
    </div>
  );
}
