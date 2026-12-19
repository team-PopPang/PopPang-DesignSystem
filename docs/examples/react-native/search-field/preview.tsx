import React, {useState} from 'react';
import {PopPangSearchField} from '@team-poppang/poppang-design-react-native-components';

export default function SearchFieldPreview() {
  const [text, setText] = useState('');
  return <PopPangSearchField value={text} onChangeText={setText} placeholder="팝업 이름이나 지역을 검색해 보세요" />;
}
