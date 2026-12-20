import { useState } from 'react';
import { PopPangPopupPreviewCard } from '@team-poppang/poppang-design-react/app';
// 문서용 그림이에요. 앱에서는 팝업 사진(<img>)을 넣어요.
import { PopupArt } from '../popup-art';

export default function PopupPreviewCardPreview() {
  const [favorited, setFavorited] = useState(false);
  return (
    <PopPangPopupPreviewCard
      name="성수 라이프스타일 팝업 스토어"
      category="라이프스타일"
      region="성동구"
      startDate="2026-10-22"
      endDate="2026-10-29"
      favorited={favorited}
      onFavorite={() => setFavorited(!favorited)}
      onDetail={() => {}}
      onClose={() => {}}
      image={<PopupArt name="lifestyle" />}
    />
  );
}
