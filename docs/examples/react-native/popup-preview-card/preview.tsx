import React, {useState} from 'react';
import {Image} from 'react-native';
import {PopPangPopupPreviewCard} from '@team-poppang/poppang-design-react-native-components';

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
      image={<Image source={{uri: 'https://example.com/popup.jpg'}} style={{height: '100%', width: '100%'}} />}
    />
  );
}
