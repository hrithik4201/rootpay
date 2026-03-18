import { forwardRef } from "react";
import { cx } from "./cx";

export const Input = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { error?: boolean }
>(function Input({ className, error, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={cx(
        "h-14 w-full rounded-xl border bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition-colors",
        "border-(--input-border) hover:border-(--input-border) focus:border-(--brand) focus:outline-none focus:ring-4 focus:ring-[color-mix(in_srgb,var(--brand)_18%,transparent)]",
        error
          ? "border-rose-400 focus:border-rose-500 focus:ring-rose-200/60"
          : "",
        className,
      )}
      {...props}
    />
  );
});
