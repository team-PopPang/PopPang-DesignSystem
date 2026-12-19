import type { ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

export interface PopPangTabItem {
  key: string;
  title: string;
  /** 24 크기 그림이에요. 고른 탭의 색이 들어가게 `currentColor`로 그려요. */
  icon: ReactNode;
}

/**
 * Poppang Design TabBar(앱 세트). 값은 PopPang-DesignSystem `components/app/tab-bar.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 고른 탭은 부르는 쪽이 가져요. 하단 안전 영역은 높이에 들어 있지 않아요.
 */
export function PopPangTabBar({ items, selected, onSelect }: { items: PopPangTabItem[]; selected: string; onSelect: (key: string) => void }) {
  return (
    <nav aria-label="탭" style={{ position: 'relative', display: 'flex', width: '100%', height: 49, background: ppTokens.color.background }}>
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          insetInline: 0,
          bottom: '100%',
          height: ppTokens.spacing.s8,
          opacity: 0.07,
          background: `linear-gradient(to bottom, transparent, ${ppTokens.color.textStrong})`,
          pointerEvents: 'none',
        }}
      />
      {items.map((item) => {
        const on = item.key === selected;
        return (
          <button
            key={item.key}
            type="button"
            aria-current={on ? 'page' : undefined}
            onClick={() => onSelect(item.key)}
            style={{ position: 'relative', flex: 1, padding: 0, border: 0, background: 'none', cursor: 'pointer' }}
          >
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 18.84,
                left: 'calc(50% - 0.5px)',
                width: 24,
                height: 24,
                transform: 'translate(-50%, -50%)',
                color: on ? ppTokens.color.tabSelected : ppTokens.color.textTertiary,
              }}
            >
              {item.icon}
            </span>
            <span
              style={{
                position: 'absolute',
                top: 41.84,
                left: '50%',
                transform: 'translate(-50%, -50%)',
                color: on ? ppTokens.color.tabSelected : ppTokens.color.textSecondary,
                fontFamily: `'${ppTokens.fontFamily}', system-ui, sans-serif`,
                fontSize: ppTokens.fontSize.caption2,
                fontWeight: on ? 600 : 300,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              {item.title}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
