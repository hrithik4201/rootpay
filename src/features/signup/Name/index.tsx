import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../../../components/ui/Button";
import { FieldError } from "../../../components/ui/FieldError";
import { Input } from "../../../components/ui/Input";

const schema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
});

type FormValues = z.infer<typeof schema>;

export function NameStep({
  firstName,
  lastName,
  onBack,
  onNext,
}: {
  firstName: string;
  lastName: string;
  onBack: () => void;
  onNext: (v: { firstName: string; lastName: string }) => void;
}) {
  const [loading, setLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: { firstName, lastName },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 350));
    setLoading(false);
    onNext({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
    });
  });

  return (
    <form className="flex h-full flex-col gap-4" onSubmit={onSubmit}>
      <h2 className="text-xl font-semibold text-(--text)">
        What is your name?
      </h2>

      <div className="mt-8 flex-1 space-y-4">
        <div>
          <label className="mb-2 block text-sm font-normal text-(--muted)">
            First Name
          </label>
          <Input
            placeholder="Oliver"
            {...form.register("firstName")}
            error={Boolean(form.formState.errors.firstName)}
          />
          <FieldError message={form.formState.errors.firstName?.message} />
        </div>
        <div>
          <label className="mb-2 block text-sm font-normal text-(--muted)">
            Last Name
          </label>
          <Input
            placeholder="Last Name"
            {...form.register("lastName")}
            error={Boolean(form.formState.errors.lastName)}
          />
          <FieldError message={form.formState.errors.lastName?.message} />
        </div>
      </div>

      <div className="mt-auto flex items-center justify-center gap-6 pt-10 w-full">
        <Button
          className="min-w-[160px] w-full"
          variant="secondary"
          type="button"
          onClick={onBack}
        >
          Back
        </Button>
        <Button
          className="min-w-[160px] w-full"
          type="submit"
          loading={loading}
          disabled={!form.formState.isValid}
        >
          Continue
        </Button>
      </div>
    </form>
  );
}
