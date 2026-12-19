import { useState } from 'react';
import { PopPangKeywordChip } from '@team-poppang/poppang-design-react/app';

export default function KeywordChipPreview() {
  const [keywords, setKeywords] = useState(['성수', '디저트', '캐릭터 굿즈']);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {keywords.map((keyword) => (
        <PopPangKeywordChip key={keyword} label={keyword} onClick={() => {}} onRemove={() => setKeywords(keywords.filter((x) => x !== keyword))} />
      ))}
    </div>
  );
}
