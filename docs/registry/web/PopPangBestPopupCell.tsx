import { type ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design BestPopupCell(앱 세트). 값은 PopPang-DesignSystem `components/app/best-popup-cell.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 추천 팝업 카드예요. 주소는 앞 두 낱말만 보여요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요.
 */
export function PopPangBestPopupCell({ name, address, image }: { name: string; address: string; image: ReactNode }) {
  const shade = (percent: number) => `color-mix(in srgb, ${ppTokens.palette.mainBlack} ${percent}%, transparent)`;
  return (
    <div style={{ position: 'relative', flex: 'none', width: 194, height: 271, overflow: 'hidden', background: ppTokens.palette.mainGray4, fontFamily, lineHeight: 1.151 }}>
      <div style={{ position: 'absolute', inset: 0 }}>{image}</div>
      <div
        aria-hidden="true"
        style={{ position: 'absolute', insetInline: 0, bottom: 0, height: 100, background: `linear-gradient(to bottom, ${shade(0)}, ${shade(50)} 52%, ${shade(100)} 83%)` }}
      />
      <div style={{ position: 'absolute', insetInline: 0, bottom: 0, display: 'grid', gap: ppTokens.spacing.s8, padding: 11 }}>
        <strong style={{ overflow: 'hidden', color: ppTokens.palette.subWhite, fontSize: ppTokens.fontSize.body1, fontWeight: 600, textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {name}
        </strong>
        <span style={{ display: 'flex', alignItems: 'center', gap: 2, color: ppTokens.palette.mainGray5, fontSize: ppTokens.fontSize.body4, fontWeight: 500 }}>
          <AddressIcon size={15} />
          {address.split(' ').slice(0, 2).join(' ')}
        </span>
      </div>
    </div>
  );
}

/** 주소 아이콘. 색은 부모의 글자색을 따라요. */
const AddressIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 40 57" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 20 55.6 C 14.3 50.8 1.4 35.6 1.4 22.2 C 1.4 11.6 9.8 3.5 20 3.5 C 30.2 3.5 38.6 11.6 38.6 22.2 C 38.6 35.6 25.7 50.8 20 55.6 Z" strokeWidth="2.9" />
    <path d="M 20 14.5 C 24.7 14.5 28.5 18.8 28.5 24 C 28.5 29.2 24.7 33.5 20 33.5 C 15.3 33.5 11.5 29.2 11.5 24 C 11.5 18.8 15.3 14.5 20 14.5 Z" strokeWidth="2.9" />
  </svg>
);
