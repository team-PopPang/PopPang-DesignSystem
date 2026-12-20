import { useState } from 'react';
import { Button } from '@team-poppang/poppang-design-react';
import { PopPangStepHeader } from '@team-poppang/poppang-design-react/app';

export default function StepHeaderPreview() {
  const [step, setStep] = useState(2);
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 24 }}>
      <PopPangStepHeader label="가입 단계" step={step} total={3} onBack={step > 1 ? () => setStep(step - 1) : undefined} />
      <Button variant="outline" size="small" disabled={step === 3} onClick={() => setStep(step + 1)}>
        다음
      </Button>
    </div>
  );
}
