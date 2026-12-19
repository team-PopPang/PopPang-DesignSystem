import { type ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design ComingPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/coming-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 오픈 예정 팝업 카드예요. 남은 날이 1 이상이면 "오픈 D-N", 아니면 "오늘 오픈"이에요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요.
 */
export function PopPangComingPopupCell({ name, address, daysUntilOpen, image }: { name: string; address: string; daysUntilOpen: number; image: ReactNode }) {
  return (
    <div
      style={{
        boxSizing: 'border-box',
        display: 'flex',
        flex: 'none',
        width: 283,
        height: 138,
        borderRadius: ppTokens.radius.small,
        background: ppTokens.palette.subWhite,
        boxShadow: `0 0 13px color-mix(in srgb, ${ppTokens.palette.mainGray3} 20%, transparent), 0 0 0 0.05px ${ppTokens.palette.mainGray3}`,
        fontFamily,
        lineHeight: 1.151,
      }}
    >
      <div style={{ flex: 'none', width: 94.4, height: 118, margin: ppTokens.spacing.s10, overflow: 'hidden', borderRadius: ppTokens.radius.small, background: ppTokens.palette.mainGray4 }}>
        {image}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: ppTokens.spacing.s5, minWidth: 0, paddingBlock: ppTokens.spacing.s15 }}>
        <span style={{ color: ppTokens.palette.mainOrange, fontSize: ppTokens.fontSize.caption1, fontWeight: 600 }}>{daysUntilOpen >= 1 ? `오픈 D-${daysUntilOpen}` : '오늘 오픈'}</span>
        <strong style={{ color: ppTokens.palette.mainBlack, fontSize: ppTokens.fontSize.body3, fontWeight: 500 }}>{name}</strong>
        <span style={{ marginTop: 'auto', color: ppTokens.palette.mainGray, fontSize: ppTokens.fontSize.caption1, fontWeight: 400 }}>{address.split(' ').slice(0, 2).join(' ')}</span>
      </div>
    </div>
  );
}
