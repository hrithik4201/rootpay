import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../../../components/ui/Button";
import { FieldError } from "../../../components/ui/FieldError";
import { Input } from "../../../components/ui/Input";
import { cx } from "../../../components/ui/cx";
import ReactCountryFlag from "react-country-flag";

const schema = z.object({
  countryCode: z.string().min(1),
  phone: z
    .string()
    .trim()
    .regex(/^\d+$/, { message: "Enter digits only" })
    .min(7, { message: "Enter a valid mobile number" })
    .max(15, { message: "Enter a valid mobile number" }),
});

type FormValues = z.infer<typeof schema>;

export function OtpPhoneStep({
  countryCode,
  phone,
  onBack,
  onNext,
}: {
  countryCode: string;
  phone: string;
  onBack: () => void;
  onNext: (v: { countryCode: string; phone: string }) => void;
}) {
  const [isSending, setIsSending] = useState(false);

  const countryOptions = useMemo(
    () => [
      { value: "+1", iso2: "US", label: "+1" },
      { value: "+91", iso2: "IN", label: "+91" },
      { value: "+44", iso2: "GB", label: "+44" },
    ],
    [],
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: { countryCode, phone: phone || "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setIsSending(true);
    await new Promise((r) => setTimeout(r, 700));
    setIsSending(false);
    onNext({ countryCode: values.countryCode, phone: values.phone });
  });

  return (
    <form className="flex h-full flex-col gap-4" onSubmit={onSubmit}>
      <h2 className="text-2xl font-medium text-(--text)">OTP Verification</h2>

      <div className="mt-6 flex-1">
        <label className="mb-1 block text-sm font-normal text-(--muted)">
          Mobile Number*
        </label>
        <div className="flex gap-3">
          <Controller
            control={form.control}
            name="countryCode"
            render={({ field }) => (
              <CountryCodeDropdown
                className="w-[92px]"
                value={field.value}
                options={countryOptions}
                onChange={field.onChange}
              />
            )}
          />
          <Input
            inputMode="numeric"
            placeholder="8343989239"
            {...form.register("phone", {
              setValueAs: (v) =>
                typeof v === "string" ? v.replace(/\D/g, "") : v,
            })}
            error={Boolean(form.formState.errors.phone)}
          />
        </div>
        <FieldError message={form.formState.errors.phone?.message} />
      </div>

      <div className="mt-auto flex items-center justify-center gap-6 pt-10 w-full">
        <Button
          className="min-w-[160px] w-full"
          type="button"
          variant="secondary"
          onClick={onBack}
        >
          Back
        </Button>
        <Button
          className="min-w-[160px] w-full"
          type="submit"
          loading={isSending}
          disabled={!form.formState.isValid}
        >
          Continue
        </Button>
      </div>
    </form>
  );
}

function CountryCodeDropdown({
  value,
  options,
  onChange,
  className,
}: {
  value: string;
  options: Array<{ value: string; iso2: string; label: string }>;
  onChange: (value: string) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-country-dropdown="root"]')) return;
      setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div className={cx("relative", className)} data-country-dropdown="root">
      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        className={cx(
          "relative h-14 w-full cursor-pointer rounded-xl border bg-white px-3 pr-10 text-sm text-slate-900 shadow-sm transition-colors",
          "border-(--input-border) hover:border-(--input-border) focus:outline-none focus:ring-4 focus:ring-[color-mix(in_srgb,var(--brand)_18%,transparent)]",
          "flex items-center gap-2",
        )}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="flex min-w-0 flex-1 items-center gap-2">
          <ReactCountryFlag
            countryCode={selected.iso2}
            svg
            style={{ width: 18, height: 12 }}
            aria-hidden="true"
          />
          <span className="whitespace-nowrap">{selected.label}</span>
        </span>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
          ▾
        </span>
      </button>

      {open ? (
        <div
          role="listbox"
          className="absolute left-0 top-[calc(100%+6px)] z-20 w-full overflow-hidden rounded-xl border border-(--border) bg-white shadow-lg"
        >
          {options.map((o) => {
            const isSelected = o.value === value;
            return (
              <button
                key={o.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className={cx(
                  "flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left text-sm",
                  isSelected ? "bg-slate-50" : "bg-white",
                  "hover:bg-slate-50",
                )}
              >
                <ReactCountryFlag
                  countryCode={o.iso2}
                  svg
                  style={{ width: 18, height: 12 }}
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">{o.label}</span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
