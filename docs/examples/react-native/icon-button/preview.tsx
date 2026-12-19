import React from 'react';
import {Image, View} from 'react-native';
import {PopPangIconButton} from '@team-poppang/poppang-design-react-native-components';

// 그림은 앱의 아이콘 파일을 넣어요: require('./assets/bell.png')
const icon = (uri: string) => (color: string, size: number) => <Image source={{uri}} style={{height: size, tintColor: color, width: size}} />;

export default function IconButtonPreview() {
  return (
    <View style={{flexDirection: 'row'}}>
      <PopPangIconButton label="검색" size={25} icon={icon('search')} onPress={() => {}} />
      <PopPangIconButton label="알림" icon={icon('bell')} onPress={() => {}} />
    </View>
  );
}
