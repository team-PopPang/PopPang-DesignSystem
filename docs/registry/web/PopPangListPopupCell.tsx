import { type ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design ListPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/list-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 세로 목록의 팝업 카드예요. 찜 상태는 부르는 쪽이 가져요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요.
 */
export function PopPangListPopupCell({
  name,
  address,
  startDate,
  endDate,
  viewCount,
  favoriteCount,
  favorited,
  onFavorite,
  image,
}: {
  name: string;
  address: string;
  /** `2025-12-01` 모양이에요. */
  startDate: string;
  endDate: string;
  viewCount: number;
  favoriteCount: number;
  favorited: boolean;
  onFavorite: () => void;
  image: ReactNode;
}) {
  const short = (date: string) => date.slice(2).replace(/-/g, '.');
  const count = { display: 'flex', alignItems: 'center', gap: ppTokens.spacing.s5, padding: 0, border: 0, background: 'none', font: 'inherit', letterSpacing: 'inherit' };
  return (
    <div style={{ display: 'flex', width: '100%', color: ppTokens.color.textPrimary, fontFamily, fontSize: ppTokens.fontSize.body4, fontWeight: 400, lineHeight: 1.151 }}>
      <div style={{ flex: 'none', width: 106, height: 133, overflow: 'hidden', background: ppTokens.palette.mainGray3 }}>{image}</div>
      <div style={{ display: 'flex', flex: 1, flexDirection: 'column', minWidth: 0, marginLeft: 18, paddingBlock: ppTokens.spacing.s10 }}>
        <span>{address.split(' ').slice(0, 2).join(' ')}</span>
        <strong style={{ marginTop: ppTokens.spacing.s5, overflow: 'hidden', fontSize: ppTokens.fontSize.body2, fontWeight: 500, textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</strong>
        <span style={{ marginTop: ppTokens.spacing.s5, color: ppTokens.color.textSecondary, lineHeight: 1.551, letterSpacing: -1 }}>
          {short(startDate)} - {short(endDate)}
        </span>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: ppTokens.spacing.s5, marginTop: 'auto', fontSize: ppTokens.fontSize.caption3, lineHeight: 1.551, letterSpacing: `${ppTokens.letterSpacingRatio}em` }}>
          <span role="img" aria-label={`조회 ${viewCount}`} style={{ ...count, color: ppTokens.color.textStrong }}>
            <span style={{ display: 'flex', color: ppTokens.color.textSecondary }}>
              <ViewCountIcon size={ppTokens.spacing.s12} />
            </span>
            {viewCount}
          </span>
          <button
            type="button"
            aria-label={`찜 ${favoriteCount}`}
            aria-pressed={favorited}
            onClick={onFavorite}
            style={{ ...count, color: favorited ? ppTokens.color.brand : ppTokens.color.textSecondary, cursor: 'pointer' }}
          >
            <FavoriteCountIcon size={ppTokens.spacing.s12} />
            {favoriteCount}
          </button>
        </div>
      </div>
    </div>
  );
}

/** 조회 수 아이콘. 색은 부모의 글자색을 따라요. */
const ViewCountIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 45 33" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 1.6 16.5 C 1.6 12.2 10.4 1.4 22.5 1.4 C 34.6 1.4 43.4 12.2 43.4 16.5 C 43.4 20.8 34.6 31.6 22.5 31.6 C 10.4 31.6 1.6 20.8 1.6 16.5 Z" strokeWidth="3" />
    <path d="M 22.5 8.2 C 27 8.2 30.6 11.8 30.6 16.3 C 30.6 20.8 27 24.4 22.5 24.4 C 18 24.4 14.4 20.8 14.4 16.3 C 14.4 11.8 18 8.2 22.5 8.2 Z" strokeWidth="3" />
  </svg>
);

/** 찜 수 아이콘. 색은 부모의 글자색을 따라요. */
const FavoriteCountIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 40 37" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 20 5.2 C 17.4 1.6 13.8 -0.2 10.4 0.1 C 4.6 0.4 0 5 0 11.4 C 0 15.6 1.8 18.6 4.6 21.6 C 9.4 26.6 14.6 31.4 20 36.8 C 25.4 31.4 30.6 26.6 35.4 21.6 C 38.2 18.6 40 15.6 40 11.4 C 40 5 35.4 0.4 29.6 0.1 C 26.2 -0.2 22.6 1.6 20 5.2 Z" fill="currentColor" stroke="none" />
  </svg>
);
