import React from 'react';
import {View} from 'react-native';
import {PopPangBadge} from '@team-poppang/poppang-design-react-native-components';

export default function BadgePreview() {
  return (
    <View style={{flexDirection: 'row', gap: 4}}>
      <PopPangBadge text="패션" />
      <PopPangBadge text="성동구" tone="neutral" />
    </View>
  );
}
