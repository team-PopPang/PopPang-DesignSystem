import React from 'react';
import {Image} from 'react-native';
import {PopPangBestPopupCell} from '@team-poppang/poppang-design-react-native-components';

export default function BestPopupCellLongName() {
  return (
    <PopPangBestPopupCell
      name="잠실 캐릭터 굿즈 페어 겨울 한정 컬렉션 팝업 스토어"
      address="서울 송파구 잠실동"
      image={<Image source={{uri: 'https://example.com/popup.jpg'}} style={{height: '100%', width: '100%'}} />}
    />
  );
}
