import React from 'react';
import {PopPangEmptyState} from '@team-poppang/poppang-design-react-native-components';

export default function EmptyStateAction() {
  return <PopPangEmptyState title="팝업을 찾을 수 없어요" actionLabel="뒤로 가기" onAction={() => {}} />;
}
