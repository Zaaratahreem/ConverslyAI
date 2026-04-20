import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, label, id, ...props },
  ref,
) {
  return (
    <div className="space-y-1.5">
      {label ? (
        <label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
          {label}
        </label>
      ) : null}
      <input
        ref={ref}
        id={id}
        className={cn(
          'h-11 w-full rounded-full border border-sand-200 bg-white/90 px-4 text-sm text-ink-900 placeholder:text-ink-400 shadow-[0_1px_0_rgba(255,255,255,0.75)] transition focus:border-ink-400 focus:outline-none focus:ring-4 focus:ring-sand-200/70',
          className,
        )}
        {...props}
      />
    </div>
  );
});
