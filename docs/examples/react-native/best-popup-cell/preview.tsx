import React from 'react';
import {Image} from 'react-native';
import {PopPangBestPopupCell} from '@team-poppang/poppang-design-react-native-components';

export default function BestPopupCellPreview() {
  return (
    <PopPangBestPopupCell
      name="성수 라이프스타일 팝업"
      address="서울 성동구 성수동"
      image={<Image source={{uri: 'https://example.com/popup.jpg'}} style={{height: '100%', width: '100%'}} />}
    />
  );
}
