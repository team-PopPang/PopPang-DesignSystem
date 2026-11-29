// 웹 예제 미리보기 island(D-87 · D-88). ComponentExample.astro만 그려요(client:visible).
// 예제 모듈은 eager glob 하나로 실어요(D-98). 서버가 완성 HTML을 그리고, hydrate가 끝나면 감싼
// [data-example-gate]의 inert를 지워요. 그 전의 클릭이 React 상태와 어긋나지 않게 막아요(seed와 같음).
import { useLayoutEffect, useRef, type ComponentType } from 'react';

const MODULES = import.meta.glob<{ default: ComponentType }>('../../../examples/web/*/*.tsx', { eager: true });
const EXAMPLES: Record<string, ComponentType> = Object.fromEntries(
  Object.entries(MODULES).map(([path, mod]) => [path.slice('../../../examples/web/'.length, -'.tsx'.length), mod.default]),
);

export function ExamplePreview({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    ref.current?.closest('[data-example-gate]')?.removeAttribute('inert');
  }, []);
  const Example = EXAMPLES[name];
  if (!Example) throw new Error(`ExamplePreview: docs/examples/web/${name}.tsx가 없어요.`);
  return (
    <div ref={ref} className="pp-example-preview" data-example-preview={name}>
      <Example />
    </div>
  );
}
