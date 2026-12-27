// 좋은 예와 나쁜 예의 그림이에요. 서버에서만 그리고 누를 수 없어요. key는 docs/lib/component-guides.ts와 같아요.
import type { ReactNode } from 'react';
import { Button, Chip } from '@team-poppang/poppang-design-react';
import { PopPangDialog, PopPangTextField, PopPangToast } from '@team-poppang/poppang-design-react/app';

const nothing = () => {};
const Row = ({ children }: { children: ReactNode }) => <div className="pp-guide-row">{children}</div>;
const Screen = ({ children }: { children: ReactNode }) => <div className="pp-guide-screen">{children}</div>;

const EXAMPLES: Record<string, { do: ReactNode; dont: ReactNode }> = {
  'button-one-primary': {
    do: (
      <Row>
        <Button variant="primary">저장</Button>
        <Button variant="outline">취소</Button>
      </Row>
    ),
    dont: (
      <Row>
        <Button variant="primary">저장</Button>
        <Button variant="primary">취소</Button>
      </Row>
    ),
  },
  'button-label': { do: <Button>팝업 제보하기</Button>, dont: <Button>확인</Button> },
  'chip-short': {
    do: (
      <Row>
        <Chip selected>디저트</Chip>
        <Chip>패션</Chip>
        <Chip>전시</Chip>
      </Row>
    ),
    dont: (
      <Row>
        <Chip selected>디저트를 파는 팝업만 볼래요</Chip>
        <Chip>패션 팝업도 볼래요</Chip>
      </Row>
    ),
  },
  'chip-select': {
    do: (
      <Row>
        <Chip selected>성수</Chip>
        <Chip>홍대</Chip>
        <Chip>강남</Chip>
      </Row>
    ),
    dont: (
      <Row>
        <Chip>저장</Chip>
        <Chip>공유하기</Chip>
      </Row>
    ),
  },
  'dialog-label': {
    do: <PopPangDialog title="탈퇴할까요?" description="모든 데이터가 삭제되고 복구할 수 없어요." confirmLabel="탈퇴하기" tone="danger" onConfirm={nothing} onCancel={nothing} />,
    dont: <PopPangDialog title="탈퇴" description="모든 데이터가 삭제되고 복구할 수 없어요." onConfirm={nothing} />,
  },
  'dialog-when': {
    do: <PopPangDialog title="제보를 삭제할까요?" description="삭제한 제보는 되돌릴 수 없어요." confirmLabel="삭제하기" tone="danger" onConfirm={nothing} onCancel={nothing} />,
    dont: <PopPangDialog title="복사되었습니다." onConfirm={nothing} />,
  },
  'toast-short': {
    do: (
      <Screen>
        <PopPangToast message="복사되었습니다." visible />
      </Screen>
    ),
    dont: (
      <Screen>
        <PopPangToast message="주소를 복사했으니 지도 앱에 붙여 넣어 길을 찾아보세요" visible />
      </Screen>
    ),
  },
  'toast-when': {
    do: (
      <Screen>
        <PopPangToast message="찜했어요." visible />
      </Screen>
    ),
    dont: (
      <Screen>
        <PopPangToast message="쓸 수 없는 닉네임이에요." visible />
        <PopPangTextField value="팝팡" onChange={nothing} placeholder="닉네임" />
      </Screen>
    ),
  },
};

/** Astro는 React 요소를 값으로 그리지 못해서 컴포넌트로 감싸요. */
export function GuideExample({ name, kind }: { name: string; kind: 'do' | 'dont' }) {
  const example = EXAMPLES[name];
  if (!example) throw new Error(`GuideExample: ${name} 그림이 없어요.`);
  return <>{example[kind]}</>;
}
