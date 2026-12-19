import { useState } from 'react';
import { Button } from '@team-poppang/poppang-design-react';
import { PopPangProgressBar } from '@team-poppang/poppang-design-react/app';

export default function ProgressBarPreview() {
  const [step, setStep] = useState(1);
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 24 }}>
      <PopPangProgressBar label="가입 단계" value={step} total={3} />
      <Button variant="outline" size="small" onClick={() => setStep((step % 3) + 1)}>
        다음
      </Button>
    </div>
  );
}
