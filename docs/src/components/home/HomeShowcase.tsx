// 홈 머리의 컴포넌트 모음. 실제 미리보기 컴포넌트를 놓고 정적으로 그려요(누를 수 없음, island 없음).
import { Button, Chip } from '@team-poppang/poppang-design-react';
import { BestPopupCell } from '../app-preview/BestPopupCell';
import { ComingPopupCell } from '../app-preview/ComingPopupCell';
import { GridPopupCell } from '../app-preview/GridPopupCell';
import { HomeBestHeader } from '../app-preview/HomeBestHeader';
import { HomeFilterHeader } from '../app-preview/HomeFilterHeader';
import { HomeNavigationBar } from '../app-preview/HomeNavigationBar';
import '../../../../dist/web/poppang-components.css';
import './HomeShowcase.css';

export function HomeShowcase() {
  return (
    <div className="home-showcase" inert aria-hidden="true">
      <div className="home-showcase-side home-showcase-side--start">
        <ComingPopupCell />
        <ComingPopupCell name="성수 라이프스타일 팝업" address="서울 성동구 성수동" startDate="2026-12-01" art="lifestyle" />
        <div className="home-showcase-row">
          <Chip selected>전체</Chip>
          <Chip>디저트</Chip>
          <Chip>패션</Chip>
        </div>
      </div>
      <div className="home-showcase-screen">
        <HomeNavigationBar />
        <div className="home-showcase-inset">
          <HomeBestHeader nickname="홍길동" />
          <div className="home-showcase-best">
            <BestPopupCell />
            <BestPopupCell name="잠실 캐릭터 굿즈 페어" address="서울 송파구 잠실동" art="character" />
          </div>
          <HomeFilterHeader region="서울" district="성동구" />
          <div className="home-showcase-grid">
            <GridPopupCell favorited />
            <GridPopupCell name="홍대 디저트 마켓" address="서울 마포구 서교동" art="dessert" />
          </div>
        </div>
      </div>
      <div className="home-showcase-side home-showcase-side--end">
        <GridPopupCell name="잠실 캐릭터 굿즈 페어" address="서울 송파구 잠실동" art="character" favorited />
        <div className="home-showcase-row">
          <Button size="medium">팝업 보러 가기</Button>
          <Button size="medium" variant="outline">지도</Button>
        </div>
      </div>
    </div>
  );
}
