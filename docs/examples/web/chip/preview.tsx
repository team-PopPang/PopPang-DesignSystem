import { useState } from 'react';
import { Chip } from '@team-poppang/poppang-design-react';

export default function ChipPreview() {
  const [selected, setSelected] = useState(false);
  return (
    <Chip selected={selected} onClick={() => setSelected((v) => !v)}>
      디저트
    </Chip>
  );
}
