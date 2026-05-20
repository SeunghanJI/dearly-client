import { forwardRef, type InputHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  return (
    <input
      {...props}
      ref={ref}
      className={`m-0 inline-block h-[var(--control-height-sm)] w-full min-w-0 rounded-[var(--radius-xs)] border border-[var(--color-border)] bg-[var(--color-input-bg)] px-3 py-1 text-base text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-subtle)] ${
        props.className ?? ''
      }`}
    />
  );
});

Input.displayName = 'Input';

export default Input;
