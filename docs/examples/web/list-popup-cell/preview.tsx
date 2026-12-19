import { useState } from 'react';
import { PopPangListPopupCell } from '@team-poppang/poppang-design-react/app';
// 문서용 그림이에요. 앱에서는 팝업 사진(<img>)을 넣어요.
import { PopupArt } from '../popup-art';

const POPUPS = [
  { id: 'lifestyle', name: '성수 라이프스타일 팝업', address: '서울 성동구 성수동', views: 1280, likes: 86 },
  { id: 'dessert', name: '홍대 디저트 마켓', address: '서울 마포구 서교동', views: 942, likes: 51 },
] as const;

export default function ListPopupCellPreview() {
  const [favorites, setFavorites] = useState(['lifestyle']);
  const toggle = (id: string) => setFavorites((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id]));
  return (
    <div style={{ display: 'grid', gap: 20 }}>
      {POPUPS.map((popup) => (
        <PopPangListPopupCell
          key={popup.id}
          name={popup.name}
          address={popup.address}
          startDate="2025-12-01"
          endDate="2025-12-31"
          viewCount={popup.views}
          favoriteCount={popup.likes}
          favorited={favorites.includes(popup.id)}
          onFavorite={() => toggle(popup.id)}
          image={<PopupArt name={popup.id} />}
        />
      ))}
    </div>
  );
}
