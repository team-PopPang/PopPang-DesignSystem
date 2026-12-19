import { PopPangComingPopupCell } from '@team-poppang/poppang-design-react/app';
// 문서용 그림이에요. 앱에서는 팝업 사진(<img>)을 넣어요.
import { PopupArt } from '../popup-art';

export default function ComingPopupCellToday() {
  return <PopPangComingPopupCell name="성수 라이프스타일 팝업" address="서울 성동구 성수동" daysUntilOpen={0} image={<PopupArt name="lifestyle" />} />;
}
