import { forwardRef } from "react";
import { cx } from "./cx";

type Variant = "primary" | "secondary" | "ghost";

export const Button = forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    loading?: boolean;
  }
>(function Button(
  { className, variant = "primary", disabled, loading, children, ...props },
  ref,
) {
  const isDisabled = disabled || loading;

  const base =
    "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-8 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[color-mix(in_srgb,var(--brand)_18%,transparent)] disabled:cursor-not-allowed disabled:opacity-60";

  const variants: Record<Variant, string> = {
    primary:
      "bg-[var(--brand)] text-white shadow-sm hover:bg-[color-mix(in_srgb,var(--brand)_92%,black)] active:bg-[var(--brand-pressed)]",
    secondary:
      "bg-white text-slate-700 ring-1 ring-[var(--border)] hover:bg-slate-50 active:bg-slate-100",
    ghost:
      "bg-transparent text-slate-700 hover:bg-slate-50 active:bg-slate-100",
  };

  return (
    <button
      ref={ref}
      className={cx(base, variants[variant], className)}
      disabled={isDisabled}
      {...props}
    >
      {loading ? <Spinner /> : null}
      <span className={cx(loading ? "opacity-80" : "")}>{children}</span>
    </button>
  );
});

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
    />
  );
}
