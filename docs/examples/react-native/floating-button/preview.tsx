import React from 'react';
import {Image, View} from 'react-native';
import {PopPangFloatingButton} from '@team-poppang/poppang-design-react-native-components';

// 그림은 앱의 아이콘 파일을 넣어요: require('./assets/map.png')
const icon = (uri: string) => (color: string, size: number) => <Image source={{uri}} style={{height: size, tintColor: color, width: size}} />;

export default function FloatingButtonPreview() {
  return (
    <View style={{alignItems: 'center', flexDirection: 'row', gap: 12}}>
      <PopPangFloatingButton label="목록 보기" icon={icon('list')} onPress={() => {}} />
      <PopPangFloatingButton label="지도 보기" tone="dark" icon={icon('map')} onPress={() => {}} />
      <PopPangFloatingButton label="내 위치" layout="icon" icon={icon('scope')} onPress={() => {}} />
    </View>
  );
}
