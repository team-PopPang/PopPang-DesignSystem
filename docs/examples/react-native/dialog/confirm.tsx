import React, {useState} from 'react';
import {Modal} from 'react-native';
import {PopPangButton, PopPangDialog} from '@team-poppang/poppang-design-react-native-components';

export default function DialogConfirm() {
  const [visible, setVisible] = useState(false);
  const close = () => setVisible(false);
  return (
    <>
      <PopPangButton variant="outline" title="회원 탈퇴" onPress={() => setVisible(true)} />
      <Modal animationType="fade" onRequestClose={close} statusBarTranslucent transparent visible={visible}>
        <PopPangDialog title="탈퇴할까요?" description="탈퇴하면 모든 데이터가 삭제되고 복구할 수 없어요." confirmLabel="탈퇴하기" tone="danger" onConfirm={close} onCancel={close} />
      </Modal>
    </>
  );
}
