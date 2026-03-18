import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../../../components/ui/Button";
import { OtpInput } from "../../../components/ui/OtpInput";

export function OtpCodeStep({
  otp,
  onChangeOtp,
  onBack,
  onVerified,
}: {
  otp: string;
  onChangeOtp: (otp: string) => void;
  onBack: () => void;
  onVerified: () => void;
}) {
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const canContinue = useMemo(() => otp.trim().length === 4, [otp]);

  async function verify() {
    setError(null);
    setIsVerifying(true);
    await new Promise((r) => setTimeout(r, 650));
    setIsVerifying(false);
    if (otp === "0000") {
      setError("Incorrect code. Please try again.");
      return;
    }
    onVerified();
  }

  return (
    <div className="flex h-full flex-col gap-4">
      <h2 className="text-2xl font-medium text-(--text)">OTP Verification</h2>
      <div className="mt-4">
        <label className="mb-1 block text-sm font-normal text-(--muted)">
          An OTP has been sent to your mobile number
        </label>
        <div className=" w-3/4">
          <motion.div
            animate={error ? { x: [0, -8, 8, -6, 6, -3, 3, 0] } : { x: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <OtpInput
              value={otp}
              onChange={(v) => {
                setError(null);
                onChangeOtp(v);
              }}
              error={Boolean(error)}
            />
          </motion.div>
          {error ? (
            <div className="mt-3 text-xs text-rose-600">{error}</div>
          ) : null}
        </div>
      </div>

      <div className=" flex-1 text-right text-sm w-3/4 font-normal text-(--muted)">
        Did not receive OTP?{" "}
        <button
          type="button"
          disabled={cooldown > 0}
          className="cursor-pointer font-medium text-(--brand) underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-60"
          onClick={async () => {
            setCooldown(30);
            await new Promise((r) => setTimeout(r, 500));
          }}
        >
          Resend OTP{cooldown > 0 ? ` (${cooldown}s)` : ""}
        </button>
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
          type="button"
          loading={isVerifying}
          disabled={!canContinue}
          onClick={verify}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
