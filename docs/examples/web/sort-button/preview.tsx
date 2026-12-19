import { useState } from 'react';
import { PopPangSelectSheet, PopPangSortButton } from '@team-poppang/poppang-design-react/app';

const SORTS = [
  { value: 'newest', label: '최신순' },
  { value: 'closingSoon', label: '마감순' },
  { value: 'mostFavorited', label: '찜순' },
  { value: 'mostViewed', label: '조회순' },
];

export default function SortButtonPreview() {
  const [sort, setSort] = useState('newest');
  const [open, setOpen] = useState(false);
  if (open) return <PopPangSelectSheet title="정렬" options={SORTS} selected={sort} onSelect={setSort} onClose={() => setOpen(false)} />;
  return <PopPangSortButton label={SORTS.find((option) => option.value === sort)!.label} onClick={() => setOpen(true)} />;
}
