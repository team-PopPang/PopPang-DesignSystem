import { useState } from 'react';
import { PopPangSegmentedControl } from '../../../registry/typescript/PopPangSegmentedControl';

export default function SegmentedControlPreview() {
  const [selected, setSelected] = useState(0);
  return <PopPangSegmentedControl segments={['리스트', '캘린더']} selected={selected} onSelect={setSelected} />;
}
