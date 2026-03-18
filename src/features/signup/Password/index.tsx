import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../../../components/ui/Button";
import { FieldError } from "../../../components/ui/FieldError";
import { IconButton } from "../../../components/ui/IconButton";
import { Input } from "../../../components/ui/Input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-regular-svg-icons";
import SignupSuccessModal from "../SuccessModal";

const schema = z
  .object({
    password: z.string().min(6, "Must be atleast 6 characters"),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: "Both passwords must match",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof schema>;

export function PasswordStep({
  password,
  accountType,
  email,
  firstName,
  lastName,
  phone,
  onBack,
  onComplete,
  onGoToDashboard,
}: {
  password: string;
  accountType: "personal" | "business";
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  onBack: () => void;
  onComplete: (password: string) => void;
  onGoToDashboard: () => void;
}) {
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      password,
      confirmPassword: password,
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true);
    onComplete(values.password);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setSuccessOpen(true);
  });

  const maskedEmail = email.replace(
    /^(.)(.*)(@.*)$/,
    (_, a, b, c) => `${a}${"*".repeat(Math.min(3, b.length))}${c}`,
  );

  return (
    <>
      <form className="flex h-full flex-col gap-4" onSubmit={onSubmit}>
        <h2 className="text-2xl font-medium text-(--text)">
          Create Password for your account
        </h2>

        <div className="mt-8 flex-1 space-y-6">
          <div>
            <label className="mb-2 block text-lg font-normal text-(--muted)">
              Enter new password
            </label>
            <div className="relative">
              <Input
                type={showPw ? "text" : "password"}
                placeholder="Enter new password"
                {...form.register("password")}
                error={Boolean(form.formState.errors.password)}
                className="pr-12"
              />
              <IconButton
                ariaLabel={showPw ? "Hide password" : "Show password"}
                pressed={showPw}
                onClick={() => setShowPw((s) => !s)}
              >
                <EyeIcon />
              </IconButton>
            </div>
            <div className="mt-2 font-normal text-base text-(--muted)">
              Must be atleast 6 characters
            </div>
            <FieldError message={form.formState.errors.password?.message} />
          </div>

          <div>
            <label className="mb-2 block text-lg font-normal text-(--muted)">
              Confirm password
            </label>
            <div className="relative">
              <Input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm password"
                {...form.register("confirmPassword")}
                error={Boolean(form.formState.errors.confirmPassword)}
                className="pr-12"
              />
              <IconButton
                ariaLabel={
                  showConfirm
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                pressed={showConfirm}
                onClick={() => setShowConfirm((s) => !s)}
              >
                <EyeIcon />
              </IconButton>
            </div>
            <div className="mt-2 font-normal text-base text-(--muted)">
              Both passwords must match
            </div>
            <FieldError
              message={form.formState.errors.confirmPassword?.message}
            />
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

      <SignupSuccessModal
        open={successOpen}
        onGoToDashboard={onGoToDashboard}
        accountType={accountType}
        maskedEmail={maskedEmail}
        firstName={firstName}
        lastName={lastName}
        phone={phone}
      />
    </>
  );
}

function EyeIcon() {
  return <FontAwesomeIcon icon={faEye} />;
}
