import { type CSSProperties, type ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design RelatedPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/related-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 주소는 앞 두 낱말만 보여요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요. 가로로 늘어놓고 스크롤하는 일은 부르는 쪽이 해요.
 */
export function PopPangRelatedPopupCell({ name, address, onClick, image }: { name: string; address: string; onClick: () => void; image: ReactNode }) {
  const line: CSSProperties = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' };
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: 'flex',
        flex: 'none',
        flexDirection: 'column',
        width: 115,
        padding: 0,
        border: 0,
        background: 'none',
        color: ppTokens.color.textPrimary,
        cursor: 'pointer',
        fontFamily,
        fontSize: ppTokens.fontSize.body4,
        fontWeight: 400,
        lineHeight: ppTokens.lineHeightRatio,
        textAlign: 'left',
      }}
    >
      <span style={{ display: 'block', width: '100%', height: 115, overflow: 'hidden', background: ppTokens.palette.mainGray3 }}>{image}</span>
      <span style={{ ...line, width: '100%', marginTop: ppTokens.spacing.s10 }}>{address.split(' ').slice(0, 2).join(' ')}</span>
      <strong style={{ ...line, width: '100%', marginTop: ppTokens.spacing.s5, fontWeight: 500 }}>{name}</strong>
    </button>
  );
}
