import { PopPangRelatedPopupCell } from '@team-poppang/poppang-design-react/app';
// 문서용 그림이에요. 앱에서는 팝업 사진(<img>)을 넣어요.
import { PopupArt } from '../popup-art';

const POPUPS = [
  { id: 'dessert', name: '홍대 디저트 마켓', address: '서울 마포구 서교동' },
  { id: 'character', name: '잠실 캐릭터 굿즈 페어', address: '서울 송파구 잠실동' },
  { id: 'fashion', name: '더현대 패션 쇼룸', address: '서울 영등포구 여의도동' },
  { id: 'lifestyle', name: '성수 라이프스타일 팝업', address: '서울 성동구 성수동' },
] as const;

export default function RelatedPopupCellPreview() {
  return (
    <div style={{ display: 'flex', gap: 10, overflowX: 'auto' }}>
      {POPUPS.map((popup) => (
        <PopPangRelatedPopupCell key={popup.id} name={popup.name} address={popup.address} onClick={() => {}} image={<PopupArt name={popup.id} />} />
      ))}
    </div>
  );
}
