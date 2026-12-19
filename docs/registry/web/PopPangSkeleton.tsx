import { useEffect, useRef, type ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

/**
 * Poppang Design Skeleton(앱 세트). 값은 PopPang-DesignSystem `components/app/skeleton.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 실제 화면 배치를 따라 블록을 놓고, 묶음 전체를 `PopPangSkeletonGroup`으로 한 번 감싸요. `width`가 없으면 남은 폭을 모두 써요.
 */
export function PopPangSkeletonBlock({ width, height, radius = ppTokens.radius.small }: { width?: number; height: number; radius?: number }) {
  return <div style={{ width: width ?? '100%', maxWidth: '100%', height, borderRadius: radius, background: ppTokens.color.divider }} />;
}

/** 묶음 위로 빛을 지나가게 해요. 흰 배경에서 써요. "동작 줄이기"를 켜면 빛이 멈춰요. */
export function PopPangSkeletonGroup({ children }: { children: ReactNode }) {
  const light = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = light.current?.animate([{ left: '-60%' }, { left: '100%' }], { duration: 1300, iterations: Infinity });
    return () => animation?.cancel();
  }, []);
  return (
    <div aria-busy="true" style={{ position: 'relative', overflow: 'hidden', width: '100%' }}>
      {children}
      <div
        ref={light}
        aria-hidden="true"
        style={{
          position: 'absolute',
          insetBlock: 0,
          left: '-60%',
          width: '60%',
          opacity: 0.7,
          background: `linear-gradient(to right, transparent, ${ppTokens.color.background}, transparent)`,
        }}
      />
    </div>
  );
}
