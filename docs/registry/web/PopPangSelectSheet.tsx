import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

export interface PopPangSelectOption<Value extends string> {
  value: Value;
  label: string;
}

/**
 * Poppang Design SelectSheet(앱 세트). 값은 PopPang-DesignSystem `components/app/select-sheet.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 시트 안의 내용이에요. 시트를 올리고 내리는 일은 부르는 쪽이 해요. 고르면 `onSelect` 다음에 `onClose`를 불러요.
 */
export function PopPangSelectSheet<Value extends string>({
  title,
  options,
  selected,
  onSelect,
  onClose,
}: {
  title: string;
  options: PopPangSelectOption<Value>[];
  selected: Value;
  onSelect: (value: Value) => void;
  onClose: () => void;
}) {
  const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;
  const plain = { margin: 0, padding: 0, border: 0, background: 'none', cursor: 'pointer' };
  return (
    <section aria-label={title} style={{ boxSizing: 'border-box', width: '100%', padding: 28, borderRadius: '30px 30px 0 0', background: ppTokens.color.background }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <strong style={{ color: ppTokens.color.textPrimary, fontFamily, fontSize: ppTokens.fontSize.title3, fontWeight: 600 }}>{title}</strong>
        <button type="button" aria-label="닫기" onClick={onClose} style={{ ...plain, display: 'flex' }}>
          <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 17, height: 17, fill: 'none', stroke: ppTokens.color.textStrong, strokeWidth: 3 }}>
            <path d="m4 4 16 16m0-16L4 20" />
          </svg>
        </button>
      </div>
      <div role="radiogroup" aria-label={title} style={{ display: 'grid', gap: ppTokens.spacing.s10, marginTop: 28 }}>
        {options.map((option) => {
          const on = option.value === selected;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => {
                onSelect(option.value);
                onClose();
              }}
              style={{ ...plain, display: 'flex', alignItems: 'center', gap: ppTokens.spacing.s15, height: 40 }}
            >
              <span
                style={{
                  boxSizing: 'border-box',
                  display: 'grid',
                  placeItems: 'center',
                  width: 15,
                  height: 15,
                  border: `0.75px solid ${on ? ppTokens.color.brand : ppTokens.color.border}`,
                  borderRadius: '50%',
                  background: on ? ppTokens.color.brand : 'none',
                }}
              >
                <span style={{ width: 6.75, height: 6.75, borderRadius: '50%', background: on ? ppTokens.color.background : ppTokens.color.divider }} />
              </span>
              <span style={{ color: ppTokens.color.textPrimary, fontFamily, fontSize: ppTokens.fontSize.body1, fontWeight: 400 }}>{option.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
