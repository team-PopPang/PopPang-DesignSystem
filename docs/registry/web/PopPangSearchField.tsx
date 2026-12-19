import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

/**
 * Poppang Design SearchField(앱 세트). 값은 PopPang-DesignSystem `components/app/search-field.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 안내 글은 아무것도 쓰지 않았을 때만 보여요.
 */
export function PopPangSearchField({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  const font = { fontFamily: `'${ppTokens.fontFamily}', system-ui, sans-serif`, fontSize: ppTokens.fontSize.caption1 };
  return (
    <label
      style={{
        position: 'relative',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        height: 45,
        paddingInline: 16,
        borderRadius: ppTokens.radius.small,
        background: ppTokens.color.backgroundSecondary,
      }}
    >
      {value === '' && (
        <span aria-hidden="true" style={{ ...font, position: 'absolute', color: ppTokens.color.textSecondary, fontWeight: 400, pointerEvents: 'none' }}>
          {placeholder}
        </span>
      )}
      <input
        type="search"
        aria-label={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        style={{
          ...font,
          flex: 1,
          minWidth: 0,
          height: '100%',
          padding: 0,
          border: 0,
          outline: 'none',
          background: 'none',
          color: ppTokens.color.textStrong,
          caretColor: ppTokens.color.textPrimary,
          fontWeight: 500,
          appearance: 'none',
        }}
      />
      <svg viewBox="0 0 24 24" aria-hidden="true" style={{ flex: 'none', width: 17, height: 17, fill: 'none', stroke: ppTokens.color.textSecondary, strokeWidth: 2 }}>
        <path d="M11.5 1a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21M19 19l4 4" />
      </svg>
    </label>
  );
}
