import React from 'react';
import {StyleSheet, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';
import {PopPangButton} from '@team-poppang/poppang-design-react-native-components';

export default function ButtonDisabled() {
  return (
    <View style={styles.row}>
      <PopPangButton title="저장" disabled onPress={() => {}} />
      <PopPangButton title="취소" variant="outline" disabled onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {alignItems: 'center', flexDirection: 'row', gap: ppTokens.spacing.s12},
});
