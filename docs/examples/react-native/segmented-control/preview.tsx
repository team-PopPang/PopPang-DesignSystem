import React, {useState} from 'react';
import {PopPangSegmentedControl} from '@team-poppang/poppang-design-react-native-components';

export default function SegmentedControlPreview() {
  const [selected, setSelected] = useState(0);
  return <PopPangSegmentedControl segments={['리스트', '캘린더']} selected={selected} onSelect={setSelected} />;
}
