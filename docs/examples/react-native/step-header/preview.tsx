import React, {useState} from 'react';
import {View} from 'react-native';
import {PopPangButton, PopPangStepHeader} from '@team-poppang/poppang-design-react-native-components';

export default function StepHeaderPreview() {
  const [step, setStep] = useState(2);
  return (
    <View style={{alignItems: 'center', gap: 24}}>
      <PopPangStepHeader label="가입 단계" step={step} total={3} onBack={step > 1 ? () => setStep(step - 1) : undefined} />
      <PopPangButton variant="outline" size="small" title="다음" disabled={step === 3} onPress={() => setStep(step + 1)} />
    </View>
  );
}
