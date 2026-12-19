import { PopPangComingPopupCell } from '@team-poppang/poppang-design-react/app';
// 문서용 그림이에요. 앱에서는 팝업 사진(<img>)을 넣어요.
import { PopupArt } from '../popup-art';

export default function ComingPopupCellPreview() {
  return <PopPangComingPopupCell name="홍대 디저트 마켓" address="서울 마포구 서교동" daysUntilOpen={3} image={<PopupArt name="dessert" />} />;
}
