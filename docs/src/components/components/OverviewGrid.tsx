// 컴포넌트 개요 격자(6차 R14). 정적 React라 hook이 없고 island도 아니에요.
// 썸네일은 inert · aria-hidden이라 누를 수 없고, 카드 전체가 그 컴포넌트 쪽 링크예요.
import { thumbnail } from './overview-thumbnails';
import '../../../../dist/web/poppang-components.css';
import './OverviewGrid.css';

export interface OverviewItem {
  id: string;
  name: string;
  description?: string;
  href: string;
  platforms: string[];
}

export interface OverviewGroup {
  key: string;
  title: string;
  note: string;
  items: OverviewItem[];
}

export function OverviewGrid({ groups }: { groups: OverviewGroup[] }) {
  return (
    <div className="pp-overview">
      {groups.map((g) => (
        <section key={g.key} className="pp-overview-group" data-overview-group={g.key}>
          <h2>{g.title}</h2>
          <p className="pp-overview-note">{g.note}</p>
          <div className="pp-overview-grid">
            {g.items.map((item) => {
              const t = thumbnail(item.id);
              return (
                <a key={item.id} className="pp-overview-card" href={item.href} data-overview-card={item.id}>
                  <div className={`pp-overview-thumb${t.wide ? ' pp-overview-thumb--wide' : ''}${t.small ? ' pp-overview-thumb--small' : ''}`} data-overview-thumb inert aria-hidden="true">
                    <div className="pp-overview-thumb-inner">{t.node}</div>
                  </div>
                  <strong className="pp-overview-name">{item.name}</strong>
                  {item.description && <span className="pp-overview-desc">{item.description}</span>}
                  <span className="pp-overview-platforms">{item.platforms.join(' · ')}</span>
                </a>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
