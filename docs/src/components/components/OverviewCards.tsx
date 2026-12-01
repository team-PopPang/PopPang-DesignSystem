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
}

export function OverviewCards({ cards }: { cards: OverviewCard[] }) {
  return (
    <div className="pp-overview-grid" data-overview-grid>
      {cards.map((card) => {
        const tile = overviewTile(card.id);
        return (
          <a key={card.id} className="pp-overview-card" href={card.href} data-overview-card={card.id}>
            <div className="pp-overview-tile" data-overview-tile inert aria-hidden="true">
              {/* 받침 · 그림자 없이 컴포넌트만(D-31). 화면 폭 컴포넌트는 iOS 홈 배경(subWhite) 흰 띠 위에 그려요. */}
              <div
                className={tile.screen ? 'pp-overview-band' : 'pp-overview-plain'}
                style={{ '--pp-overview-scale': String(tile.scale ?? 1) } as CSSProperties}
              >
                <div className="pp-overview-tile-inner">{tile.node}</div>
              </div>
            </div>
            <span className="pp-overview-name">{card.name}</span>
          </a>
        );
      })}
    </div>
  );
}
