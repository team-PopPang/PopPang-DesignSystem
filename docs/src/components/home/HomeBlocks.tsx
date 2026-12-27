// 홈의 단위 그림: 토큰 → 컴포넌트 → 패턴 → 화면. 네 칸이 같은 것(main-orange → GridPopupCell → 필터 결과 → 앱 홈)을 이어서 보여요.
// 서버에서만 그려요(누를 수 없음, island 없음). 개수와 토큰 값은 dist/json에서 읽어요.
import type { ReactNode } from 'react';
import { PopPangBestPopupCell, PopPangGridPopupCell, PopPangHomeBestHeader, PopPangHomeFilterHeader, PopPangHomeNavigationBar } from '@team-poppang/poppang-design-react/app';
import { listComponents } from '../../../lib/components';
import { displayValue, getToken, getTokens } from '../../../lib/tokens';
import { CHARACTER, DESSERT, FASHION, LIFESTYLE, nothing, PERIOD } from './popups';
import './HomeBlocks.css';

const value = (id: string) => displayValue(getToken('app', id)!);
const orange = value('$color.palette.main-orange');

/** GridPopupCell이 쓰는 토큰 세 개예요. */
const Tokens = () => (
  <div className="block-tokens">
    <span className="block-swatch" style={{ background: orange }} />
    <span>main-orange</span>
    <span style={{ fontSize: value('$font-size.body2'), fontWeight: 500 }}>가나</span>
    <span>body2</span>
    <span className="block-space" style={{ width: value('$dimension.s10') }} />
    <span>s10</span>
  </div>
);

const Results = () => (
  <>
    <PopPangHomeFilterHeader region="서울" district="성동구" sort="최신순" onRegion={nothing} onSort={nothing} />
    <div className="block-grid">
      <PopPangGridPopupCell {...FASHION} {...PERIOD} favorited />
      <PopPangGridPopupCell {...DESSERT} {...PERIOD} favorited={false} />
    </div>
  </>
);

const BLOCKS: { name: string; text: string; note: string; href?: string; art: ReactNode }[] = [
  { name: '토큰', text: '색, 글자, 간격처럼 가장 작은 값이에요.', note: `${getTokens().length}개 보기`, href: 'foundations/tokens/', art: <Tokens /> },
  {
    name: '컴포넌트',
    text: '토큰을 모아 만든 부품이에요.',
    note: `${listComponents().length}개 보기`,
    href: 'components/overview/',
    art: (
      <div className="block-cell">
        <PopPangGridPopupCell {...FASHION} {...PERIOD} favorited />
      </div>
    ),
  },
  {
    name: '패턴',
    text: '상황에 맞게 컴포넌트를 조합한 모양이에요.',
    note: '문서는 준비하고 있어요',
    art: (
      <div className="block-pattern">
        <Results />
      </div>
    ),
  },
  {
    name: '화면',
    text: '패턴을 이어 만든, 앱에서 보는 한 장면이에요.',
    note: '예: 앱의 홈',
    art: (
      <div className="block-screen">
        <PopPangHomeNavigationBar onSearch={nothing} onAlert={nothing} onReport={nothing} />
        <div className="block-inset">
          <PopPangHomeBestHeader nickname="홍길동" />
          <div className="block-best">
            <PopPangBestPopupCell {...LIFESTYLE} />
            <PopPangBestPopupCell {...CHARACTER} />
          </div>
          <Results />
        </div>
      </div>
    ),
  },
];

export function HomeBlocks() {
  return (
    <ol className="blocks">
      {BLOCKS.map((b) => (
        <li key={b.name} data-block={b.name}>
          <div className="block-stage" inert aria-hidden="true">
            {b.art}
          </div>
          <strong>{b.name}</strong>
          <p>{b.text}</p>
          {b.href ? <a href={b.href}>{b.note}</a> : <span className="block-note">{b.note}</span>}
        </li>
      ))}
    </ol>
  );
}
