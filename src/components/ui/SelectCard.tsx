import { cx } from "./cx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase, faCheck } from "@fortawesome/free-solid-svg-icons";
import { faUser } from "@fortawesome/free-regular-svg-icons";

type IconName = "user" | "briefcase";

export function SelectCard({
  icon,
  title,
  selected,
  onSelect,
}: {
  icon: IconName;
  title: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cx(
        "flex w-full cursor-pointer items-center justify-between rounded-2xl border bg-white px-5 py-6 text-left shadow-sm transition-[box-shadow,border-color,transform] duration-200",
        selected ? "border-(--brand)" : "border-(--border)",
        "hover:-translate-y-px hover:shadow-[0_10px_22px_rgba(16,24,40,0.10)]",
        selected ? "hover:border-(--brand)" : "hover:border-(--border-strong)",
        "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[color-mix(in_srgb,var(--brand)_18%,transparent)]",
      )}
    >
      <div className="flex items-center gap-3">
        <FontAwesomeIcon
          icon={icon === "user" ? faUser : faBriefcase}
          className={cx(
            "grid h-10 w-10 place-items-center rounded-xl p-2",
            selected ? "text-(--brand)" : "text-slate-600",
          )}
        />

        <span
          className={cx(
            "text-sm font-semibold",
            selected ? "text-(--brand)" : "text-slate-800",
          )}
        >
          {title}
        </span>
      </div>

      <span
        className={cx(
          "grid h-6 w-6 place-items-center rounded-full border",
          selected
            ? "border-(--brand) bg-(--brand) text-white"
            : "border-(--border) text-transparent",
        )}
      >
        <FontAwesomeIcon icon={faCheck} className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}
