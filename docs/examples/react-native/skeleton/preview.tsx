import React from 'react';
import {View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';
import {PopPangSkeletonBlock, PopPangSkeletonGroup} from '@team-poppang/poppang-design-react-native-components';

export default function SkeletonPreview() {
  return (
    <PopPangSkeletonGroup>
      <View style={{gap: ppTokens.spacing.s12}}>
        <PopPangSkeletonBlock width={220} height={22} />
        <PopPangSkeletonBlock height={15} />
        <PopPangSkeletonBlock height={15} />
        <PopPangSkeletonBlock height={40} radius={ppTokens.radius.medium} />
      </View>
    </PopPangSkeletonGroup>
  );
}
