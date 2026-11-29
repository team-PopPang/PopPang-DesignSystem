import { Button } from '@team-poppang/poppang-design-react';

export default function ButtonDisabled() {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
      <Button disabled>저장</Button>
      <Button variant="outline" disabled>
        취소
      </Button>
    </div>
  );
}
