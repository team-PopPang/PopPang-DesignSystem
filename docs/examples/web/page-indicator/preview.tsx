import { useState } from 'react';
import { Button } from '@team-poppang/poppang-design-react';
import { PopPangPageIndicator } from '@team-poppang/poppang-design-react/app';

export default function PageIndicatorPreview() {
  const [page, setPage] = useState(0);
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 24 }}>
      <PopPangPageIndicator count={3} current={page} />
      <Button variant="outline" size="small" onClick={() => setPage((page + 1) % 3)}>
        다음
      </Button>
    </div>
  );
}
