import React, {useState} from 'react';
import {View} from 'react-native';
import {PopPangButton, PopPangPageIndicator} from '@team-poppang/poppang-design-react-native-components';

export default function PageIndicatorPreview() {
  const [page, setPage] = useState(0);
  return (
    <View style={{alignItems: 'center', gap: 24}}>
      <PopPangPageIndicator count={3} current={page} />
      <PopPangButton variant="outline" size="small" title="다음" onPress={() => setPage((page + 1) % 3)} />
    </View>
  );
}
