import { useState } from 'react';
import { PopPangSearchField } from '../../../registry/typescript/PopPangSearchField';

export default function SearchFieldPreview() {
  const [text, setText] = useState('');
  return <PopPangSearchField value={text} onChange={setText} placeholder="팝업 이름이나 지역을 검색해 보세요" />;
}
