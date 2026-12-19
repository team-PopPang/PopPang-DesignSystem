import React from 'react';
import {View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';
import {PopPangTag} from '@team-poppang/poppang-design-react-native-components';

export default function TagPreview() {
  return (
    <View style={{flexDirection: 'row', gap: ppTokens.spacing.s8}}>
      {['전시', '캐릭터', '브랜드'].map(text => (
        <PopPangTag key={text} text={text} />
      ))}
    </View>
  );
}
