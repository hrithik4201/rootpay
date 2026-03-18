import { useEffect, useMemo, useRef } from "react";
import { cx } from "./cx";

export function OtpInput({
  value,
  onChange,
  length = 4,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  error?: boolean;
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  const digits = useMemo(() => {
    const clean = value.replace(/\D/g, "").slice(0, length);
    return Array.from({ length }, (_, i) => clean[i] ?? "");
  }, [length, value]);

  useEffect(() => {
    const clean = value.replace(/\D/g, "").slice(0, length);
    if (clean !== value) onChange(clean);
  }, []);

  function setDigitAt(index: number, digit: string) {
    const next = [...digits];
    next[index] = digit;
    onChange(next.join(""));
  }

  return (
    <div className="flex gap-5 w-full justify-between">
      {digits.map((d, idx) => (
        <input
          key={idx}
          ref={(el) => {
            refs.current[idx] = el;
          }}
          inputMode="numeric"
          autoComplete={idx === 0 ? "one-time-code" : "off"}
          value={d}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "");
            if (!v) {
              setDigitAt(idx, "");
              return;
            }
            const digit = v.slice(-1);
            setDigitAt(idx, digit);
            refs.current[Math.min(length - 1, idx + 1)]?.focus();
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace") {
              if (digits[idx]) {
                setDigitAt(idx, "");
                return;
              }
              refs.current[Math.max(0, idx - 1)]?.focus();
              return;
            }
            if (e.key === "ArrowLeft")
              refs.current[Math.max(0, idx - 1)]?.focus();
            if (e.key === "ArrowRight")
              refs.current[Math.min(length - 1, idx + 1)]?.focus();
          }}
          onPaste={(e) => {
            const pasted = e.clipboardData
              .getData("text")
              .replace(/\D/g, "")
              .slice(0, length);
            if (!pasted) return;
            onChange(pasted);
            refs.current[Math.min(length - 1, pasted.length - 1)]?.focus();
            e.preventDefault();
          }}
          className={cx(
            "h-14 w-14 rounded-xl border bg-white text-center text-lg font-semibold text-slate-900 shadow-sm transition-[border-color,transform,box-shadow] duration-200",
            "border-(--input-border) hover:border-(--input-border) focus:border-(--brand) focus:outline-none focus:ring-4 focus:ring-[color-mix(in_srgb,var(--brand)_18%,transparent)]",
            error
              ? "border-rose-400 focus:border-rose-500 focus:ring-rose-200/60"
              : "",
          )}
        />
      ))}
    </div>
  );
}
