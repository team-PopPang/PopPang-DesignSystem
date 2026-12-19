import { useState } from 'react';
import { PopPangGridPopupCell } from '@team-poppang/poppang-design-react/app';
// 문서용 그림이에요. 앱에서는 팝업 사진(<img>)을 넣어요.
import { PopupArt } from '../popup-art';

const POPUPS = [
  { id: 'fashion', name: '더현대 패션 쇼룸', address: '서울 영등포구 여의도동' },
  { id: 'character', name: '잠실 캐릭터 굿즈 페어', address: '서울 송파구 잠실동' },
] as const;

export default function GridPopupCellPreview() {
  const [favorites, setFavorites] = useState(['character']);
  const toggle = (id: string) => setFavorites((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id]));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
      {POPUPS.map((popup) => (
        <PopPangGridPopupCell
          key={popup.id}
          name={popup.name}
          address={popup.address}
          startDate="2025-12-01"
          endDate="2025-12-31"
          favorited={favorites.includes(popup.id)}
          onFavorite={() => toggle(popup.id)}
          image={<PopupArt name={popup.id} />}
        />
      ))}
    </div>
  );
}
