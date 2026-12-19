// 앱 컴포넌트 미리보기 예를 나란히 그리는 정적 React 컴포넌트(6차 R13, D-12 · D-16 · D-19).
// .astro 식 안에 React 요소를 바로 넣으면 그려지지 않아서, 목록 전체를 React 컴포넌트 하나로 그려요.
import { APP_EXAMPLES } from './examples';
import './AppExamples.css';

export function AppExamples({ id }: { id: string }) {
  const examples = APP_EXAMPLES[id];
  if (!examples?.length) throw new Error(`AppExamples: ${id}의 미리보기 예가 없어요(app-preview/examples.tsx).`);
  return (
    <div className="pp-app-demo" data-app-preview={id}>
      {examples.map((ex) => (
        <figure key={ex.label} className="pp-app-demo-item">
          <div
            className={['pp-app-demo-stage', ex.screen && 'pp-app-demo-screen', ex.screen === 'inset' && 'pp-app-demo-inset', ex.surface && 'pp-app-demo-surface'].filter(Boolean).join(' ')}
          >
            {ex.node}
          </div>
          <figcaption>{ex.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
