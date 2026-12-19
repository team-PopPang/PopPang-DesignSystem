import { useState } from 'react';
import { PopPangSelectSheet } from '../../../registry/typescript/PopPangSelectSheet';

const SORTS = [
  { value: 'newest', label: '최신순' },
  { value: 'closingSoon', label: '마감순' },
  { value: 'mostFavorited', label: '찜순' },
  { value: 'mostViewed', label: '조회순' },
];

export default function SelectSheetPreview() {
  const [sort, setSort] = useState('newest');
  return <PopPangSelectSheet title="정렬" options={SORTS} selected={sort} onSelect={setSort} onClose={() => {}} />;
}
