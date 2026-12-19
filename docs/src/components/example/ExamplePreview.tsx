// 웹 예제 미리보기 island(D-87 · D-88). ComponentExample.astro만 그려요(client:visible).
// 예제 모듈은 eager glob 하나로 실어요(D-98). 서버가 완성 HTML을 그리고, hydrate가 끝나면 감싼
// [data-example-gate]의 inert를 지워요. 그 전의 클릭이 React 상태와 어긋나지 않게 막아요(seed와 같음).
import { useLayoutEffect, useRef, type ComponentType } from 'react';

// 웹 예제(React 패키지)와 TypeScript 예제(앱 세트 값, docs/registry/typescript)를 함께 그려요.
const MODULES = import.meta.glob<{ default: ComponentType }>(['../../../examples/web/*/*.tsx', '../../../examples/typescript/*/*.tsx'], { eager: true });
const EXAMPLES: Record<string, ComponentType> = Object.fromEntries(
  Object.entries(MODULES).map(([path, mod]) => [path.split('/').slice(-2).join('/').slice(0, -'.tsx'.length), mod.default]),
);

/** 화면 폭(390) 흰 틀에 그릴지. `bar`는 틀 끝까지, `inset`은 iOS 화면처럼 좌우 15를 띄워요. */
export type ExampleFrame = 'bar' | 'inset';

export function ExamplePreview({ name, frame }: { name: string; frame?: ExampleFrame }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    ref.current?.closest('[data-example-gate]')?.removeAttribute('inert');
  }, []);
  const Example = EXAMPLES[name];
  if (!Example) throw new Error(`ExamplePreview: docs/examples/{web,typescript}/${name}.tsx가 없어요.`);
  return (
    <div ref={ref} className={['pp-example-preview', frame && `pp-example-frame pp-example-frame--${frame}`].filter(Boolean).join(' ')} data-example-preview={name}>
      <Example />
    </div>
  );
}
