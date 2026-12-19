import React, {useState} from 'react';
import {Image} from 'react-native';
import {PopPangListPopupCell} from '@team-poppang/poppang-design-react-native-components';

export default function ListPopupCellPreview() {
  const [favorited, setFavorited] = useState(true);
  return (
    <PopPangListPopupCell
      name="성수 라이프스타일 팝업"
      address="서울 성동구 성수동"
      startDate="2025-12-01"
      endDate="2025-12-31"
      viewCount={1280}
      favoriteCount={86}
      favorited={favorited}
      onFavorite={() => setFavorited(!favorited)}
      image={<Image source={{uri: 'https://example.com/popup.jpg'}} style={{height: '100%', width: '100%'}} />}
    />
  );
}
