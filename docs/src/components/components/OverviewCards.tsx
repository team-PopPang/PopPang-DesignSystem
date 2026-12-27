// 컴포넌트 전체 보기(6차 R14, D-25). Seed Design 컴포넌트 목록처럼 3열 카드 격자예요.
// 카드 = 연한 미리보기 칸(정적 · inert · aria-hidden) + 이름. 누르면 상세 쪽으로 가요. hook · island가 없어요.
import type { CSSProperties } from 'react';
import { overviewTile } from './overview-tiles';
import '../../../../dist/web/poppang-components.css';
import './OverviewCards.css';

export interface OverviewCard {
  id: string;
  name: string;
  href: string;
  /** 아직 배포하지 않았으면 들어갈 버전. */
  next: string | null;
}

/** 연한 칸에 놓은 컴포넌트 미리보기(정적 · 누를 수 없음). 홈의 상황별 카드도 함께 써요. */
export function OverviewTile({ id }: { id: string }) {
  const tile = overviewTile(id);
  return (
    <div className="pp-overview-tile" data-overview-tile data-bleed={tile.bleed || undefined} inert aria-hidden="true">
      <div
        className={`pp-overview-tile-inner${tile.screen ? ' pp-overview-tile-screen' : ''}`}
        style={{ '--pp-overview-scale': String(tile.scale ?? 1) } as CSSProperties}
      >
        {tile.node}
      </div>
    </div>
  );
}

export function OverviewCards({ cards }: { cards: OverviewCard[] }) {
  return (
    <div className="pp-overview-grid" data-overview-grid>
      {cards.map((card) => (
        <a key={card.id} className="pp-overview-card" href={card.href} data-overview-card={card.id}>
          <OverviewTile id={card.id} />
          <span className="pp-overview-label">
            <span className="pp-overview-name">{card.name}</span>
            {card.next && (
              <span className="next-badge" data-next-version={card.next}>
                다음 버전
              </span>
            )}
          </span>
        </a>
      ))}
    </div>
  );
}
