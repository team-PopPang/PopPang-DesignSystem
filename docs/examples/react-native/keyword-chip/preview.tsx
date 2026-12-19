import React, {useState} from 'react';
import {View} from 'react-native';
import {PopPangKeywordChip} from '@team-poppang/poppang-design-react-native-components';

export default function KeywordChipPreview() {
  const [keywords, setKeywords] = useState(['성수', '디저트', '캐릭터 굿즈']);
  return (
    <View style={{flexDirection: 'row', flexWrap: 'wrap', gap: 8}}>
      {keywords.map(keyword => (
        <PopPangKeywordChip key={keyword} label={keyword} onPress={() => {}} onRemove={() => setKeywords(keywords.filter(x => x !== keyword))} />
      ))}
    </View>
  );
}
