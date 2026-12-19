import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

/**
 * Poppang Design HomeTopAnchorButton(앱 세트). 값은 PopPang-DesignSystem `components/app/home-top-anchor-button.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 목록을 위로 올려요. 화면 오른쪽 아래에서 20씩 띄워 두고, 화면 높이의 1.5배만큼 내려갔을 때 보여요.
 */
export function PopPangHomeTopAnchorButton({ visible = true, onClick }: { visible?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label="위로 가기"
      onClick={onClick}
      style={{
        display: 'grid',
        placeItems: 'center',
        width: 52,
        height: 52,
        padding: 0,
        border: 0,
        borderRadius: '50%',
        background: ppTokens.palette.subWhite,
        color: ppTokens.palette.mainBlack,
        cursor: 'pointer',
        filter: `drop-shadow(0 4px 2px color-mix(in srgb, ${ppTokens.palette.subBlack} 5%, transparent))`,
        visibility: visible ? 'visible' : 'hidden',
      }}
    >
      <ArrowIcon size={ppTokens.spacing.s20} />
    </button>
  );
}

/** 위로 화살표 아이콘. 색은 부모의 글자색을 따라요. */
const ArrowIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 52 57" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="butt" strokeLinejoin="round" aria-hidden="true">
    <path d="M 25.9 2.7 L 25.9 57" strokeWidth="3.9" />
    <path d="M 1.6 27 L 25.9 2.7 L 50.2 27" strokeWidth="3.9" />
  </svg>
);
