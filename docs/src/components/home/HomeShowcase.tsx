// 홈 머리의 컴포넌트 모음. 웹 컴포넌트를 그대로 놓고 정적으로 그려요(누를 수 없음, island 없음).
import { Button, Chip } from '@team-poppang/poppang-design-react';
import {
  PopPangBestPopupCell,
  PopPangComingPopupCell,
  PopPangGridPopupCell,
  PopPangHomeBestHeader,
  PopPangHomeFilterHeader,
  PopPangHomeNavigationBar,
} from '@team-poppang/poppang-design-react/app';
import { PopupArt } from '../../../examples/web/popup-art';
import '../../../../dist/web/poppang-components.css';
import './HomeShowcase.css';

const nothing = () => {};
const PERIOD = { startDate: '2025-12-01', endDate: '2025-12-31', onFavorite: nothing };
const LIFESTYLE = { name: '성수 라이프스타일 팝업', address: '서울 성동구 성수동', image: <PopupArt name="lifestyle" /> };
const DESSERT = { name: '홍대 디저트 마켓', address: '서울 마포구 서교동', image: <PopupArt name="dessert" /> };
const FASHION = { name: '더현대 패션 쇼룸', address: '서울 영등포구 여의도동', image: <PopupArt name="fashion" /> };
const CHARACTER = { name: '잠실 캐릭터 굿즈 페어', address: '서울 송파구 잠실동', image: <PopupArt name="character" /> };

export function HomeShowcase() {
  return (
    <div className="home-showcase" inert aria-hidden="true">
      <div className="home-showcase-side home-showcase-side--start">
        <PopPangComingPopupCell {...DESSERT} daysUntilOpen={3} />
        <PopPangComingPopupCell {...LIFESTYLE} daysUntilOpen={0} />
        <div className="home-showcase-row">
          <Chip selected>전체</Chip>
          <Chip>디저트</Chip>
          <Chip>패션</Chip>
        </div>
      </div>
      <div className="home-showcase-screen">
        <PopPangHomeNavigationBar onSearch={nothing} onAlert={nothing} onReport={nothing} />
        <div className="home-showcase-inset">
          <PopPangHomeBestHeader nickname="홍길동" />
          <div className="home-showcase-best">
            <PopPangBestPopupCell {...LIFESTYLE} />
            <PopPangBestPopupCell {...CHARACTER} />
          </div>
          <PopPangHomeFilterHeader region="서울" district="성동구" sort="최신순" onRegion={nothing} onSort={nothing} />
          <div className="home-showcase-grid">
            <PopPangGridPopupCell {...FASHION} {...PERIOD} favorited />
            <PopPangGridPopupCell {...DESSERT} {...PERIOD} favorited={false} />
          </div>
        </div>
      </div>
      <div className="home-showcase-side home-showcase-side--end">
        <div className="home-showcase-cell">
          <PopPangGridPopupCell {...CHARACTER} {...PERIOD} favorited />
        </div>
        <div className="home-showcase-row">
          <Button size="medium">팝업 보러 가기</Button>
          <Button size="medium" variant="outline">지도</Button>
        </div>
      </div>
    </div>
  );
}
