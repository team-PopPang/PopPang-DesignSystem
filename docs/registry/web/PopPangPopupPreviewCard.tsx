import { type ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';
import { PopPangBadge } from './PopPangBadge';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design PopupPreviewCard(앱 세트). 값은 PopPang-DesignSystem `components/app/popup-preview-card.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 찜 상태는 부르는 쪽이 가져요. 사진 자리에는 앱이 쓰는 이미지 뷰를 넣어요. 직접 코딩할 때는 Badge 파일도 함께 복사해요.
 */
export function PopPangPopupPreviewCard({
  name,
  category,
  region,
  startDate,
  endDate,
  favorited,
  onFavorite,
  onDetail,
  onClose,
  image,
}: {
  name: string;
  category?: string;
  region: string;
  /** `2026-10-22` 모양이에요. */
  startDate: string;
  endDate: string;
  favorited: boolean;
  onFavorite: () => void;
  onDetail: () => void;
  onClose: () => void;
  image: ReactNode;
}) {
  const short = (date: string) => date.slice(2).replace(/-/g, '.');
  const button = { display: 'flex', flex: 'none', alignItems: 'center', justifyContent: 'center', padding: 0, border: 0, background: 'none', cursor: 'pointer' };
  const favoriteColor = favorited ? ppTokens.color.brand : ppTokens.color.textPrimary;
  return (
    <div
      style={{
        display: 'grid',
        gap: 14,
        boxSizing: 'border-box',
        width: '100%',
        padding: 16,
        borderRadius: 18,
        background: ppTokens.color.background,
        boxShadow: `0 ${ppTokens.spacing.s4}px 28px color-mix(in srgb, ${ppTokens.color.textStrong} 12%, transparent)`,
        fontFamily,
        lineHeight: 1.151,
      }}
    >
      <div style={{ display: 'flex', minWidth: 0 }}>
        <div style={{ flex: 'none', width: 72, height: 92, overflow: 'hidden', borderRadius: ppTokens.spacing.s8, background: ppTokens.palette.mainGray3 }}>{image}</div>
        <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: ppTokens.spacing.s8, minWidth: 0, height: 92, marginInline: 14 }}>
          <div style={{ display: 'flex', gap: ppTokens.spacing.s4 }}>
            {category !== undefined && <PopPangBadge text={category} />}
            <PopPangBadge text={region} tone="neutral" />
          </div>
          <strong
            style={{ display: '-webkit-box', overflow: 'hidden', color: ppTokens.color.textPrimary, fontSize: 16, fontWeight: 700, WebkitBoxOrient: 'vertical', WebkitLineClamp: 2 }}
          >
            {name}
          </strong>
          <span style={{ marginTop: 'auto', color: ppTokens.color.textSecondary, fontSize: ppTokens.fontSize.body3, fontWeight: 400, whiteSpace: 'nowrap' }}>
            {short(startDate)} ~ {short(endDate)}
          </span>
        </div>
        <button type="button" aria-label="닫기" onClick={onClose} style={{ ...button, width: ppTokens.spacing.s24, height: ppTokens.spacing.s24, color: ppTokens.color.textSecondary }}>
          <CloseIcon size={ppTokens.spacing.s12} />
        </button>
      </div>
      <div style={{ display: 'flex', gap: ppTokens.spacing.s8 }}>
        <button
          type="button"
          aria-label="찜하기"
          aria-pressed={favorited}
          onClick={onFavorite}
          style={{
            ...button,
            width: 43,
            height: 43,
            borderRadius: ppTokens.radius.medium,
            boxShadow: `inset 0 0 0 1px ${favorited ? ppTokens.color.brand : ppTokens.color.divider}`,
            color: favoriteColor,
          }}
        >
          {favorited ? <HeartFillIcon size={ppTokens.spacing.s20} /> : <HeartIcon size={ppTokens.spacing.s20} />}
        </button>
        <button
          type="button"
          onClick={onDetail}
          style={{
            ...button,
            flex: 1,
            height: 43,
            borderRadius: ppTokens.radius.medium,
            background: ppTokens.color.brand,
            color: ppTokens.color.background,
            fontFamily,
            fontSize: ppTokens.fontSize.body1,
            fontWeight: 600,
          }}
        >
          상세보기
        </button>
      </div>
    </div>
  );
}

/** 닫기 아이콘. 색은 부모의 글자색을 따라요. */
const CloseIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 2 2 L 22 22 M 22 2 L 2 22" strokeWidth="2.8" />
  </svg>
);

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
