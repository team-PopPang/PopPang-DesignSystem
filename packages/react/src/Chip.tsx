import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'disabled' | 'aria-pressed'> {
  /** 선택했는지예요. `aria-pressed`가 돼요. 상태는 부르는 쪽이 가져요. 기본 `false` */
  selected?: boolean;
  /** 칩 글자 */
  children?: ReactNode;
}

/**
 * 눌러서 선택을 켜고 끄는 칩이에요. `<button aria-pressed>`로 그려요(D-97). 비활성 상태는 없어요.
 * 스타일은 `@team-poppang/poppang-design-web`의 `poppang-tokens.css`와 `poppang-components.css`를 불러와야 보여요.
 */
export function Chip({ selected = false, className, children, ...rest }: ChipProps) {
  const classes = ['pp-chip', className].filter(Boolean).join(' ');
  return (
    <button {...rest} type="button" aria-pressed={selected} className={classes}>
      <span className="pp-chip__label">{children}</span>
    </button>
  );
}
