// 전체 보기(갤러리) 쪽의 컴포넌트별 예(6차 R14, D-24). id마다 하나 이상 있어야 하고, 빠지면 빌드가 멈춰요.
// Button · Chip은 웹 세트 React 패키지로, 앱 세트만 있는 컴포넌트는 앱 미리보기 예(app-preview/examples.tsx)를 그대로 써요.
import { Button, Chip } from '@team-poppang/poppang-design-react';
import { APP_EXAMPLES, type AppExample } from '../app-preview/examples';

const WEB_EXAMPLES: Record<string, AppExample[]> = {
  button: [
    { label: 'primary', node: <Button>확인</Button> },
    { label: 'outline', node: <Button variant="outline">확인</Button> },
    { label: 'text', node: <Button variant="text">확인</Button> },
    { label: 'medium', node: <Button size="medium">확인</Button> },
    { label: 'small', node: <Button size="small">확인</Button> },
    { label: '비활성', node: <Button disabled>확인</Button> },
  ],
  chip: [
    { label: '선택 안 함', node: <Chip>디저트</Chip> },
    { label: '선택', node: <Chip selected>디저트</Chip> },
  ],
};

export function galleryExamples(id: string): AppExample[] {
  const examples = WEB_EXAMPLES[id] ?? APP_EXAMPLES[id];
  if (!examples?.length) throw new Error(`전체 보기: ${id}의 예가 없어요(gallery-examples.tsx · app-preview/examples.tsx).`);
  return examples;
}
