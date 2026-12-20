import { useId, type CSSProperties } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

export type PopPangDialogTone = 'default' | 'danger';

/**
 * Poppang Design Dialog(앱 세트). 값은 PopPang-DesignSystem `components/app/dialog.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 놓인 자리를 꽉 채워 뒤를 어둡게 해요. 창을 띄우고 닫는 일은 부르는 쪽이 해요. 취소하는 동작을 넘기면 버튼이 둘이에요.
 */
export function PopPangDialog({
  title,
  description,
  confirmLabel = '확인',
  onConfirm,
  cancelLabel = '취소',
  onCancel,
  tone = 'default',
}: {
  title: string;
  description?: string;
  confirmLabel?: string;
  onConfirm: () => void;
  cancelLabel?: string;
  /** 넘기면 취소 버튼이 왼쪽에 생겨요. */
  onCancel?: () => void;
  /** `danger`는 탈퇴 · 삭제처럼 되돌릴 수 없는 일에 써요. */
  tone?: PopPangDialogTone;
}) {
  const id = useId();
  const text: CSSProperties = { margin: 0, color: ppTokens.color.textPrimary, lineHeight: 1.551, letterSpacing: `${ppTokens.letterSpacingRatio}em`, textAlign: 'center', whiteSpace: 'pre-line', wordBreak: 'keep-all' };
  const button: CSSProperties = {
    flex: 1,
    height: 55,
    padding: 0,
    border: 0,
    borderRadius: ppTokens.radius.medium,
    cursor: 'pointer',
    fontFamily,
    fontSize: ppTokens.fontSize.body1,
    fontWeight: 500,
  };
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        width: '100%',
        height: '100%',
        padding: '0 30px',
        background: `color-mix(in srgb, ${ppTokens.color.textStrong} 40%, transparent)`,
      }}
    >
      <div
        role="group"
        aria-labelledby={`${id}-title`}
        aria-describedby={description === undefined ? undefined : `${id}-description`}
        style={{
          boxSizing: 'border-box',
          width: '100%',
          maxWidth: 330,
          padding: `30px ${ppTokens.spacing.s20}px ${ppTokens.spacing.s20}px`,
          borderRadius: ppTokens.radius.large,
          background: ppTokens.color.background,
          fontFamily,
        }}
      >
        <p id={`${id}-title`} style={{ ...text, fontSize: ppTokens.fontSize.title3, fontWeight: 600 }}>
          {title}
        </p>
        {description !== undefined && (
          <p id={`${id}-description`} style={{ ...text, marginTop: ppTokens.spacing.s20, paddingInline: ppTokens.spacing.s10, fontSize: ppTokens.fontSize.body2, fontWeight: 400 }}>
            {description}
          </p>
        )}
        <div style={{ display: 'flex', gap: ppTokens.spacing.s8, marginTop: ppTokens.spacing.s20 }}>
          {onCancel && (
            <button type="button" onClick={onCancel} style={{ ...button, background: ppTokens.palette.mainWhite, color: ppTokens.color.textPrimary }}>
              {cancelLabel}
            </button>
          )}
          <button type="button" onClick={onConfirm} style={{ ...button, background: tone === 'danger' ? ppTokens.color.error : ppTokens.palette.mainBlack, color: ppTokens.palette.mainWhite }}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
