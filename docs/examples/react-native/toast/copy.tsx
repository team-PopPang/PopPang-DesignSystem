import React, {useState} from 'react';
import {View} from 'react-native';
import {PopPangButton, PopPangToast} from '@team-poppang/poppang-design-react-native-components';

export default function ToastCopy() {
  const [copied, setCopied] = useState(false);
  return (
    <View style={{alignItems: 'center', gap: 24, overflow: 'hidden'}}>
      <PopPangToast message="복사되었습니다." visible={copied} onHide={() => setCopied(false)} />
      <PopPangButton variant="outline" title="주소 복사" onPress={() => setCopied(true)} />
    </View>
  );
}
