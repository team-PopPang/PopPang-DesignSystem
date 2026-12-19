import { ppTokens } from '@team-poppang/poppang-design-web/app-tokens.mjs';

/**
 * Poppang Design Switch(앱 세트). 값은 PopPang-DesignSystem `components/app/switch.yaml`이에요.
 * 패키지로 쓰기: `@team-poppang/poppang-design-react/app`에서 불러와요. 직접 코딩: 이 파일을 앱에 복사하고 토큰 패키지 `@team-poppang/poppang-design-web`만 설치해요. 한 앱에 둘을 섞지 않아요.
 * 켠 상태는 부르는 쪽이 가져요. 보이는 이름은 따로 두고, 화면 읽기 이름을 꼭 넘겨요.
 */
export function PopPangSwitch({
  label,
  checked,
  onChange,
  disabled = false,
}: {
  /** 화면 읽기 이름이에요. */
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        boxSizing: 'border-box',
        flex: 'none',
        width: 51,
        height: 31,
        padding: 2,
        border: 0,
        borderRadius: 31,
        background: checked ? ppTokens.color.brand : ppTokens.color.divider,
        cursor: disabled ? 'default' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'background-color 200ms ease-in-out',
      }}
    >
      <span
        style={{
          display: 'block',
          width: 27,
          height: 27,
          borderRadius: 27,
          background: ppTokens.color.background,
          boxShadow: `0 3px ${ppTokens.spacing.s8}px color-mix(in srgb, ${ppTokens.color.textStrong} 15%, transparent)`,
          transform: `translateX(${checked ? 51 - 31 : 0}px)`,
          transition: 'transform 200ms ease-in-out',
        }}
      />
    </button>
  );
}
