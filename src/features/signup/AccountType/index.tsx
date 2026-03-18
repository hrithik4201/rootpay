import { Button } from "../../../components/ui/Button";
import { SelectCard } from "../../../components/ui/SelectCard";
import type { AccountType } from "../../../App";

export function AccountTypeStep({
  value,
  onChange,
  onBack,
  onNext,
}: {
  value: AccountType;
  onChange: (value: AccountType) => void;
  onBack: null | (() => void);
  onNext: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <h2 className="text-2xl font-normal text-(--text)">
        To join us tell us{" "}
        <span className="font-medium!">what type of account</span>
        <br />
        you are opening
      </h2>

      <div
        className="mt-8 flex-1 space-y-4"
        role="radiogroup"
        aria-label="Account type"
      >
        <SelectCard
          icon="user"
          title="Personal"
          selected={value === "personal"}
          onSelect={() => onChange("personal")}
        />
        <SelectCard
          icon="briefcase"
          title="Business"
          selected={value === "business"}
          onSelect={() => onChange("business")}
        />
      </div>

      <div className="mt-auto flex items-center justify-center gap-6 pt-10 w-full">
        <Button
          className="min-w-[160px] w-full"
          variant="secondary"
          disabled={!onBack}
          onClick={onBack ?? undefined}
        >
          Back
        </Button>
        <Button className="min-w-[160px] w-full" onClick={onNext}>
          Continue
        </Button>
      </div>
    </div>
  );
}
