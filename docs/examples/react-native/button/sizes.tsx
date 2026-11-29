import React from 'react';
import {StyleSheet, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';
import {PopPangButton} from '@team-poppang/poppang-design-react-native-components';

export default function ButtonSizes() {
  return (
    <View style={styles.row}>
      <PopPangButton title="큰 버튼" size="large" onPress={() => {}} />
      <PopPangButton title="보통 버튼" size="medium" onPress={() => {}} />
      <PopPangButton title="작은 버튼" size="small" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {alignItems: 'center', flexDirection: 'row', gap: ppTokens.spacing.s12},
});
