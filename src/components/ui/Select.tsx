import { cx } from "./cx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

export function Select({
  options,
  value,
  onChange,
  className,
  ariaLabel,
}: {
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  ariaLabel: string;
}) {
  return (
    <div className={cx("relative", className)}>
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cx(
          "h-14 w-full cursor-pointer appearance-none rounded-xl border bg-white px-4 pr-12 text-sm text-slate-900 shadow-sm transition-colors",
          "border-(--input-border) hover:border-(--input-border) focus:border-(--brand) focus:outline-none focus:ring-4 focus:ring-[color-mix(in_srgb,var(--brand)_18%,transparent)]",
        )}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
        <FontAwesomeIcon icon={faChevronDown} className="h-4 w-4" />
      </span>
    </div>
  );
}
