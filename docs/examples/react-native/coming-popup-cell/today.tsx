import React from 'react';
import {Image} from 'react-native';
import {PopPangComingPopupCell} from '@team-poppang/poppang-design-react-native-components';

export default function ComingPopupCellToday() {
  return (
    <PopPangComingPopupCell
      name="성수 라이프스타일 팝업"
      address="서울 성동구 성수동"
      daysUntilOpen={0}
      image={<Image source={{uri: 'https://example.com/popup.jpg'}} style={{height: '100%', width: '100%'}} />}
    />
  );
}
