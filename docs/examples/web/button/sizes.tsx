import { Button } from '@team-poppang/poppang-design-react';

export default function ButtonSizes() {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
      <Button size="large">큰 버튼</Button>
      <Button size="medium">보통 버튼</Button>
      <Button size="small">작은 버튼</Button>
    </div>
  );
}
