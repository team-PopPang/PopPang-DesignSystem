import React, {useState} from 'react';
import {Image} from 'react-native';
import {PopPangGridPopupCell} from '@team-poppang/poppang-design-react-native-components';

export default function GridPopupCellPreview() {
  const [favorited, setFavorited] = useState(false);
  return (
    <PopPangGridPopupCell
      name="더현대 패션 쇼룸"
      address="서울 영등포구 여의도동"
      startDate="2025-12-01"
      endDate="2025-12-31"
      favorited={favorited}
      onFavorite={() => setFavorited(!favorited)}
      image={<Image source={{uri: 'https://example.com/popup.jpg'}} style={{height: '100%', width: '100%'}} />}
    />
  );
}
