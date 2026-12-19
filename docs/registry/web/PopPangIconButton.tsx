import { useState, type ReactNode } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

/**
 * Poppang Design IconButton(앱 세트). 값은 PopPang-DesignSystem `components/app/icon-button.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 누르는 영역은 그림보다 사방으로 10씩 넓어요. 화면 읽기 이름을 꼭 넘겨요.
 */
export function PopPangIconButton({
  label,
  onClick,
  size = ppTokens.spacing.s20,
  children,
}: {
  /** 화면 읽기 이름이에요. */
  label: string;
  onClick: () => void;
  size?: number;
  /** 그림이에요. `size`를 꽉 채우게 그리고, 색은 `currentColor`를 써요. */
  children: ReactNode;
}) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        display: 'flex',
        flex: 'none',
        padding: ppTokens.spacing.s10,
        border: 0,
        borderRadius: 6,
        background: 'none',
        color: ppTokens.color.textPrimary,
        cursor: 'pointer',
        opacity: pressed ? 0.85 : 1,
        transform: `scale(${pressed ? 0.95 : 1})`,
        transition: 'transform 100ms ease-in-out, opacity 100ms ease-in-out',
      }}
    >
      <span style={{ display: 'flex', width: size, height: size }}>{children}</span>
    </button>
  );
}
