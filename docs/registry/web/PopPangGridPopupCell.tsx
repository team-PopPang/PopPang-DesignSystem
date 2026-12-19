import { type ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design GridPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/grid-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 필터 결과의 팝업 카드예요. 두 줄 격자의 칸 폭을 꽉 채워요. 찜 상태는 부르는 쪽이 가져요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요.
 */
export function PopPangGridPopupCell({
  name,
  address,
  startDate,
  endDate,
  favorited,
  onFavorite,
  image,
}: {
  name: string;
  address: string;
  /** `2025-12-01` 모양이에요. */
  startDate: string;
  endDate: string;
  favorited: boolean;
  onFavorite: () => void;
  image: ReactNode;
}) {
  const short = (date: string) => date.slice(2).replace(/-/g, '.');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0, color: ppTokens.palette.mainBlack, fontFamily, fontSize: ppTokens.fontSize.body4, fontWeight: 400, lineHeight: 1.151 }}>
      <div style={{ position: 'relative', height: 217, background: ppTokens.palette.mainGray4 }}>
        {image}
        <button
          type="button"
          aria-label="찜"
          aria-pressed={favorited}
          onClick={onFavorite}
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            display: 'flex',
            padding: ppTokens.spacing.s10,
            border: 0,
            background: 'none',
            color: favorited ? ppTokens.palette.mainOrange : ppTokens.palette.subWhite,
            cursor: 'pointer',
            filter: `drop-shadow(0 1px 1.5px color-mix(in srgb, ${ppTokens.palette.mainBlack} 25%, transparent))`,
          }}
        >
          {favorited ? <HeartFillIcon size={25} /> : <HeartIcon size={25} />}
        </button>
      </div>
      <span style={{ marginTop: ppTokens.spacing.s10 }}>{address.split(' ').slice(0, 2).join(' ')}</span>
      <strong style={{ marginTop: ppTokens.spacing.s5, overflow: 'hidden', fontSize: ppTokens.fontSize.body2, fontWeight: 500, textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</strong>
      <span style={{ marginTop: ppTokens.spacing.s5, color: ppTokens.palette.mainGray, lineHeight: 1.551, letterSpacing: -1 }}>
        {short(startDate)} - {short(endDate)}
      </span>
    </div>
  );
}

/** 찜 하트 아이콘. 색은 부모의 글자색을 따라요. */
const HeartIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 81 80" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 41 15.6 C 33.3 7.4 19.6 7.2 11.9 15.6 C 5.3 23.2 5.5 35.5 12.4 43.4 L 37.3 68.8 C 39.3 70.8 42.7 70.8 44.7 68.8 L 69.6 43.4 C 76.5 35.5 76.7 23.2 70.1 15.6 C 62.4 7.2 48.7 7.4 41 15.6 Z" strokeWidth="4" />
  </svg>
);

/** 채운 찜 하트 아이콘. 색은 부모의 글자색을 따라요. */
const HeartFillIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 81 80" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 41 15.6 C 33.3 7.4 19.6 7.2 11.9 15.6 C 5.3 23.2 5.5 35.5 12.4 43.4 L 37.3 68.8 C 39.3 70.8 42.7 70.8 44.7 68.8 L 69.6 43.4 C 76.5 35.5 76.7 23.2 70.1 15.6 C 62.4 7.2 48.7 7.4 41 15.6 Z" fill="currentColor" stroke="none" />
    <path d="M 41 15.6 C 33.3 7.4 19.6 7.2 11.9 15.6 C 5.3 23.2 5.5 35.5 12.4 43.4 L 37.3 68.8 C 39.3 70.8 42.7 70.8 44.7 68.8 L 69.6 43.4 C 76.5 35.5 76.7 23.2 70.1 15.6 C 62.4 7.2 48.7 7.4 41 15.6 Z" strokeWidth="4" />
  </svg>
);
