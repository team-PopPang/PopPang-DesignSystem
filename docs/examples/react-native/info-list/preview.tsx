import React from 'react';
import {PopPangInfoList} from '@team-poppang/poppang-design-react-native-components';

export default function InfoListPreview() {
  return (
    <PopPangInfoList
      items={[
        // 복사는 앱이 쓰는 클립보드 라이브러리로 해요.
        {label: '운영 장소', value: '서울 성동구 연무장길 7', onCopy: () => {}},
        {label: '운영 날짜', value: '2026.10.22 - 2026.10.29'},
        {label: '운영 시간', value: '11:00 - 20:00'},
      ]}
    />
  );
}
