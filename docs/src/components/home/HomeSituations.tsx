// 홈의 상황별 카드: 사용자가 하려는 일마다 맞는 컴포넌트 하나를 보여요. 미리보기는 전체 보기 카드와 같은 정적 그림이에요.
import { getComponent } from '../../../lib/components';
import { OverviewTile } from '../components/OverviewCards';

const SITUATIONS = [
  { id: 'grid-popup-cell', when: '사진을 보고 끌리는 곳을 찾을 때', why: '사진이 큰 카드로 분위기부터 보여 줘요.' },
  { id: 'list-popup-cell', when: '기간과 인기를 비교할 때', why: '기간, 조회 수, 찜 수를 한 줄씩 나란히 보여 줘요.' },
  { id: 'calendar', when: '갈 날짜부터 정할 때', why: '날짜마다 열려 있는 팝업 수를 보여 줘요.' },
];

export function HomeSituations() {
  return (
    <div className="pp-overview-grid home-situations">
      {SITUATIONS.map(({ id, when, why }) => (
        <a key={id} className="pp-overview-card" href={`components/${id}/`}>
          <OverviewTile id={id} />
          <span className="home-situation">
            <strong>{when}</strong>
            <span>{why}</span>
            <span className="home-situation-name">{getComponent(id)!.name}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
