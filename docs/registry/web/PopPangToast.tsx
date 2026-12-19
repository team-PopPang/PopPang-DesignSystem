import { useEffect, useRef } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

/**
 * Poppang Design Toast(앱 세트). 값은 PopPang-DesignSystem `components/app/toast.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 보이기 시작하고 1.5초가 지나면 숨기라고 알려요. 화면 위쪽에 겹쳐 놓아요.
 */
export function PopPangToast({
  message,
  visible,
  onHide,
}: {
  message: string;
  visible: boolean;
  /** 1.5초가 지나면 불러요. 넘기지 않으면 저절로 사라지지 않아요. */
  onHide?: () => void;
}) {
  const hide = useRef(onHide);
  useEffect(() => {
    hide.current = onHide;
  });
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => hide.current?.(), 1500);
    return () => clearTimeout(timer);
  }, [visible, message]);
  return (
    <div
      role="status"
      aria-hidden={!visible}
      style={{
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 'max-content',
        minWidth: 200,
        maxWidth: '100%',
        height: 30,
        marginTop: 16,
        marginInline: 'auto',
        paddingInline: ppTokens.spacing.s15,
        borderRadius: ppTokens.radius.medium,
        background: ppTokens.palette.mainWhite,
        color: ppTokens.color.textPrimary,
        fontFamily,
        fontSize: ppTokens.fontSize.body3,
        fontWeight: 400,
        whiteSpace: 'nowrap',
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(calc(-100% - 16px))',
        transition: 'transform 350ms ease-in-out, opacity 350ms ease-in-out',
        pointerEvents: 'none',
      }}
    >
      {message}
    </div>
  );
}
