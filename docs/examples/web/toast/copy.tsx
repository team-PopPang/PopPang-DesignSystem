import { useState } from 'react';
import { Button } from '@team-poppang/poppang-design-react';
import { PopPangToast } from '@team-poppang/poppang-design-react/app';

export default function ToastCopy() {
  const [copied, setCopied] = useState(false);
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 24, overflow: 'hidden' }}>
      <PopPangToast message="복사되었습니다." visible={copied} onHide={() => setCopied(false)} />
      <Button variant="outline" onClick={() => setCopied(true)}>
        주소 복사
      </Button>
    </div>
  );
}
