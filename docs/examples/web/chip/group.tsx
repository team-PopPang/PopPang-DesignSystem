import { useState } from 'react';
import { Chip } from '@team-poppang/poppang-design-react';

const CATEGORIES = ['패션', '뷰티', '디저트', '캐릭터', '전시'];

export default function ChipGroup() {
  const [selected, setSelected] = useState<string[]>(['디저트']);
  const toggle = (name: string) => setSelected((list) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name]));
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      {CATEGORIES.map((name) => (
        <Chip key={name} selected={selected.includes(name)} onClick={() => toggle(name)}>
          {name}
        </Chip>
      ))}
    </div>
  );
}
