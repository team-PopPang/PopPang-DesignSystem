// 홈 머리의 컴포넌트 모음. 앱과 같은 모습의 컴포넌트만 놓고(웹 세트의 Button · Chip은 색이 달라 섞지 않아요) 정적으로 그려요(누를 수 없음, island 없음).
import {
  PopPangBestPopupCell,
  PopPangComingPopupCell,
  PopPangGridPopupCell,
  PopPangHomeBestHeader,
  PopPangHomeFilterHeader,
  PopPangHomeNavigationBar,
  PopPangKeywordChip,
  PopPangSegmentedControl,
} from '@team-poppang/poppang-design-react/app';
import { PopupArt } from '../../../examples/web/popup-art';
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
        <div className="home-showcase-panel home-showcase-row">
          <PopPangKeywordChip label="성수" onClick={nothing} onRemove={nothing} />
          <PopPangKeywordChip label="디저트" onClick={nothing} onRemove={nothing} />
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
        <div className="home-showcase-panel home-showcase-segments">
          <PopPangSegmentedControl segments={['리스트', '캘린더']} selected={0} onSelect={nothing} />
        </div>
      </div>
    </div>
  );
}
