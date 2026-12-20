import { useRef } from 'react';
import { Button } from '@team-poppang/poppang-design-react';
import { PopPangDialog } from '@team-poppang/poppang-design-react/app';

export default function DialogConfirm() {
  // <dialog>로 띄우면 초점이 창 안에 머물고, Esc로 닫혀요.
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  return (
    <>
      <Button variant="outline" onClick={() => dialog.current?.showModal()}>
        회원 탈퇴
      </Button>
      <dialog ref={dialog} aria-label="탈퇴할까요?" style={{ width: '100vw', maxWidth: 'none', height: '100dvh', maxHeight: 'none', margin: 0, padding: 0, border: 0, background: 'none' }}>
        <PopPangDialog title="탈퇴할까요?" description="탈퇴하면 모든 데이터가 삭제되고 복구할 수 없어요." confirmLabel="탈퇴하기" tone="danger" onConfirm={close} onCancel={close} />
      </dialog>
    </>
  );
}
