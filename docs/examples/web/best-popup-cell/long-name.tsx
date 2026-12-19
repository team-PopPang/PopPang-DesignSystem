import { PopPangBestPopupCell } from '@team-poppang/poppang-design-react/app';
// 문서용 그림이에요. 앱에서는 팝업 사진(<img>)을 넣어요.
import { PopupArt } from '../popup-art';

export default function BestPopupCellLongName() {
  return <PopPangBestPopupCell name="잠실 캐릭터 굿즈 페어 겨울 한정 컬렉션 팝업 스토어" address="서울 송파구 잠실동" image={<PopupArt name="character" />} />;
}
