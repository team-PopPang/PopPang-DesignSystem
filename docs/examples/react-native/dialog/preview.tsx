import React from 'react';
import {View} from 'react-native';
import {PopPangDialog} from '@team-poppang/poppang-design-react-native-components';

export default function DialogPreview() {
  return (
    // 다이얼로그는 놓인 자리를 꽉 채워요.
    <View style={{height: 360}}>
      <PopPangDialog title="알림을 끌까요?" description="새 팝업이 열려도 알려 드리지 않아요." confirmLabel="끄기" onConfirm={() => {}} onCancel={() => {}} />
    </View>
  );
}
