import React, {useState} from 'react';
import {View} from 'react-native';
import {PopPangButton, PopPangProgressBar} from '@team-poppang/poppang-design-react-native-components';

export default function ProgressBarPreview() {
  const [step, setStep] = useState(1);
  return (
    <View style={{alignItems: 'center', gap: 24}}>
      <PopPangProgressBar label="가입 단계" value={step} total={3} />
      <PopPangButton variant="outline" size="small" title="다음" onPress={() => setStep((step % 3) + 1)} />
    </View>
  );
}
