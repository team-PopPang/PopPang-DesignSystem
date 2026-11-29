import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'outline' | 'text';
export type ButtonSize = 'large' | 'medium' | 'small';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 모양이에요. `primary` 브랜드 배경, `outline` 흰 배경과 브랜드 테두리, `text` 글자만. 기본 `primary` */
  variant?: ButtonVariant;
  /** 크기예요. 웹 세트 높이 `large` 52 · `medium` 44 · `small` 32px. 기본 `large` */
  size?: ButtonSize;
  /** 가로를 꽉 채워요. 기본 `false` */
  fullWidth?: boolean;
  /** 버튼 글자 */
  children?: ReactNode;
}

/**
 * 화면의 주요 동작을 실행하는 버튼이에요. hook을 쓰지 않아 서버 컴포넌트에서도 그려요.
 * 스타일은 `@team-poppang/poppang-design-web`의 `poppang-tokens.css`와 `poppang-components.css`를 불러와야 보여요.
 */
export function Button({ variant = 'primary', size = 'large', fullWidth = false, className, style, type = 'button', children, ...rest }: ButtonProps) {
  const classes = ['pp-button', `pp-button--variant_${variant}`, `pp-button--size_${size}`, className].filter(Boolean).join(' ');
  return (
    <button {...rest} type={type} className={classes} style={fullWidth ? { width: '100%', ...style } : style}>
      <span className="pp-button__label">{children}</span>
    </button>
  );
}
