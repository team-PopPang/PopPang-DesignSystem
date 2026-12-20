import { useState } from 'react';
import { PopPangFilterChip } from '@team-poppang/poppang-design-react/app';

export default function FilterChipPreview() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      <PopPangFilterChip label="필터" type="icon" onClick={() => {}} />
      <PopPangFilterChip label="패션 외 1" selected onClick={() => {}} />
      <PopPangFilterChip label="지역" expanded={open} onClick={() => setOpen(!open)} />
    </div>
  );
}
