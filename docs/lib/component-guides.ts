// 컴포넌트를 쓰는 좋은 예와 나쁜 예의 글이에요. 문서(DoDont.astro) · 검색 · MCP가 같은 글을 써요.
// 그림은 docs/src/components/guide/examples.tsx에서 같은 key로 그려요.
export interface GuidePair {
  key: string;
  do: string;
  dont: string;
}

export const COMPONENT_GUIDES: Record<string, GuidePair[]> = {
  button: [
    { key: 'button-one-primary', do: '가장 중요한 동작 하나만 primary로 두고, 나머지는 outline이나 text로 둬요.', dont: 'primary를 나란히 놓지 않아요. 무엇을 눌러야 할지 망설이게 돼요.' },
    { key: 'button-label', do: '누르면 일어나는 일을 글자로 적어요.', dont: '"확인"이나 "네"만 적지 않아요. 무엇이 일어나는지 알 수 없어요.' },
  ],
  chip: [
    { key: 'chip-short', do: '한눈에 읽히는 짧은 낱말을 적어요.', dont: '문장을 넣지 않아요. 여러 개를 견주기 어려워요.' },
    { key: 'chip-select', do: '조건을 켜고 끄는 데 써요.', dont: '저장이나 공유 같은 동작에는 쓰지 않아요. 그런 동작은 Button으로 만들어요.' },
  ],
  dialog: [
    { key: 'dialog-label', do: '제목으로 묻고, 버튼에 할 일을 적어요. 그만둘 길도 함께 둬요.', dont: '"확인"만 두지 않아요. 무엇을 확인하는지 알 수 없고 그만둘 수도 없어요.' },
    { key: 'dialog-when', do: '되돌리기 어려운 일을 하기 전에 물어요.', dont: '끝난 일을 알리려고 화면을 막지 않아요. 그럴 때는 Toast를 써요.' },
  ],
  toast: [
    { key: 'toast-short', do: '방금 한 일의 결과를 한 줄로 알려요.', dont: '긴 설명을 넣지 않아요. 다 읽기 전에 사라져요.' },
    { key: 'toast-when', do: '못 보고 지나쳐도 괜찮은 내용에 써요.', dont: '사용자가 해결해야 하는 문제를 토스트로만 알리지 않아요. 화면에 남겨 둬요.' },
  ],
};

/** 마크다운 목록으로 바꿔요. AI가 그림 없이 글로 읽어요. */
export function guideMarkdown(id: string): string {
  const pairs = COMPONENT_GUIDES[id];
  if (!pairs) throw new Error(`component-guides: ${id}의 좋은 예와 나쁜 예가 없어요.`);
  return [`이렇게 쓰세요:\n\n${pairs.map((p) => `- ${p.do}`).join('\n')}`, `이렇게 쓰지 마세요:\n\n${pairs.map((p) => `- ${p.dont}`).join('\n')}`].join('\n\n');
}
