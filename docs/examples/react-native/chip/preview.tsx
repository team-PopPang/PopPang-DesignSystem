import React, {useState} from 'react';
import {PopPangChip} from '@team-poppang/poppang-design-react-native-components';

export default function ChipPreview() {
  const [selected, setSelected] = useState(false);
  return <PopPangChip label="디저트" selected={selected} onPress={() => setSelected(v => !v)} />;
}
