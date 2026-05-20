'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';

export const BUTTON_THEME = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
} as const;

type ButtonTheme = (typeof BUTTON_THEME)[keyof typeof BUTTON_THEME];

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  theme?: ButtonTheme;
}

export default function Button({
  children,
  type = 'button',
  theme = BUTTON_THEME.PRIMARY,
  className = '',
  ...props
}: ButtonProps) {
  const themeClass =
    theme === BUTTON_THEME.PRIMARY
      ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-white)]'
      : 'border-[var(--color-secondary)] bg-[var(--color-secondary)] text-[var(--color-white)]';

  return (
    <button
      type={type}
      className={`box-border flex h-[var(--control-height-sm)] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border px-4 py-1 text-[var(--font-size-button)] active:opacity-90 disabled:opacity-40 ${themeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
