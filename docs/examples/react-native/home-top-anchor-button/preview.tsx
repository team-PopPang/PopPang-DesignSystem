import React, {useRef, useState} from 'react';
import {ScrollView, useWindowDimensions, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';
import {PopPangHomeTopAnchorButton} from '@team-poppang/poppang-design-react-native-components';

export default function HomeTopAnchorButtonPreview() {
  const list = useRef<ScrollView>(null);
  const [visible, setVisible] = useState(false);
  const {height} = useWindowDimensions();
  return (
    <View style={{flex: 1}}>
      <ScrollView onScroll={event => setVisible(event.nativeEvent.contentOffset.y > height * 1.5)} ref={list} scrollEventThrottle={100}>
        {/* 목록 */}
      </ScrollView>
      <View style={{bottom: ppTokens.spacing.s20, position: 'absolute', right: ppTokens.spacing.s20}}>
        <PopPangHomeTopAnchorButton onPress={() => list.current?.scrollTo({y: 0})} visible={visible} />
      </View>
    </View>
  );
}
