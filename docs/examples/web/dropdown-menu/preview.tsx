import { useState } from 'react';
import { PopPangDropdownMenu, PopPangFilterChip } from '@team-poppang/poppang-design-react/app';

const CATEGORIES = [
  { value: 'fashion', label: '패션' },
  { value: 'beauty', label: '뷰티' },
  { value: 'food', label: '음식' },
  { value: 'character', label: '캐릭터' },
];

export default function DropdownMenuPreview() {
  const [open, setOpen] = useState(true);
  const [applied, setApplied] = useState(['fashion']);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6, minHeight: 266 }}>
      <PopPangFilterChip label="카테고리" selected={applied.length > 0} expanded={open} onClick={() => setOpen(!open)} />
      {open && (
        <PopPangDropdownMenu
          label="카테고리"
          options={CATEGORIES}
          selected={applied}
          onApply={(values) => {
            setApplied(values);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}
