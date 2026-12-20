import React from 'react';
import {Image, ScrollView} from 'react-native';
import {PopPangRelatedPopupCell} from '@team-poppang/poppang-design-react-native-components';

const POPUPS = [
  {name: '홍대 디저트 마켓', address: '서울 마포구 서교동'},
  {name: '잠실 캐릭터 굿즈 페어', address: '서울 송파구 잠실동'},
  {name: '더현대 패션 쇼룸', address: '서울 영등포구 여의도동'},
];

export default function RelatedPopupCellPreview() {
  return (
    <ScrollView horizontal contentContainerStyle={{gap: 10}} showsHorizontalScrollIndicator={false}>
      {POPUPS.map(popup => (
        <PopPangRelatedPopupCell
          key={popup.name}
          name={popup.name}
          address={popup.address}
          onPress={() => {}}
          image={<Image source={{uri: 'https://example.com/popup.jpg'}} style={{height: '100%', width: '100%'}} />}
        />
      ))}
    </ScrollView>
  );
}
