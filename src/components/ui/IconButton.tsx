import { cx } from "./cx";

export function IconButton({
  children,
  onClick,
  ariaLabel,
  pressed,
}: {
  children: React.ReactNode;
  onClick: () => void;
  ariaLabel: string;
  pressed?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-pressed={pressed ? true : undefined}
      onClick={onClick}
      className={cx(
        "absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-2 text-(--brand) transition-colors",
        "hover:text-(--brand-pressed) focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[color-mix(in_srgb,var(--brand)_18%,transparent)]",
      )}
    >
      {children}
    </button>
  );
}
