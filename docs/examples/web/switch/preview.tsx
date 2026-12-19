import { useState } from 'react';
import { PopPangSwitch } from '@team-poppang/poppang-design-react/app';

export default function SwitchPreview() {
  const [on, setOn] = useState(true);
  return (
    <div style={{ display: 'flex', gap: 16 }}>
      <PopPangSwitch label="키워드 알림" checked={on} onChange={setOn} />
      <PopPangSwitch label="마케팅 알림" checked={!on} onChange={(next) => setOn(!next)} />
      <PopPangSwitch label="쓸 수 없는 알림" checked disabled onChange={() => {}} />
    </div>
  );
}
