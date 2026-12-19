import React from 'react';
import {Image} from 'react-native';
import {PopPangComingPopupCell} from '@team-poppang/poppang-design-react-native-components';

export default function ComingPopupCellPreview() {
  return (
    <PopPangComingPopupCell
      name="홍대 디저트 마켓"
      address="서울 마포구 서교동"
      daysUntilOpen={3}
      image={<Image source={{uri: 'https://example.com/popup.jpg'}} style={{height: '100%', width: '100%'}} />}
    />
  );
}
