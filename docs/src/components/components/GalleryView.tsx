// 컴포넌트 전체 보기(갤러리, 6차 R14 · D-24). Seed Design처럼 한 쪽에서 모든 컴포넌트를 종류별 절로,
// 실제 크기와 변형까지 나란히 그려요. 정적 React라 hook · island가 없어요. 이름을 누르면 상세 쪽으로 가요.
import { galleryExamples } from './gallery-examples';
import '../../../../dist/web/poppang-components.css';
import '../app-preview/AppExamples.css';
import './GalleryView.css';

export interface GalleryItem {
  id: string;
  name: string;
  description?: string;
  href: string;
  platforms: string;
  set: string;
}

export interface GallerySection {
  key: string;
  title: string;
  items: GalleryItem[];
}

export function GalleryView({ sections }: { sections: GallerySection[] }) {
  return (
    <div className="pp-gallery">
      <nav className="pp-gallery-toc" aria-label="종류">
        {sections.map((s) => (
          <a key={s.key} href={`#gallery-${s.key}`}>
            {s.title} <span>{s.items.length}</span>
          </a>
        ))}
      </nav>
      {sections.map((s) => (
        <div key={s.key} className="pp-gallery-kind" data-gallery-kind={s.key}>
          <h2 id={`gallery-${s.key}`}>{s.title}</h2>
          {s.items.map((item) => (
            <section key={item.id} className="pp-gallery-item" data-gallery-item={item.id}>
              <header className="pp-gallery-head">
                <a className="pp-gallery-name" href={item.href}>
                  {item.name}
                </a>
                <span className="pp-gallery-meta">
                  {item.platforms} · {item.set}
                </span>
                {item.description && <p className="pp-gallery-desc">{item.description}</p>}
              </header>
              <div className="pp-gallery-examples">
                {galleryExamples(item.id).map((ex) => (
                  <figure key={ex.label} className="pp-app-demo-item" data-gallery-example>
                    <div className={['pp-app-demo-stage', ex.screen && 'pp-app-demo-screen', ex.screen === 'inset' && 'pp-app-demo-inset'].filter(Boolean).join(' ')}>
                      {ex.node}
                    </div>
                    <figcaption>{ex.label}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ))}
        </div>
      ))}
    </div>
  );
}
