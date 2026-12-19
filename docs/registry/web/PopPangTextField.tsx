import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

export type PopPangTextFieldStatus = 'none' | 'success' | 'error';

const BORDER = { none: ppTokens.color.border, success: ppTokens.color.success, error: ppTokens.color.error };

/**
 * Poppang Design TextField(앱 세트). 값은 PopPang-DesignSystem `components/app/text-field.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * `status`는 부르는 쪽이 확인한 결과예요. 왜 안 되는지는 입력창 아래에 글로 함께 알려요.
 */
export function PopPangTextField({
  value,
  onChange,
  placeholder,
  status = 'none',
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  status?: PopPangTextFieldStatus;
}) {
  const font = { fontFamily: `'${ppTokens.fontFamily}', system-ui, sans-serif`, fontSize: ppTokens.fontSize.body4, fontWeight: 500 };
  return (
    <label
      style={{
        position: 'relative',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        width: '100%',
        height: 48,
        paddingInline: 16,
        border: `0.8px solid ${BORDER[status]}`,
        borderRadius: 8,
        transition: 'border-color 150ms ease-in-out',
      }}
    >
      {value === '' && (
        <span aria-hidden="true" style={{ ...font, position: 'absolute', color: ppTokens.color.textTertiary, pointerEvents: 'none' }}>
          {placeholder}
        </span>
      )}
      <input
        type="text"
        aria-label={placeholder}
        aria-invalid={status === 'error'}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        style={{ ...font, flex: 1, minWidth: 0, height: '100%', padding: 0, border: 0, outline: 'none', background: 'none', color: ppTokens.color.textPrimary, caretColor: ppTokens.color.textPrimary }}
      />
      {status !== 'none' && (
        <svg viewBox="0 0 24 24" role="img" aria-label={status === 'success' ? '쓸 수 있어요' : '쓸 수 없어요'} style={{ flex: 'none', width: 15, height: 15 }}>
          <circle cx="12" cy="12" r="12" fill={BORDER[status]} />
          <path d={status === 'success' ? 'm7.5 12.5 3 3 6-7' : 'm8 8 8 8m0-8-8 8'} fill="none" stroke={ppTokens.color.background} strokeWidth="1.5" />
        </svg>
      )}
    </label>
  );
}
