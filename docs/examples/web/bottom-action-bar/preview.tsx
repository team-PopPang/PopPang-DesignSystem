import { useState } from 'react';
import { PopPangBottomActionBar } from '@team-poppang/poppang-design-react/app';

export default function BottomActionBarPreview() {
  const [favorited, setFavorited] = useState(true);
  return (
    <PopPangBottomActionBar
      actionLabel="친구에게 공유하기"
      onAction={() => {}}
      favoriteCount={favorited ? 87 : 86}
      favorited={favorited}
      onFavorite={() => setFavorited(!favorited)}
    />
  );
}
