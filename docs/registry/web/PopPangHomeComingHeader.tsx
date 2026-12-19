import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design HomeComingHeader(앱 세트). 값은 PopPang-DesignSystem `components/app/home-coming-header.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 오픈 예정 팝업 줄의 머리예요. 오른쪽 화살표를 누르면 전체를 보러 가요.
 */
export function PopPangHomeComingHeader({ onMore }: { onMore: () => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', fontFamily, lineHeight: 1.151 }}>
      <div style={{ display: 'grid', gap: 3 }}>
        <span style={{ color: ppTokens.palette.mainOrange, fontSize: ppTokens.fontSize.caption1, fontWeight: 500 }}>COMING SOON</span>
        <strong style={{ color: ppTokens.palette.mainBlack, fontSize: ppTokens.fontSize.body1, fontWeight: 600 }}>오픈 예정 팝업</strong>
      </div>
      <button
        type="button"
        aria-label="오픈 예정 팝업 더보기"
        onClick={onMore}
        style={{ display: 'flex', padding: 0, border: 0, background: 'none', color: ppTokens.palette.mainGray2, cursor: 'pointer' }}
      >
        <MoreIcon size={16} />
      </button>
    </div>
  );
}

/** 더보기 화살표 아이콘. 색은 부모의 글자색을 따라요. */
const MoreIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 49" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 2.3 4.2 L 22.6 25.8 L 2.3 47.4" strokeWidth="3.6" />
  </svg>
);
