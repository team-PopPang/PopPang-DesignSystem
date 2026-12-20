import { useState } from 'react';
import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

const fontFamily = `'${ppTokens.fontFamily}', system-ui, sans-serif`;

export interface PopPangDropdownMenuOption<Value extends string> {
  value: Value;
  label: string;
}

/**
 * Poppang Design DropdownMenu(앱 세트). 값은 PopPang-DesignSystem `components/app/dropdown-menu.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 고르는 중인 값은 메뉴가 가지고 있다가 적용을 누르면 알려 줘요. 메뉴를 띄우고 닫는 일은 부르는 쪽이 해요.
 */
export function PopPangDropdownMenu<Value extends string>({
  label,
  options,
  selected,
  onApply,
}: {
  /** 화면 읽기 이름이에요. */
  label: string;
  options: PopPangDropdownMenuOption<Value>[];
  /** 지금 적용된 값이에요. 메뉴를 띄울 때 고른 채로 시작해요. */
  selected: Value[];
  onApply: (values: Value[]) => void;
}) {
  const [draft, setDraft] = useState<Value[]>(selected);
  const toggle = (value: Value) => setDraft(draft.includes(value) ? draft.filter((v) => v !== value) : [...draft, value]);
  const button = { height: 40, padding: 0, border: 0, borderRadius: ppTokens.radius.medium, cursor: 'pointer', fontFamily, fontSize: ppTokens.fontSize.body2 };
  return (
    <div
      role="group"
      aria-label={label}
      style={{
        boxSizing: 'border-box',
        width: 220,
        padding: ppTokens.spacing.s8,
        borderRadius: 14,
        background: ppTokens.color.background,
        // 테두리는 iOS처럼 크기에 더하지 않아요.
        boxShadow: `inset 0 0 0 1px ${ppTokens.color.divider}, 0 ${ppTokens.spacing.s4}px ${ppTokens.spacing.s24}px color-mix(in srgb, ${ppTokens.color.textStrong} 12%, transparent)`,
      }}
    >
      <div style={{ maxHeight: 252, overflowY: 'auto' }}>
        {options.map((option) => {
          const on = draft.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              role="checkbox"
              aria-checked={on}
              onClick={() => toggle(option.value)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
                width: '100%',
                height: 42,
                padding: `0 ${ppTokens.spacing.s12}px`,
                border: 0,
                background: 'none',
                color: on ? ppTokens.color.brand : ppTokens.color.textPrimary,
                cursor: 'pointer',
                fontFamily,
                fontSize: ppTokens.fontSize.body1,
                fontWeight: on ? 500 : 400,
                textAlign: 'left',
              }}
            >
              {option.label}
              {on && <CheckIcon size={ppTokens.spacing.s12} />}
            </button>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
        <button type="button" onClick={() => setDraft([])} style={{ ...button, flex: 'none', width: 70, background: ppTokens.palette.mainWhite, color: ppTokens.color.textPrimary, fontWeight: 500 }}>
          초기화
        </button>
        <button type="button" onClick={() => onApply(draft)} style={{ ...button, flex: 1, background: ppTokens.color.brand, color: ppTokens.color.background, fontWeight: 600 }}>
          {draft.length}개 적용
        </button>
      </div>
    </div>
  );
}

/** 체크 아이콘. 색은 부모의 글자색을 따라요. */
const CheckIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M 2.4 13.6 L 9 21.6 L 21.6 2.4" strokeWidth="3" />
  </svg>
);
