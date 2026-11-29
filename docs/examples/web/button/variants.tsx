import { Button } from '@team-poppang/poppang-design-react';

export default function ButtonVariants() {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
      <Button variant="primary">저장</Button>
      <Button variant="outline">취소</Button>
      <Button variant="text">더 보기</Button>
    </div>
  );
}
