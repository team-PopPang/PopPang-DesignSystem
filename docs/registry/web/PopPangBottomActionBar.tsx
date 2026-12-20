import { useState } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design BottomActionBar(앱 세트). 값은 PopPang-DesignSystem `components/app/bottom-action-bar.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 찜 상태는 부르는 쪽이 가져요. 아래 안전 영역은 부르는 쪽이 더해요.
 */
export function PopPangBottomActionBar({
  actionLabel,
  onAction,
  favoriteCount,
  favorited,
  onFavorite,
}: {
  actionLabel: string;
  onAction: () => void;
  favoriteCount: number;
  favorited: boolean;
  onFavorite: () => void;
}) {
  const [pressed, setPressed] = useState(false);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: ppTokens.spacing.s20,
        boxSizing: 'border-box',
        width: '100%',
        padding: `${ppTokens.spacing.s10}px 25px ${ppTokens.spacing.s10}px ${ppTokens.spacing.screenHorizontal}px`,
        background: ppTokens.color.backgroundSecondary,
        fontFamily,
        fontSize: ppTokens.fontSize.body4,
        fontWeight: 500,
      }}
    >
      <button
        type="button"
        onClick={onAction}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        style={{
          flex: 1,
          height: 40,
          padding: 0,
          border: 0,
          borderRadius: ppTokens.radius.small,
          background: ppTokens.color.brand,
          color: ppTokens.color.textOnBrand,
          cursor: 'pointer',
          font: 'inherit',
          opacity: pressed ? 0.85 : 1,
          transform: `scale(${pressed ? 0.95 : 1})`,
          transition: 'transform 100ms ease-in-out, opacity 100ms ease-in-out',
        }}
      >
        {actionLabel}
      </button>
      <button
        type="button"
        aria-label={`찜 ${favoriteCount}`}
        aria-pressed={favorited}
        onClick={onFavorite}
        style={{
          display: 'flex',
          flex: 'none',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
          padding: 0,
          border: 0,
          background: 'none',
          color: favorited ? ppTokens.color.brand : ppTokens.color.textStrong,
          cursor: 'pointer',
          font: 'inherit',
          lineHeight: 1.25,
        }}
      >
        {favorited ? <HeartFillIcon size={25} /> : <HeartIcon size={25} />}
        <span style={{ color: ppTokens.color.textPrimary }}>{favoriteCount}</span>
      </button>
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
