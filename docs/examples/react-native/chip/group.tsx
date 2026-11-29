import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {ppTokens} from '@team-poppang/poppang-design-react-native';
import {PopPangChip} from '@team-poppang/poppang-design-react-native-components';

const CATEGORIES = ['패션', '뷰티', '디저트', '캐릭터', '전시'];

export default function ChipGroup() {
  const [selected, setSelected] = useState<string[]>(['디저트']);
  const toggle = (name: string) =>
    setSelected(list => (list.includes(name) ? list.filter(n => n !== name) : [...list, name]));
  return (
    <View style={styles.row}>
      {CATEGORIES.map(name => (
        <PopPangChip key={name} label={name} selected={selected.includes(name)} onPress={() => toggle(name)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {flexDirection: 'row', flexWrap: 'wrap', gap: ppTokens.spacing.s8},
});
