import React, {useState} from 'react';
import {View} from 'react-native';
import {PopPangFilterChip} from '@team-poppang/poppang-design-react-native-components';

export default function FilterChipPreview() {
  const [open, setOpen] = useState(false);
  return (
    <View style={{flexDirection: 'row', gap: 6}}>
      <PopPangFilterChip label="필터" type="icon" onPress={() => {}} />
      <PopPangFilterChip label="패션 외 1" selected onPress={() => {}} />
      <PopPangFilterChip label="지역" expanded={open} onPress={() => setOpen(!open)} />
    </View>
  );
}
