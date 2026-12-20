import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';
import { PopPangProgressBar } from './PopPangProgressBar';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design StepHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/step-header.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 뒤로 가는 동작을 넘기지 않으면 화살표가 보이지 않아요. 직접 코딩할 때는 ProgressBar 파일도 함께 복사해요.
 */
export function PopPangStepHeader({
  label,
  step,
  total,
  onBack,
}: {
  /** 진행 막대의 화면 읽기 이름이에요. */
  label: string;
  /** 1부터 세요. */
  step: number;
  total: number;
  /** 첫 단계처럼 돌아갈 곳이 없으면 넘기지 않아요. */
  onBack?: () => void;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxSizing: 'border-box', width: '100%', height: 37, padding: `0 ${ppTokens.spacing.s20}px` }}>
      <div style={{ flex: 'none', width: 29, height: '100%' }}>
        {onBack && (
          <button
            type="button"
            aria-label="뒤로"
            onClick={onBack}
            style={{ display: 'flex', alignItems: 'center', width: '100%', height: '100%', padding: 0, border: 0, background: 'none', color: ppTokens.color.textPrimary, cursor: 'pointer' }}
          >
            <BackIcon size={ppTokens.spacing.s20} />
          </button>
        )}
      </div>
      <div style={{ flex: 1, maxWidth: 270 }}>
        <PopPangProgressBar label={label} value={step} total={total} />
      </div>
      <span style={{ flex: 'none', minWidth: 29, color: ppTokens.color.textSecondary, fontFamily, fontSize: ppTokens.fontSize.body2, fontWeight: 500, textAlign: 'right' }}>
        {step}/{total}
      </span>
    </div>
  );
}

/** 뒤로 가기 아이콘. 색은 부모의 글자색을 따라요. */
const BackIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 17 2.4 L 7 12 L 17 21.6" strokeWidth="2.2" />
  </svg>
);
