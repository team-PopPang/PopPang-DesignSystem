import { useState, type ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design HomeNavigationBar(앱 세트). 값은 PopPang-DesignSystem `components/app/home-navigation-bar.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 홈 화면 맨 위 바예요. 제보 관리 버튼은 관리자에게만 보여요. 그 동작을 넘길 때만 그려요.
 */
export function PopPangHomeNavigationBar({
  onSearch,
  onAlert,
  onReport,
  onManageReports,
}: {
  onSearch: () => void;
  onAlert: () => void;
  onReport: () => void;
  onManageReports?: () => void;
}) {
  return (
    <header
      style={{
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        height: 55,
        paddingTop: ppTokens.spacing.s10,
        paddingInline: ppTokens.spacing.s15,
      }}
    >
      <strong
        style={{
          marginRight: 'auto',
          color: ppTokens.palette.mainOrange,
          fontFamily,
          fontSize: ppTokens.fontSize.title1,
          fontWeight: 900,
          lineHeight: 1.551,
          letterSpacing: `${ppTokens.letterSpacingRatio}em`,
          whiteSpace: 'nowrap',
        }}
      >
        POP PANG
      </strong>
      <BarButton label="검색" color={ppTokens.palette.mainBlack} onClick={onSearch}>
        <SearchIcon size={25} />
      </BarButton>
      <BarButton label="알림" color={ppTokens.palette.mainBlack} onClick={onAlert}>
        <BellIcon size={ppTokens.spacing.s20} />
      </BarButton>
      <BarButton label="제보" color={ppTokens.palette.subBlack} offsetY={-1.5} onClick={onReport}>
        <ReportIcon size={21} />
      </BarButton>
      {onManageReports && (
        <BarButton label="제보 관리" color={ppTokens.palette.subBlack} onClick={onManageReports}>
          <ManageIcon size={21} />
        </BarButton>
      )}
    </header>
  );
}

/** 누르면 살짝 작아지고 흐려져요. */
function BarButton({ label, color, offsetY = 0, onClick, children }: { label: string; color: string; offsetY?: number; onClick: () => void; children: ReactNode }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        display: 'flex',
        padding: ppTokens.spacing.s10,
        border: 0,
        borderRadius: 6,
        background: 'none',
        color,
        cursor: 'pointer',
        opacity: pressed ? 0.85 : 1,
        transform: `translateY(${offsetY}px) scale(${pressed ? 0.95 : 1})`,
        transition: 'transform 100ms ease-in-out, opacity 100ms ease-in-out',
      }}
    >
      {children}
    </button>
  );
}

/** 검색 아이콘. 색은 부모의 글자색을 따라요. */
const SearchIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 80 80" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 38.4 13.3 C 52.2 13.3 63.4 24.5 63.4 38.3 C 63.4 52.1 52.2 63.3 38.4 63.3 C 24.6 63.3 13.4 52.1 13.4 38.3 C 13.4 24.5 24.6 13.3 38.4 13.3 Z" strokeWidth="4.2" />
    <path d="M 56.4 56.4 L 67 67" strokeWidth="4.2" />
  </svg>
);

/** 알림 아이콘. 색은 부모의 글자색을 따라요. */
const BellIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 67 60" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="butt" strokeLinejoin="round" aria-hidden="true">
    <path d="M 31 5.7 C 23 7.8 17.2 15 17.2 24 L 17.2 38.8 L 10.9 45 L 10.9 49 L 61.2 49 L 61.2 45 L 55 38.8 L 55 24 C 55 15 49.2 7.8 41.2 5.7 C 41 3 38.8 1.8 36.1 1.8 C 33.4 1.8 31.2 3 31 5.7 Z" strokeWidth="3.6" />
    <path d="M 14.2 3.2 C 8.8 8.8 5.9 17 5.9 26.8 M 57.6 3.2 C 63 8.8 66.3 17 66.3 26.8" strokeWidth="5.8" />
    <path d="M 27.6 53.8 L 44.6 53.8 C 43.2 57.8 39.8 60 36.1 60 C 32.4 60 29 57.8 27.6 53.8 Z" fill="currentColor" stroke="none" />
  </svg>
);

/** 제보 아이콘. 색은 부모의 글자색을 따라요. */
const ReportIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 11 4 L 6.5 4 C 5.1 4 4 5.1 4 6.5 L 4 17.5 C 4 18.9 5.1 20 6.5 20 L 17.5 20 C 18.9 20 20 18.9 20 17.5 L 20 13 M 17.6 3.6 C 18.4 2.8 19.6 2.8 20.4 3.6 C 21.2 4.4 21.2 5.6 20.4 6.4 L 12 14.8 L 8.5 15.5 L 9.2 12 Z" strokeWidth="1.6" />
  </svg>
);

/** 제보 관리 아이콘. 색은 부모의 글자색을 따라요. */
const ManageIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 3.5 13.5 L 8.5 13.5 L 10 16 L 14 16 L 15.5 13.5 L 20.5 13.5 M 3.5 13.5 L 3.5 19 C 3.5 19.6 3.9 20 4.5 20 L 19.5 20 C 20.1 20 20.5 19.6 20.5 19 L 20.5 13.5 L 18 6 L 6 6 Z M 8 9.5 L 16 9.5 M 9 6.5 L 15 6.5" strokeWidth="1.6" />
  </svg>
);
